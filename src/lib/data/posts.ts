/**
 * Posts Data Fetcher
 * 
 * Server-side utilities for fetching posts from the database.
 * Used by Server Components only.
 * 
 * @module lib/data/posts
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import {
    PostDTO,
    PaginatedResponse,
    PaginationParams,
    DEFAULT_PAGE_SIZE
} from '@/types/dtos';

/**
 * Fetch paginated feed posts for the current user.
 * 
 * Returns posts from:
 * - Public posts
 * - Posts from connections (future)
 * 
 * Includes author info and current user's interaction state.
 */
export const getFeedPosts = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<PostDTO>> => {
    const { limit = DEFAULT_PAGE_SIZE, offset = 0 } = params;
    const supabase = await createClient();

    // Get current user for interaction state
    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id;

    // Fetch posts with author info via actors → profiles join
    // Only fetch public, non-deleted posts
    const { data: posts, error } = await supabase
        .from('posts')
        .select(`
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
            author_actor_id,
          actors!posts_author_actor_id_fkey (
    id,
    type,
    user_id,
    org_id,
    profiles!actors_user_id_fkey (
        display_name,
        avatar_url,
        bio
    ),
    organizations!actors_org_id_fkey (
    slug,
        name,
        logo_url
    )
)
        `)
        .eq('visibility', 'public')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit);

    if (error) {
        console.error('[getFeedPosts] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!posts || posts.length === 0) {
        return { data: [], hasMore: false };
    }

    // Get user's reactions and bookmarks for these posts
    let userReactions: Set<string> = new Set();
    let userBookmarks: Set<string> = new Set();

    if (userId) {
        const postIds = posts.map(p => p.id);

        // Fetch reactions
        const { data: reactions } = await supabase
            .from('post_reactions')
            .select('post_id')
            .eq('user_id', userId)
            .in('post_id', postIds);

        if (reactions) {
            userReactions = new Set(reactions.map(r => r.post_id));
        }

        // Fetch bookmarks
        const { data: bookmarks } = await supabase
            .from('bookmarks')
            .select('post_id')
            .eq('user_id', userId)
            .in('post_id', postIds);

        if (bookmarks) {
            userBookmarks = new Set(bookmarks.map(b => b.post_id).filter(Boolean) as string[]);
        }
    }

    // Transform to DTOs
    const dtos: PostDTO[] = posts.map((post: any) => {
        // Handle nested join data
              const actor = post.actors as any;
const profile = actor?.profiles as any;
const org = actor?.organizations as any;
const isOrg = actor?.type === 'org';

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
            // author: {
            //     id: actor?.user_id ?? actor?.id ?? '',
            //     displayName: profile?.display_name ?? 'Unknown',
            //     avatarUrl: profile?.avatar_url ?? null,
            //     role: inferRole(profile?.bio),
            // },
     

// author: {
//     id: isOrg
//         ? actor?.org_id ?? actor?.id ?? ''
//         : actor?.user_id ?? actor?.id ?? '',
//     displayName: isOrg
//         ? org?.name ?? 'Unknown'
//         : profile?.display_name ?? 'Unknown',
//     avatarUrl: isOrg
//         ? org?.logo_url ?? null
//         : profile?.avatar_url ?? null,
//     role: isOrg
//         ? 'Institution'
//         : inferRole(profile?.bio),
// },
author: {
    id: isOrg
        ? org?.slug ?? ''
        : actor?.user_id ?? '',
    type: isOrg ? 'org' : 'user',
    displayName: isOrg
        ? org?.name ?? 'Unknown'
        : profile?.display_name ?? 'Unknown',
    avatarUrl: isOrg
        ? org?.logo_url ?? null
        : profile?.avatar_url ?? null,
    role: isOrg
        ? 'Institution'
        : inferRole(profile?.bio),
},
            isLikedByMe: userReactions.has(post.id),
            isBookmarkedByMe: userBookmarks.has(post.id),
        };
    });

    // Check if there are more posts
    const hasMore = posts.length > limit;
    const result = hasMore ? dtos.slice(0, limit) : dtos;

    return {
        data: result,
        hasMore,
        nextCursor: hasMore ? String(offset + limit) : undefined,
    };
});

/**
 * Infer user role from bio (temporary logic until we have explicit roles)
 */
function inferRole(bio: string | null | undefined): string {
    if (!bio) return 'Member';

    const bioLower = bio.toLowerCase();
    if (bioLower.includes('guru') || bioLower.includes('teacher')) return 'Guru';
    if (bioLower.includes('organizer') || bioLower.includes('event')) return 'Event Organizer';
    if (bioLower.includes('institution') || bioLower.includes('academy')) return 'Institution';
    if (bioLower.includes('dancer') || bioLower.includes('odissi')) return 'Odissi Dancer';

    return 'Member';
}

/**
 * Get a single post by ID
 */
