/**
 * User Stats Data Fetcher
 *
 * Reads precomputed counts from the `user_stats` table (maintained by DB triggers).
 * This replaces the slow sequential COUNT(*) queries on follows/connections.
 *
 * SAFE to call from Server Components — uses createClient() (cookies) but is
 * NOT wrapped in unstable_cache. Uses React `cache()` for per-request dedup only.
 *
 * @module lib/data/userStats
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';

export interface UserStats {
    followersCount: number;
    followingCount: number;
    connectionsCount: number;
    postsCount: number;
    profileViewsCount: number;
}

/**
 * Fetch precomputed stats for a user from the user_stats table.
 * Falls back to zeros if no row exists (user has no activity yet).
 *
 * Per-request dedup via React cache() — multiple calls within the same
 * request with the same userId only hit the DB once.
 */
export const getUserStats = cache(async (userId: string): Promise<UserStats> => {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('user_stats')
        .select('followers_count, following_count, connections_count, posts_count, profile_views_count')
        .eq('user_id', userId)
        .maybeSingle();

    if (error) {
        console.error('[userStats.getUserStats]', error.message);
        return { followersCount: 0, followingCount: 0, connectionsCount: 0, postsCount: 0, profileViewsCount: 0 };
    }

    if (!data) {
        return { followersCount: 0, followingCount: 0, connectionsCount: 0, postsCount: 0, profileViewsCount: 0 };
    }

    return {
        followersCount: data.followers_count ?? 0,
        followingCount: data.following_count ?? 0,
        connectionsCount: data.connections_count ?? 0,
        postsCount: data.posts_count ?? 0,
        profileViewsCount: data.profile_views_count ?? 0,
    };
});
