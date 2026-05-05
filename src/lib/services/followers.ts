/**
 * Followers Service
 * 
 * Server-side user-to-user follow relationships (one-way, Instagram-style).
 * Separate from connections (mutual, LinkedIn-style).
 * 
 * Uses direct table queries until RPC functions are available.
 * After running migration 020_follows_system.sql, these can optionally 
 * be switched to use RPC for better performance.
 * 
 * @module lib/services/followers
 */

import { createClient } from '@/lib/supabase/server';

export interface FollowCounts {
    followersCount: number;
    followingCount: number;
}

/**
 * Follow a user
 */
export async function followUser(targetUserId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[followers.followUser] No authenticated user');
        return false;
    }

    if (user.id === targetUserId) {
        console.error('[followers.followUser] Cannot follow yourself');
        return false;
    }

    const { error } = await (supabase as any)
        .from('follows')
        .insert({
            follower_id: user.id,
            following_id: targetUserId,
        })
        .select()
        .single();

    // Ignore duplicate key errors (already following)
    if (error && !error.message.includes('duplicate')) {
        console.error('[followers.followUser]', error.message);
        return false;
    }

    return true;
}

/**
 * Unfollow a user
 */
export async function unfollowUser(targetUserId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[followers.unfollowUser] No authenticated user');
        return false;
    }

    const { error } = await (supabase as any)
        .from('follows')
        .delete()
        .eq('follower_id', user.id)
        .eq('following_id', targetUserId);

    if (error) {
        console.error('[followers.unfollowUser]', error.message);
        return false;
    }

    return true;
}

/**
 * Get follow counts for a user using COUNT queries for O(1) performance
 */
export async function getFollowCounts(userId: string): Promise<FollowCounts> {
    const supabase = await createClient();

    // Count followers (people following this user)
    const { count: followersCount, error: error1 } = await (supabase as any)
        .from('follows')
        .select('id', { count: 'exact', head: true })
        .eq('following_id', userId);

    // Count following (people this user follows)
    const { count: followingCount, error: error2 } = await (supabase as any)
        .from('follows')
        .select('id', { count: 'exact', head: true })
        .eq('follower_id', userId);

    if (error1 || error2) {
        console.error('[followers.getFollowCounts]', error1?.message || error2?.message);
        return { followersCount: 0, followingCount: 0 };
    }

    return {
        followersCount: followersCount ?? 0,
        followingCount: followingCount ?? 0,
    };
}

/**
 * Check if current user is following a target user
 */
export async function isFollowing(targetUserId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data, error } = await (supabase as any)
        .from('follows')
        .select('id')
        .eq('follower_id', user.id)
        .eq('following_id', targetUserId)
        .maybeSingle();

    if (error) {
        console.error('[followers.isFollowing]', error.message);
        return false;
    }

    return !!data;
}

/**
 * Get list of users who follow a specific user
 */
export async function getFollowers(userId: string, limit = 50): Promise<{ id: string; displayName: string; avatarUrl: string | null }[]> {
    const supabase = await createClient();

    const { data, error } = await (supabase as any)
        .from('follows')
        .select(`
            follower_id,
            profiles!follows_follower_id_fkey(id, display_name, avatar_url)
        `)
        .eq('following_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('[followers.getFollowers]', error.message);
        return [];
    }

    return (data ?? []).map((row: any) => ({
        id: row.profiles?.id ?? row.follower_id,
        displayName: row.profiles?.display_name ?? 'Unknown',
        avatarUrl: row.profiles?.avatar_url ?? null,
    }));
}

/**
 * Get list of users that a specific user follows
 */
export async function getFollowing(userId: string, limit = 50): Promise<{ id: string; displayName: string; avatarUrl: string | null }[]> {
    const supabase = await createClient();

    const { data, error } = await (supabase as any)
        .from('follows')
        .select(`
            following_id,
            profiles!follows_following_id_fkey(id, display_name, avatar_url)
        `)
        .eq('follower_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('[followers.getFollowing]', error.message);
        return [];
    }

    return (data ?? []).map((row: any) => ({
        id: row.profiles?.id ?? row.following_id,
        displayName: row.profiles?.display_name ?? 'Unknown',
        avatarUrl: row.profiles?.avatar_url ?? null,
    }));
}