export const getPostById = cache(async (postId: string): Promise<PostDTO | null> => {
    const result = await getFeedPosts({ limit: 1 });
    // For now, just refetch - in production you'd query by ID
    // This is a placeholder for the single post fetch
    return result.data.find(p => p.id === postId) ?? null;
});

/**
 * Comment DTO for display
 */
export interface CommentDTO {
    id: string;
    content: string;
    createdAt: string;
    author: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
    };
}

/**
 * Fetch comments for a post
 */
export const getPostComments = cache(async (postId: string): Promise<CommentDTO[]> => {
    const supabase = await createClient();

    const { data: comments, error } = await supabase
        .from('post_comments')
        .select(`
            id,
            content,
            created_at,
            author_id,
            actors!post_comments_author_id_fkey (
                user_id,
                profiles!actors_user_id_fkey (
                    display_name,
                    avatar_url
                )
            )
        `)
        .eq('post_id', postId)
        .is('deleted_at', null)
        .order('created_at', { ascending: true })
        .limit(20);

    if (error) {
        console.error('[getPostComments] Error:', error);
        return [];
    }

    return (comments || []).map(c => {
        const actor = c.actors as any;
        const profile = actor?.profiles as any;
        return {
            id: c.id,
            content: c.content,
            createdAt: c.created_at,
            author: {
                id: actor?.user_id || c.author_id,
                displayName: profile?.display_name || 'Unknown',
                avatarUrl: profile?.avatar_url || null,
            },
        };
    });
});

/**
 * Fetch public posts for a specific user.
 */
export const getUserPosts = cache(async (
    userId: string,
    params: PaginationParams = {}
): Promise<PaginatedResponse<PostDTO>> => {
    const { limit = DEFAULT_PAGE_SIZE, offset = 0 } = params;
    const supabase = await createClient();

    // Get current user for interaction state
    const { data: { user } } = await supabase.auth.getUser();
    const currentUserId = user?.id;

    // Get Actor ID for the target user (posts are linked to actor_id)
    const { data: actor } = await supabase
        .from('actors')
        .select('id')
        .eq('user_id', userId)
        .single();

    if (!actor) {
        return { data: [], hasMore: false };
    }

    const { data: userPosts, error: postsError } = await supabase
        .from('posts')
        .select(`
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
            author_actor_id,
           actors!posts_author_actor_id_fkey (
    id,
    type,
    user_id,
    org_id,
    profiles!actors_user_id_fkey (
        display_name,
        avatar_url,
        bio
    ),
    organizations!actors_org_id_fkey (
    slug,
        name,
        logo_url
    )
)
        `)
        .eq('author_actor_id', actor.id)
        .eq('visibility', 'public')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit);

    if (postsError) {
        console.error('[getUserPosts] Query error:', postsError);
        return { data: [], hasMore: false };
    }

    if (!userPosts || userPosts.length === 0) {
        return { data: [], hasMore: false };
    }

    // Get user's reactions and bookmarks
    let userReactions: Set<string> = new Set();
    let userBookmarks: Set<string> = new Set();

    if (currentUserId) {
        const postIds = userPosts.map(p => p.id);

        const { data: reactions } = await supabase
            .from('post_reactions')
            .select('post_id')
            .eq('user_id', currentUserId)
            .in('post_id', postIds);

        if (reactions) userReactions = new Set(reactions.map(r => r.post_id));

        const { data: bookmarks } = await supabase
            .from('bookmarks')
            .select('post_id')
            .eq('user_id', currentUserId)
            .in('post_id', postIds);

        if (bookmarks) userBookmarks = new Set(bookmarks.map(b => b.post_id));
    }

    const dtos: PostDTO[] = userPosts.map((post: any) => {
      const actor = post.actors as any;
const profile = actor?.profiles as any;
const org = actor?.organizations as any;
const isOrg = actor?.type === 'org';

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
            // author: {
            //     id: actor?.user_id ?? userId,
            //     displayName: profile?.display_name ?? 'Unknown',
            //     avatarUrl: profile?.avatar_url ?? null,
            //     role: inferRole(profile?.bio),
            // },
author: {
    id: isOrg
        ? org?.slug ?? ''
        : actor?.user_id ?? userId,
    type: isOrg ? 'org' : 'user',
    displayName: isOrg
        ? org?.name ?? 'Unknown'
        : profile?.display_name ?? 'Unknown',
    avatarUrl: isOrg
        ? org?.logo_url ?? null
        : profile?.avatar_url ?? null,
    role: isOrg
        ? 'Institution'
        : inferRole(profile?.bio),
},
            isLikedByMe: userReactions.has(post.id),
            isBookmarkedByMe: userBookmarks.has(post.id),
        };
    });

    const hasMore = userPosts.length > limit;
    return {
        data: hasMore ? dtos.slice(0, limit) : dtos,
        hasMore,
        nextCursor: hasMore ? String(offset + limit) : undefined,
    };
});
