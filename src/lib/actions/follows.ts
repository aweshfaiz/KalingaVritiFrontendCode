'use server';

/**
 * Follow Actions
 * 
 * Server actions for follow/unfollow operations.
 * 
 * @module lib/actions/follows
 */

import { followUser, unfollowUser, isFollowing, getFollowCounts } from '@/lib/services/followers';
import type { FollowCounts } from '@/lib/services/followers';

export interface FollowActionResult {
    success: boolean;
    error?: string;
    isFollowing?: boolean;
}

export interface FollowCountsResult {
    success: boolean;
    error?: string;
    counts?: FollowCounts;
}

export interface FollowStatusResult {
    success: boolean;
    error?: string;
    isFollowing?: boolean;
}

/**
 * Toggle follow status for a user
 */
export async function toggleFollow(targetUserId: string): Promise<FollowActionResult> {
    try {
        const currentlyFollowing = await isFollowing(targetUserId);

        if (currentlyFollowing) {
            const success = await unfollowUser(targetUserId);
            return { success, isFollowing: false };
        } else {
            const success = await followUser(targetUserId);
            return { success, isFollowing: true };
        }
    } catch (error) {
        console.error('[actions/follows.toggleFollow]', error);
        return { success: false, error: 'Failed to update follow status' };
    }
}

/**
 * Follow a user
 */
export async function followAction(targetUserId: string): Promise<FollowActionResult> {
    try {
        const success = await followUser(targetUserId);
        return { success, isFollowing: true };
    } catch (error) {
        console.error('[actions/follows.followAction]', error);
        return { success: false, error: 'Failed to follow user' };
    }
}

/**
 * Unfollow a user
 */
export async function unfollowAction(targetUserId: string): Promise<FollowActionResult> {
    try {
        const success = await unfollowUser(targetUserId);
        return { success, isFollowing: false };
    } catch (error) {
        console.error('[actions/follows.unfollowAction]', error);
        return { success: false, error: 'Failed to unfollow user' };
    }
}

/**
 * Get follow counts for a user
 */
export async function getFollowCountsAction(userId: string): Promise<FollowCountsResult> {
    try {
        const counts = await getFollowCounts(userId);
        return { success: true, counts };
    } catch (error) {
        console.error('[actions/follows.getFollowCountsAction]', error);
        return { success: false, error: 'Failed to get follow counts' };
    }
}

/**
 * Check if current user is following a target user
 */
export async function getFollowStatus(targetUserId: string): Promise<FollowStatusResult> {
    try {
        const following = await isFollowing(targetUserId);
        return { success: true, isFollowing: following };
    } catch (error) {
        console.error('[actions/follows.getFollowStatus]', error);
        return { success: false, error: 'Failed to get follow status' };
    }
}
