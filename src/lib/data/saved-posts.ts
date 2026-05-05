/**
 * Saved Posts Data Fetcher
 *
 * Server-side utility for fetching the current user's bookmarked posts.
 *
 * @module lib/data/saved-posts
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import { PostDTO, PaginatedResponse, PaginationParams, DEFAULT_PAGE_SIZE } from '@/types/dtos';

function inferRole(bio: string | null | undefined): string {
    if (!bio) return 'Member';
    const b = bio.toLowerCase();
    if (b.includes('guru') || b.includes('teacher')) return 'Guru';
    if (b.includes('organizer') || b.includes('event')) return 'Event Organizer';
    if (b.includes('institution') || b.includes('academy')) return 'Institution';
    if (b.includes('dancer') || b.includes('odissi')) return 'Odissi Dancer';
    return 'Member';
}

/**
 * Fetch paginated saved (bookmarked) posts for the current user.
 *
 * Strategy:
 *   1. Fetch bookmark rows (post_id) for the user, ordered by created_at DESC.
 *   2. Batch-fetch the corresponding posts with author info.
 *   3. Fetch user's reactions for those posts.
 *   4. Transform to PostDTO[].
 *
 * Complexity: O(n) where n = number of bookmarked posts fetched (bounded by limit).
 */
export const getSavedPosts = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<PostDTO>> => {
    const { limit = DEFAULT_PAGE_SIZE, offset = 0 } = params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: [], hasMore: false };
    const userId = user.id;

    // 1. Fetch bookmark rows with nested post + author data
    const { data: bookmarks, error } = await supabase
        .from('bookmarks')
        .select(`
            id,
            created_at,
            post_id,
            posts!bookmarks_post_id_fkey (
                id,
                content,
                type,
                media_urls,
                thumbnail_url,
                link_url,
                link_title,
                link_description,
                link_image_url,
                like_count,
                comment_count,
                share_count,
                view_count,
                is_pinned,
                visibility,
                created_at,
                deleted_at,
                author_actor_id,
                actors!posts_author_actor_id_fkey (
                    id,
                    user_id,
                    profiles!actors_user_id_fkey (
                        display_name,
                        avatar_url,
                        bio
                    )
                )
            )
        `)
        .eq('user_id', userId)
        .not('post_id', 'is', null)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit);

    if (error) {
        console.error('[getSavedPosts] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!bookmarks || bookmarks.length === 0) {
        return { data: [], hasMore: false };
    }

    // Filter out deleted posts and extract valid post data
    const validBookmarks = bookmarks.filter(b => {
        const post = b.posts as any;
        return post && !post.deleted_at;
    });

    if (validBookmarks.length === 0) {
        return { data: [], hasMore: false };
    }

    // 2. Fetch user's reactions for these posts
    const postIds = validBookmarks.map(b => (b.posts as any).id);
    let userReactions: Set<string> = new Set();

    const { data: reactions } = await supabase
        .from('post_reactions')
        .select('post_id')
        .eq('user_id', userId)
        .in('post_id', postIds);

    if (reactions) {
        userReactions = new Set(reactions.map(r => r.post_id));
    }

    // 3. Transform to DTOs
    const dtos: PostDTO[] = validBookmarks.map(bookmark => {
        const post = bookmark.posts as any;
        const actor = post.actors as any;
        const profile = actor?.profiles as any;

        return {
            id: post.id,
            content: post.content,
            type: post.type as PostDTO['type'],
            mediaUrls: post.media_urls ?? [],
            thumbnailUrl: post.thumbnail_url,
            linkPreview: post.link_url
                ? {
                    url: post.link_url,
                    title: post.link_title ?? null,
                    description: post.link_description ?? null,
                    imageUrl: post.link_image_url ?? null,
                }
                : null,
            likeCount: post.like_count ?? 0,
            commentCount: post.comment_count ?? 0,
            shareCount: post.share_count ?? 0,
            viewCount: post.view_count ?? 0,
            isPinned: post.is_pinned ?? false,
            visibility: post.visibility as PostDTO['visibility'],
            createdAt: post.created_at ?? new Date().toISOString(),
            author: {
                id: actor?.user_id ?? actor?.id ?? '',
                displayName: profile?.display_name ?? 'Unknown',
                avatarUrl: profile?.avatar_url ?? null,
                role: inferRole(profile?.bio),
            },
            isLikedByMe: userReactions.has(post.id),
            isBookmarkedByMe: true, // By definition — it's in their bookmarks
        };
    });

    const hasMore = bookmarks.length > limit;
    return {
        data: hasMore ? dtos.slice(0, limit) : dtos,
        hasMore,
        nextCursor: hasMore ? String(offset + limit) : undefined,
    };
});
