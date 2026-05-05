/**
 * Organizations Service
 * 
 * Server-side organization and membership data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/organizations
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Organization = Database['public']['Tables']['organizations']['Row'];
type OrganizationInsert = Database['public']['Tables']['organizations']['Insert'];
type OrganizationUpdate = Database['public']['Tables']['organizations']['Update'];
type Membership = Database['public']['Tables']['memberships']['Row'];
type MembershipRole = Database['public']['Enums']['membership_role'];

/**
 * Get organization by ID
 */
// export async function getOrganization(orgId: string): Promise<Organization | null> {
//     const supabase = await createClient();

//     const { data, error } = await supabase
//         .from('organizations')
//         .select('*')
//         .eq('id', orgId)
//         .single();

//     if (error) {
//         console.error('[organizations.getOrganization]', error.message);
//         return null;
//     }

//     return data;
// }

export async function getOrganization(orgId: string): Promise<any | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('organizations')
    .select(`
      *,
      members:memberships(
        id,
        role,
        accepted_at,
        user_id,
        profiles!memberships_user_id_fkey(
          id,
          display_name,
          email,
          avatar_url
        )
      )
    `)
    .eq('id', orgId)
    .single();

  if (error) {
    console.error('[organizations.getOrganization]', error.message);
    return null;
  }

  return data;
}

/**
 * Get organization by slug
 */
// export async function getOrganizationBySlug(slug: string): Promise<Organization | null> {
//     const supabase = await createClient();

//     const { data, error } = await supabase
//         .from('organizations')
//         .select('*')
//         .eq('slug', slug)
//         .single();

//     if (error) {
//         console.error('[organizations.getOrganizationBySlug]', error.message);
//         return null;
//     }

//     return data;
// }

export async function getOrganizationBySlug(slug: string): Promise<any | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('organizations')
    .select(`
      *,
      members:memberships(
        id,
        role,
        accepted_at,
        user_id,
        profiles!memberships_user_id_fkey(
          id,
          display_name,
          email,
          avatar_url
        )
      )
    `)
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('[organizations.getOrganizationBySlug]', error.message);
    return null;
  }

  return data;
}

/**
 * Create new organization (user becomes owner automatically via trigger)
 */
export async function createOrganization(
    org: Omit<OrganizationInsert, 'created_by'>
): Promise<Organization | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[organizations.createOrganization] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('organizations')
        .insert({
            ...org,
            created_by: user.id,
        })
        .select()
        .single();

    if (error) {
        console.error('[organizations.createOrganization]', error.message);
        return null;
    }

    return data;
}

/**
 * Update organization (requires admin role via RLS)
 */
export async function updateOrganization(
    orgId: string,
    updates: OrganizationUpdate
): Promise<Organization | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('organizations')
        .update(updates)
        .eq('id', orgId)
        .select()
        .single();

    if (error) {
        console.error('[organizations.updateOrganization]', error.message);
        return null;
    }

    return data;
}

/**
 * Get organizations the current user is a member of
 */
export async function getUserOrganizations(): Promise<(Membership & { organization: Organization })[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('memberships')
        .select(`
      *,
      organization:organizations(*)
    `)
        .eq('user_id', user.id);

    if (error) {
        console.error('[organizations.getUserOrganizations]', error.message);
        return [];
    }

    return data as (Membership & { organization: Organization })[];
}

/**
 * Get organization members
 */
export async function getOrganizationMembers(orgId: string): Promise<Membership[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('memberships')
        .select(`
      *,
      profile:profiles(id, display_name, avatar_url)
    `)
        .eq('org_id', orgId);

    if (error) {
        console.error('[organizations.getOrganizationMembers]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Invite user to organization (requires admin role via RLS)
 */
export async function inviteMember(
    orgId: string,
    userId: string,
    role: MembershipRole = 'member'
): Promise<Membership | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
        .from('memberships')
        .insert({
            org_id: orgId,
            user_id: userId,
            role,
            invited_by: user.id,
        })
        .select()
        .single();

    if (error) {
        console.error('[organizations.inviteMember]', error.message);
        return null;
    }

    return data;
}

/**
 * Update member role (requires admin role via RLS)
 */
export async function updateMemberRole(
    membershipId: string,
    role: MembershipRole
): Promise<Membership | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('memberships')
        .update({ role })
        .eq('id', membershipId)
        .select()
        .single();

    if (error) {
        console.error('[organizations.updateMemberRole]', error.message);
        return null;
    }

    return data;
}

/**
 * Remove member or leave organization
 */
export async function removeMember(membershipId: string): Promise<boolean> {
    const supabase = await createClient();

    const { error } = await supabase
        .from('memberships')
        .delete()
        .eq('id', membershipId);

    if (error) {
        console.error('[organizations.removeMember]', error.message);
        return false;
    }

    return true;
}

/**
 * Search organizations
 * Uses safe parameterized queries to prevent SQL injection
 */
export async function searchOrganizations(
    query: string,
    type?: Database['public']['Enums']['org_type'],
    limit = 20
): Promise<Organization[]> {
    const supabase = await createClient();

    // Sanitize input: remove dangerous characters, limit length
    const sanitizedQuery = query
        .replace(/[%_\\]/g, '') // Remove SQL wildcards and escape chars
        .slice(0, 100); // Limit query length

    if (!sanitizedQuery.trim()) {
        return [];
    }

    // Use safe ilike with escaped parameter - Supabase handles parameterization
    const searchPattern = `%${sanitizedQuery}%`;
    let queryBuilder = supabase
        .from('organizations')
        .select('*')
        .ilike('name', searchPattern);

    if (type) {
        queryBuilder = queryBuilder.eq('type', type);
    }

    const { data, error } = await queryBuilder.limit(Math.min(limit, 50));

    if (error) {
        console.error('[organizations.searchOrganizations]', error.message);
        return [];
    }

    return data ?? [];
}

// ============================================================================
// PUBLIC MEMBERSHIP LOOKUPS (cross-user, bypasses memberships RLS via RPC)
// ============================================================================

export interface UserPublicMembership {
    membership_id: string;
    org_id: string;
    org_name: string;
    org_slug: string;
    org_logo_url: string | null;
    org_type: Database['public']['Enums']['org_type'] | null;
    role: MembershipRole;
}

/**
 * Get public organization memberships for any user.
 * Uses the `get_user_public_memberships` RPC (SECURITY DEFINER)
 * so it works even when viewing another user's profile.
 */
export async function getUserPublicMemberships(
    userId: string
): Promise<UserPublicMembership[]> {
    const supabase = await createClient();

    const { data, error } = await supabase.rpc('get_user_public_memberships', {
        target_user_id: userId,
    });

    if (error) {
        console.error('[organizations.getUserPublicMemberships]', error.message);
        return [];
    }

    return (data ?? []) as UserPublicMembership[];
}

/**
 * Check if current user has role in organization
 */
export async function hasOrgRole(
    orgId: string,
    minRole: MembershipRole = 'member'
): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data, error } = await supabase
        .from('memberships')
        .select('role')
        .eq('org_id', orgId)
        .eq('user_id', user.id)
        .single();

    if (error || !data) return false;

    const roleHierarchy: Record<MembershipRole, number> = {
        owner: 3,
        admin: 2,
        member: 1,
    };

    return roleHierarchy[data.role] >= roleHierarchy[minRole];
}
