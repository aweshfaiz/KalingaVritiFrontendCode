/**
 * Follows Service
 * 
 * Server-side user-to-organization follows via memberships.
 * Uses 'member' role as the database only supports owner/admin/member.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/follows
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Membership = Database['public']['Tables']['memberships']['Row'];

/**
 * Follow an organization (creates member relationship)
 * Uses 'member' role since schema only supports owner/admin/member
 */
export async function followOrganization(orgId: string): Promise<Membership | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[follows.followOrganization] No authenticated user');
        return null;
    }

    // Check if already following
    const { data: existing } = await supabase
        .from('memberships')
        .select('id')
        .eq('user_id', user.id)
        .eq('org_id', orgId)
        .single();

    if (existing) {
        console.warn('[follows.followOrganization] Already following org:', orgId);
        return existing as unknown as Membership;
    }

    const { data, error } = await supabase
        .from('memberships')
        .insert({
            user_id: user.id,
            org_id: orgId,
            role: 'member', // Uses 'member' since follower not in schema
        })
        .select()
        .single();

    if (error) {
        console.error('[follows.followOrganization]', error.message);
        return null;
    }

    return data;
}

/**
 * Unfollow an organization (removes member relationship)
 */
export async function unfollowOrganization(orgId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    // Only delete if user is a member (not owner/admin)
    const { error } = await supabase
        .from('memberships')
        .delete()
        .eq('user_id', user.id)
        .eq('org_id', orgId)
        .eq('role', 'member');

    if (error) {
        console.error('[follows.unfollowOrganization]', error.message);
        return false;
    }

    return true;
}

/**
 * Check if current user follows an organization
 */
export async function isFollowingOrganization(orgId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data } = await supabase
        .from('memberships')
        .select('id')
        .eq('user_id', user.id)
        .eq('org_id', orgId)
        .single();

    return !!data;
}

/**
 * Get organizations the current user follows
 */
export async function getFollowedOrganizations(): Promise<Membership[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('memberships')
        .select(`
            *,
            organization:organizations(id, name, slug, logo_url, org_type)
        `)
        .eq('user_id', user.id);

    if (error) {
        console.error('[follows.getFollowedOrganizations]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get follower/member count for an organization
 * Uses COUNT query for O(1) performance
 */
export async function getOrganizationFollowerCount(orgId: string): Promise<number> {
    const supabase = await createClient();

    const { count, error } = await supabase
        .from('memberships')
        .select('id', { count: 'exact', head: true })
        .eq('org_id', orgId);

    if (error) {
        console.error('[follows.getOrganizationFollowerCount]', error.message);
        return 0;
    }

    return count ?? 0;
}
