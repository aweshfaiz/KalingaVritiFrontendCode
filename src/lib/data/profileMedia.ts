/**
 * Profile Media Data Fetcher
 * 
 * Server-side fetcher for a user's media posts (videos/photos).
 * Returns display-safe typed objects — all shaping done here, not in client.
 * 
 * @module lib/data/profileMedia
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';

export interface ProfileMediaItem {
    id: string;
    title: string;
    date: string;
    type: 'video' | 'photo';
    thumbnailUrl: string | null;
    mediaUrl: string | null;
    viewCount: number;
}

interface UserMediaResult {
    videos: ProfileMediaItem[];
    photos: ProfileMediaItem[];
}

interface UserPostCounts {
    videoCount: number;
    photoCount: number;
}

const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

function formatDate(iso: string | null): string {
    if (!iso) return '';
    const d = new Date(iso);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

function toMediaItem(row: {
    id: string;
    content: string | null;
    type: string;
    media_urls: string[] | null;
    thumbnail_url: string | null;
    view_count: number | null;
    created_at: string | null;
}): ProfileMediaItem {
    return {
        id: row.id,
        title: row.content?.trim() || 'Untitled',
        date: formatDate(row.created_at),
        type: row.type as 'video' | 'photo',
        thumbnailUrl: row.thumbnail_url,
        mediaUrl: row.media_urls?.[0] ?? null,
        viewCount: row.view_count ?? 0,
    };
}

/**
 * Fetch media posts for a given actor.
 * Sorted by newest first, limited per type.
 */
export const getUserMedia = cache(async (
    actorId: string,
    limit = 12,
): Promise<UserMediaResult> => {
    const supabase = await createClient();

    const [videoResult, photoResult] = await Promise.all([
        supabase
            .from('posts')
            .select('id, content, type, media_urls, thumbnail_url, view_count, created_at')
            .eq('author_actor_id', actorId)
            .eq('type', 'video')
            .is('deleted_at', null)
            .order('created_at', { ascending: false })
            .limit(limit),
        supabase
            .from('posts')
            .select('id, content, type, media_urls, thumbnail_url, view_count, created_at')
            .eq('author_actor_id', actorId)
            .eq('type', 'photo')
            .is('deleted_at', null)
            .order('created_at', { ascending: false })
            .limit(limit),
    ]);

    if (videoResult.error) {
        console.error('[profileMedia.getUserMedia] videos:', videoResult.error.message);
    }
    if (photoResult.error) {
        console.error('[profileMedia.getUserMedia] photos:', photoResult.error.message);
    }

    return {
        videos: (videoResult.data ?? []).map(toMediaItem),
        photos: (photoResult.data ?? []).map(toMediaItem),
    };
});

/**
 * Get true total counts of a user's media posts.
 * Uses head:true for O(1) counting without fetching rows.
 */
export const getUserPostCounts = cache(async (
    actorId: string,
): Promise<UserPostCounts> => {
    const supabase = await createClient();

    const [videoCount, photoCount] = await Promise.all([
        supabase
            .from('posts')
            .select('id', { count: 'exact', head: true })
            .eq('author_actor_id', actorId)
            .eq('type', 'video')
            .is('deleted_at', null),
        supabase
            .from('posts')
            .select('id', { count: 'exact', head: true })
            .eq('author_actor_id', actorId)
            .eq('type', 'photo')
            .is('deleted_at', null),
    ]);

    return {
        videoCount: videoCount.count ?? 0,
        photoCount: photoCount.count ?? 0,
    };
});
