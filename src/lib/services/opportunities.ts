/**
 * Opportunities Service
 * 
 * Server-side opportunity and application data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/opportunities
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Opportunity = Database['public']['Tables']['opportunities']['Row'];
type OpportunityInsert = Database['public']['Tables']['opportunities']['Insert'];
type OpportunityUpdate = Database['public']['Tables']['opportunities']['Update'];
type Application = Database['public']['Tables']['applications']['Row'];
type ApplicationInsert = Database['public']['Tables']['applications']['Insert'];
type ApplicationUpdate = Database['public']['Tables']['applications']['Update'];
type OpportunityType = Database['public']['Enums']['opportunity_type'];
type OpportunityStatus = Database['public']['Enums']['opportunity_status'];

// ============================================================================
// OPPORTUNITIES
// ============================================================================

/**
 * Get opportunity by ID
 */
export async function getOpportunity(opportunityId: string): Promise<Opportunity | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('opportunities')
        .select(`
      *,
      organization:organizations(id, name, slug, logo_url, type)
    `)
        .eq('id', opportunityId)
        .single();

    if (error) {
        console.error('[opportunities.getOpportunity]', error.message);
        return null;
    }

    return data;
}

/**
 * Get published opportunities feed
 */
export async function getOpportunitiesFeed(options: {
    type?: OpportunityType;
    location?: string;
    isRemote?: boolean;
    limit?: number;
    offset?: number;
} = {}): Promise<Opportunity[]> {
    const supabase = await createClient();
    const { type, location, isRemote, limit = 20, offset = 0 } = options;

    let query = supabase
        .from('opportunities')
        .select(`
      *,
      organization:organizations(id, name, slug, logo_url, type)
    `)
        .eq('status', 'published')
        .eq('visibility', 'public')
        .order('published_at', { ascending: false })
        .range(offset, offset + limit - 1);

    if (type) {
        query = query.eq('type', type);
    }

    if (location) {
        query = query.ilike('location', `%${location}%`);
    }

    if (isRemote !== undefined) {
        query = query.eq('is_remote', isRemote);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[opportunities.getOpportunitiesFeed]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get opportunities by organization
 */
export async function getOrganizationOpportunities(
    orgId: string,
    status?: OpportunityStatus
): Promise<Opportunity[]> {
    const supabase = await createClient();

    let query = supabase
        .from('opportunities')
        .select('*')
        .eq('org_id', orgId)
        .order('created_at', { ascending: false });

    if (status) {
        query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[opportunities.getOrganizationOpportunities]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Create opportunity (requires org admin via RLS)
 */
export async function createOpportunity(
    opportunity: Omit<OpportunityInsert, 'created_by'>
): Promise<Opportunity | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[opportunities.createOpportunity] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('opportunities')
        .insert({
            ...opportunity,
            created_by: user.id,
        })
        .select()
        .single();

    if (error) {
        console.error('[opportunities.createOpportunity]', error.message);
        return null;
    }

    return data;
}

/**
 * Update opportunity (requires org admin via RLS)
 */
export async function updateOpportunity(
    opportunityId: string,
    updates: OpportunityUpdate
): Promise<Opportunity | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('opportunities')
        .update(updates)
        .eq('id', opportunityId)
        .select()
        .single();

    if (error) {
        console.error('[opportunities.updateOpportunity]', error.message);
        return null;
    }

    return data;
}

/**
 * Publish opportunity
 */
export async function publishOpportunity(opportunityId: string): Promise<Opportunity | null> {
    return updateOpportunity(opportunityId, {
        status: 'published',
        published_at: new Date().toISOString(),
    });
}

/**
 * Close opportunity
 */
export async function closeOpportunity(opportunityId: string): Promise<Opportunity | null> {
    return updateOpportunity(opportunityId, {
        status: 'closed',
        closed_at: new Date().toISOString(),
    });
}

/**
 * Delete opportunity (soft delete via is_active or hard delete)
 */
export async function deleteOpportunity(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();

    const { error } = await supabase
        .from('opportunities')
        .delete()
        .eq('id', opportunityId);

    if (error) {
        console.error('[opportunities.deleteOpportunity]', error.message);
        return false;
    }

    return true;
}

// ============================================================================
// APPLICATIONS
// ============================================================================

/**
 * Get application by ID
 */
export async function getApplication(applicationId: string): Promise<Application | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('applications')
        .select(`
      *,
      applicant:profiles(id, display_name, avatar_url, bio),
      opportunity:opportunities(id, title, org_id)
    `)
        .eq('id', applicationId)
        .single();

    if (error) {
        console.error('[opportunities.getApplication]', error.message);
        return null;
    }

    return data;
}

/**
 * Get applications for an opportunity (org view)
 */
export async function getOpportunityApplications(
    opportunityId: string,
    status?: Database['public']['Enums']['application_status']
): Promise<Application[]> {
    const supabase = await createClient();

    let query = supabase
        .from('applications')
        .select(`
      *,
      applicant:profiles(id, display_name, avatar_url, bio, expertise_level)
    `)
        .eq('opportunity_id', opportunityId)
        .order('created_at', { ascending: false });

    if (status) {
        query = query.eq('status', status);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[opportunities.getOpportunityApplications]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get current user's applications
 */
export async function getMyApplications(): Promise<Application[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('applications')
        .select(`
      *,
      opportunity:opportunities(id, title, org_id, organization:organizations(name, logo_url))
    `)
        .eq('applicant_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[opportunities.getMyApplications]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Apply to opportunity
 */
export async function applyToOpportunity(
    application: Omit<ApplicationInsert, 'applicant_id'>
): Promise<Application | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[opportunities.applyToOpportunity] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('applications')
        .insert({
            ...application,
            applicant_id: user.id,
        })
        .select()
        .single();

    if (error) {
        console.error('[opportunities.applyToOpportunity]', error.message);
        return null;
    }

    return data;
}

/**
 * Update application status (org reviewer)
 */
export async function updateApplicationStatus(
    applicationId: string,
    status: Database['public']['Enums']['application_status'],
    membershipId: string
): Promise<Application | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('applications')
        .update({
            status,
            reviewed_by_membership_id: membershipId,
            reviewed_at: new Date().toISOString(),
        })
        .eq('id', applicationId)
        .select()
        .single();

    if (error) {
        console.error('[opportunities.updateApplicationStatus]', error.message);
        return null;
    }

    return data;
}

/**
 * Withdraw application
 */
export async function withdrawApplication(applicationId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('applications')
        .update({ status: 'withdrawn' })
        .eq('id', applicationId)
        .eq('applicant_id', user.id);

    if (error) {
        console.error('[opportunities.withdrawApplication]', error.message);
        return false;
    }

    return true;
}

// ============================================================================
// SAVED OPPORTUNITIES
// ============================================================================

/**
 * Save opportunity
 */
export async function saveOpportunity(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('saved_opportunities')
        .insert({
            user_id: user.id,
            opportunity_id: opportunityId,
        });

    if (error) {
        console.error('[opportunities.saveOpportunity]', error.message);
        return false;
    }

    return true;
}

/**
 * Unsave opportunity
 */
export async function unsaveOpportunity(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('saved_opportunities')
        .delete()
        .eq('user_id', user.id)
        .eq('opportunity_id', opportunityId);

    if (error) {
        console.error('[opportunities.unsaveOpportunity]', error.message);
        return false;
    }

    return true;
}

/**
 * Get saved opportunities
 */
export async function getSavedOpportunities(): Promise<Opportunity[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('saved_opportunities')
        .select(`
      opportunity:opportunities(
        *,
        organization:organizations(id, name, slug, logo_url)
      )
    `)
        .eq('user_id', user.id);

    if (error) {
        console.error('[opportunities.getSavedOpportunities]', error.message);
        return [];
    }

    return data?.map((s) => s.opportunity).filter(Boolean) as Opportunity[] ?? [];
}

/**
 * Check if opportunity is saved
 */
export async function isOpportunitySaved(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data, error } = await supabase
        .from('saved_opportunities')
        .select('id')
        .eq('user_id', user.id)
        .eq('opportunity_id', opportunityId)
        .single();

    return !error && !!data;
}
