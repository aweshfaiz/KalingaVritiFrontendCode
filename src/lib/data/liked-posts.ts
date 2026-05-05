/**
 * Liked Posts Data Fetcher
 *
 * Server-side utility for fetching posts the current user has liked.
 *
 * @module lib/data/liked-posts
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
 * Fetch paginated liked posts for the current user.
 *
 * Strategy:
 *   1. Fetch reaction rows (post_id) for the user, ordered by created_at DESC.
 *   2. Join through to posts → actors → profiles in a single query.
 *   3. Fetch user's bookmarks for those posts.
 *   4. Transform to PostDTO[].
 *
 * Complexity: O(n) where n = number of liked posts fetched (bounded by limit).
 */
export const getLikedPosts = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<PostDTO>> => {
    const { limit = DEFAULT_PAGE_SIZE, offset = 0 } = params;
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: [], hasMore: false };
    const userId = user.id;

    // 1. Fetch reaction rows with nested post + author data
    const { data: reactions, error } = await supabase
        .from('post_reactions')
        .select(`
            id,
            created_at,
            post_id,
            posts!post_reactions_post_id_fkey (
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
        .order('created_at', { ascending: false })
        .range(offset, offset + limit);

    if (error) {
        console.error('[getLikedPosts] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!reactions || reactions.length === 0) {
        return { data: [], hasMore: false };
    }

    // Filter out deleted posts
    const validReactions = reactions.filter(r => {
        const post = r.posts as any;
        return post && !post.deleted_at;
    });

    if (validReactions.length === 0) {
        return { data: [], hasMore: false };
    }

    // 2. Fetch user's bookmarks for these posts
    const postIds = validReactions.map(r => (r.posts as any).id);
    let userBookmarks: Set<string> = new Set();

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('post_id')
        .eq('user_id', userId)
        .in('post_id', postIds);

    if (bookmarks) {
        userBookmarks = new Set(bookmarks.map(b => b.post_id).filter(Boolean) as string[]);
    }

    // 3. Transform to DTOs
    const dtos: PostDTO[] = validReactions.map(reaction => {
        const post = reaction.posts as any;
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
                type: actor?.type === "organization" ? "org" : "user",
                displayName: profile?.display_name ?? 'Unknown',
                avatarUrl: profile?.avatar_url ?? null,
                role: inferRole(profile?.bio),
            },
            isLikedByMe: true, // By definition — it's in their reactions
            isBookmarkedByMe: userBookmarks.has(post.id),
        };
    });

    const hasMore = reactions.length > limit;
    return {
        data: hasMore ? dtos.slice(0, limit) : dtos,
        hasMore,
        nextCursor: hasMore ? String(offset + limit) : undefined,
    };
});
