/**
 * Posts Service
 * 
 * Server-side posts/content data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/posts
 */

import { createClient } from '@/lib/supabase/server';

// Types inferred from database schema
interface Post {
    id: string;
    author_actor_id: string;
    type: 'photo' | 'video' | 'thought';
    content: string | null;
    media_urls: string[] | null;
    thumbnail_url: string | null;
    visibility: 'public' | 'invite_only' | 'private';
    like_count: number;
    comment_count: number;
    share_count: number;
    view_count: number;
    is_pinned: boolean;
    created_at: string;
    updated_at: string;
}

interface PostReaction {
    id: string;
    post_id: string;
    user_id: string;
    type: 'like' | 'love' | 'celebrate' | 'insightful';
    created_at: string;
}

interface PostComment {
    id: string;
    post_id: string;
    author_id: string;
    parent_id: string | null;
    content: string;
    like_count: number;
    created_at: string;
}

// ============================================================================
// ACTOR HELPERS
// ============================================================================

/**
 * Resolve a user's actor ID from their auth user ID.
 * Canonical helper — import from here, do not duplicate.
 */
export async function getActorIdForUser(userId: string): Promise<string | null> {
    const supabase = await createClient();

    const { data } = await supabase
        .from('actors')
        .select('id')
        .eq('user_id', userId)
        .single();

    return data?.id ?? null;
}

/** Internal convenience wrapper — resolves actor for current auth session. */
async function getCurrentActorId(): Promise<string | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    return getActorIdForUser(user.id);
}

// ============================================================================
// POSTS
// ============================================================================

/**
 * Get feed posts (public, recent first)
 * Uses cursor-based pagination for O(log n) performance
 */
export async function getFeedPosts(limit = 20, before?: string): Promise<Post[]> {
    const supabase = await createClient();

    let query = supabase
        .from('posts')
        .select(`
            *,
            author:actors!posts_author_actor_id_fkey(
                id,
                type,
                user:profiles(id, display_name, avatar_url),
                org:organizations(id, name, logo_url)
            )
        `)
        .eq('visibility', 'public')
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (before) {
        query = query.lt('created_at', before);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[posts.getFeedPosts]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get post by ID
 */
export async function getPost(postId: string): Promise<Post | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('posts')
        .select(`
            *,
            author:actors!posts_author_actor_id_fkey(
                id,
                type,
                user:profiles(id, display_name, avatar_url),
                org:organizations(id, name, logo_url)
            )
        `)
        .eq('id', postId)
        .single();

    if (error) {
        console.error('[posts.getPost]', error.message);
        return null;
    }

    return data;
}

/**
 * Create a new post
 */
export async function createPost(
    type: 'photo' | 'video' | 'thought',
    content: string | null,
    mediaUrls?: string[]
): Promise<Post | null> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) {
        console.error('[posts.createPost] No actor found');
        return null;
    }

    const { data, error } = await supabase
        .from('posts')
        .insert({
            author_actor_id: actorId,
            type,
            content,
            media_urls: mediaUrls,
        })
        .select()
        .single();

    if (error) {
        console.error('[posts.createPost]', error.message);
        return null;
    }

    return data;
}

/**
 * Delete post (soft delete).
 * Requires actorId for explicit ownership validation (defense-in-depth over RLS).
 */
export async function deletePost(postId: string, actorId: string): Promise<boolean> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('posts')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', postId)
        .eq('author_actor_id', actorId)
        .select('id');

    if (error) {
        console.error('[posts.deletePost]', error.message);
        return false;
    }

    if (!data || data.length === 0) {
        console.error('[posts.deletePost] Post not found or not owned by actor');
        return false;
    }

    return true;
}

// ============================================================================
// REACTIONS
// ============================================================================

/**
 * Like a post
 */
export async function likePost(
    postId: string,
    type: 'like' | 'love' | 'celebrate' | 'insightful' = 'like'
): Promise<PostReaction | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[posts.likePost] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('post_reactions')
        .insert({
            post_id: postId,
            user_id: user.id,
            type,
        })
        .select()
        .single();

    if (error) {
        console.error('[posts.likePost]', error.message);
        return null;
    }

    return data;
}

/**
 * Unlike a post
 */
export async function unlikePost(postId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('post_reactions')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', user.id);

    if (error) {
        console.error('[posts.unlikePost]', error.message);
        return false;
    }

    return true;
}

/**
 * Check if user has liked a post
 */
export async function hasLikedPost(postId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data } = await supabase
        .from('post_reactions')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .single();

    return !!data;
}

// ============================================================================
// COMMENTS
// ============================================================================

/**
 * Get comments for a post
 */
export async function getPostComments(postId: string, limit = 50): Promise<PostComment[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('post_comments')
        .select(`
            *,
            author:profiles!post_comments_author_id_fkey(id, display_name, avatar_url)
        `)
        .eq('post_id', postId)
        .is('deleted_at', null)
        .order('created_at', { ascending: true })
        .limit(limit);

    if (error) {
        console.error('[posts.getPostComments]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Add comment to a post
 */
export async function addComment(
    postId: string,
    content: string,
    parentId?: string
): Promise<PostComment | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[posts.addComment] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('post_comments')
        .insert({
            post_id: postId,
            author_id: user.id,
            content,
            parent_id: parentId,
        })
        .select()
        .single();

    if (error) {
        console.error('[posts.addComment]', error.message);
        return null;
    }

    return data;
}

/**
 * Delete comment (soft delete)
 */
export async function deleteComment(commentId: string): Promise<boolean> {
    const supabase = await createClient();

    const { error } = await supabase
        .from('post_comments')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', commentId);

    if (error) {
        console.error('[posts.deleteComment]', error.message);
        return false;
    }

    return true;
}
