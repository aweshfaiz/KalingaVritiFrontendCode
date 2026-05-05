/**
 * Posts Actions
 * 
 * Server Actions for post interactions.
 * These can be called from Client Components safely.
 * 
 * @module lib/actions/posts
 */

'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { actionClient, requireUser, ActionError } from './client';
import { revalidatePath } from 'next/cache';

// Schemas
const postIdSchema = z.object({
    postId: z.string().uuid('Invalid post ID'),
});

/**
 * Like a post
 * Returns updated like count and isLiked state from database
 */
export const likePost = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { error } = await supabase
            .from('post_reactions')
            .insert({
                post_id: parsedInput.postId,
                user_id: user.id,
                type: 'like',
            });

        if (error) {
            if (error.code === '23505') { // Unique violation - already liked
                // Return current state from database
                const { count } = await supabase
                    .from('post_reactions')
                    .select('id', { count: 'exact', head: true })
                    .eq('post_id', parsedInput.postId);

                if (count !== null) {
                    return { likeCount: count ?? 0, isLiked: true };
                }

                const { data: post } = await supabase
                    .from('posts')
                    .select('like_count')
                    .eq('id', parsedInput.postId)
                    .single();

                return { likeCount: post?.like_count ?? 0, isLiked: true };
            }
            throw new ActionError('INTERNAL_ERROR', 'Failed to like post');
        }

        // Fetch fresh like count from reactions (more reliable than triggers)
        const { count } = await supabase
            .from('post_reactions')
            .select('id', { count: 'exact', head: true })
            .eq('post_id', parsedInput.postId);

        if (count !== null) {
            return { likeCount: count ?? 0, isLiked: true };
        }

        const { data: post } = await supabase
            .from('posts')
            .select('like_count')
            .eq('id', parsedInput.postId)
            .single();

        return { likeCount: post?.like_count ?? 0, isLiked: true };
    });

/**
 * Unlike a post
 * Returns updated like count and isLiked state from database
 */
export const unlikePost = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { error } = await supabase
            .from('post_reactions')
            .delete()
            .eq('post_id', parsedInput.postId)
            .eq('user_id', user.id);

        if (error) {
            throw new ActionError('INTERNAL_ERROR', 'Failed to unlike post');
        }

        // Fetch fresh like count from reactions (more reliable than triggers)
        const { count } = await supabase
            .from('post_reactions')
            .select('id', { count: 'exact', head: true })
            .eq('post_id', parsedInput.postId);

        if (count !== null) {
            return { likeCount: count ?? 0, isLiked: false };
        }

        const { data: post } = await supabase
            .from('posts')
            .select('like_count')
            .eq('id', parsedInput.postId)
            .single();

        return { likeCount: post?.like_count ?? 0, isLiked: false };
    });

/**
 * Bookmark a post
 */
export const bookmarkPost = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        // Check if already bookmarked
        const { data: existing } = await supabase
            .from('bookmarks')
            .select('id')
            .eq('post_id', parsedInput.postId)
            .eq('user_id', user.id)
            .single();

        if (existing) {
            // Remove bookmark
            const { error } = await supabase
                .from('bookmarks')
                .delete()
                .eq('id', existing.id);

            if (error) {
                throw new ActionError('INTERNAL_ERROR', 'Failed to remove bookmark');
            }

            return { bookmarked: false };
        } else {
            // Add bookmark
            const { error } = await supabase
                .from('bookmarks')
                .insert({
                    post_id: parsedInput.postId,
                    user_id: user.id,
                });

            if (error) {
                throw new ActionError('INTERNAL_ERROR', 'Failed to bookmark post');
            }

            return { bookmarked: true };
        }
    });

/**
 * Increment share count for a post
 */
export const incrementShareCount = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { supabase } = await requireUser();

        const { data: post, error: fetchError } = await supabase
            .from('posts')
            .select('share_count')
            .eq('id', parsedInput.postId)
            .single();

        if (fetchError) {
            throw new ActionError('NOT_FOUND', 'Post not found');
        }

        const nextCount = (post?.share_count ?? 0) + 1;

        const { data: updated, error: updateError } = await supabase
            .from('posts')
            .update({ share_count: nextCount })
            .eq('id', parsedInput.postId)
            .select('share_count')
            .single();

        if (updateError) {
            throw new ActionError('INTERNAL_ERROR', 'Failed to update share count');
        }

        return { shareCount: updated?.share_count ?? nextCount };
    });

// Post creation schema
// const createPostSchema = z.object({
//     content: z.string().min(1, 'Post content is required').max(2000, 'Post must be 2000 characters or less'),
//     type: z.enum(['video', 'photo', 'thought']).default('thought'),
//     visibility: z.enum(['public', 'invite_only', 'private']).default('public'),
//     mediaUrls: z.array(z.string().url()).optional(),
// });

// ✨✨✨✨✨
// const createPostSchema = z.object({
//     content: z.string().min(1).max(2000),
//     type: z.enum(['video', 'photo', 'thought']).default('thought'),
//     visibility: z.enum(['public', 'invite_only', 'private']).default('public'),
//     mediaUrls: z.array(z.string().url()).optional(),
//     orgId: z.string().uuid().optional(), // 🔥 NEW
// });
// // ✨✨✨✨✨✨

// const createPostSchema = z.object({
//     content: z.string().min(1).max(2000),
//     type: z.enum(['video', 'photo', 'thought']).default('thought'),
//     visibility: z.enum(['public', 'invite_only', 'private']).default('public'),
//     mediaUrls: z.array(z.string().url()).optional(),
//     linkPreview: z.object({
//         url: z.string().url(),
//         title: z.string().max(300).nullable().optional(),
//         description: z.string().max(1000).nullable().optional(),
//         imageUrl: z.string().nullable().optional(),
//     }).nullable().optional(),
//     orgId: z.string().uuid().optional(), // 🔥 allow org posting
// });
/**
 * Create a new post
 * Auto-assigns the authenticated user as the author (RLS-enforced)
 */
// export const createPost = actionClient
//     .schema(createPostSchema)
//     .action(async ({ parsedInput }) => {
//         const { user, supabase } = await requireUser();

//         // First, get the actor_id for this user
//         const { data: actor, error: actorError } = await supabase
//             .from('actors')
//             .select('id')
//             .eq('user_id', user.id)
//             .eq('type', 'user')
//             .single();

//         if (actorError || !actor) {
//             console.error('[createPost] Actor lookup error:', actorError);
//             throw new ActionError('NOT_FOUND', 'User actor not found');
//         }

//         const { data, error } = await supabase
//             .from('posts')
//             .insert({
//                 author_actor_id: actor.id,
//                 content: parsedInput.content,
//                 type: parsedInput.type,
//                 visibility: parsedInput.visibility,
//                 media_urls: parsedInput.mediaUrls || [],
//                 thumbnail_url: parsedInput.mediaUrls?.[0] || null, // Simple fallback
//             })
//             .select('id')
//             .single();

//         if (error) {
//             console.error('[createPost] Insert error:', error);
//             throw new ActionError('INTERNAL_ERROR', 'Failed to create post');
//         }

//         // Revalidate the feed to show the new post
//         revalidatePath('/common-feed');

//         return { postId: data.id };
//     });
// export const createPost = actionClient
//   .schema(createPostSchema)
//   .action(async ({ parsedInput }) => {
//     const { user, supabase } = await requireUser();

//     let actorId: string | null = null;

//     // 🔥 If posting as organization
//     if (parsedInput.orgId) {
//       // 1️⃣ Check membership
//       const { data: membership } = await supabase
//         .from('memberships')
//         .select('role')
//         .eq('org_id', parsedInput.orgId)
//         .eq('user_id', user.id)
//         .single();

//       if (!membership) {
//         throw new ActionError('FORBIDDEN', 'Not authorized for this organization');
//       }

//       // 2️⃣ Get org actor
//       const { data: orgActor, error: orgActorError } = await supabase
//         .from('actors')
//         .select('id')
//         .eq('org_id', parsedInput.orgId)
//         .eq('type', 'org')
//         .single();

//       if (orgActorError || !orgActor) {
//         console.error('[createPost] Org actor lookup error:', orgActorError);
//         throw new ActionError('NOT_FOUND', 'Organization actor not found');
//       }

//       actorId = orgActor.id;
//     } else {
//       // 🔥 Post as user
//       const { data: actor } = await supabase
//         .from('actors')
//         .select('id')
//         .eq('user_id', user.id)
//         .eq('type', 'user')
//         .single();

//       if (!actor) {
//         throw new ActionError('NOT_FOUND', 'User actor not found');
//       }

//       actorId = actor.id;
//     }
// // 🔍 DEBUG LOGS
// console.log("==== CREATE POST DEBUG ====");
// console.log("Current User ID:", user.id);
// console.log("Org ID:", parsedInput.orgId);
// console.log("Actor ID being used:", actorId);

// // Optional: check actor row
// const { data: actorRow } = await supabase
//   .from('actors')
//   .select('*')
//   .eq('id', actorId)
//   .single();

// console.log("Actor Row:", actorRow);
// console.log("===========================");
//     const { data, error } = await supabase
//       .from('posts')
//       .insert({
//         author_actor_id: actorId,
//         content: parsedInput.content,
//         type: parsedInput.type,
//         visibility: parsedInput.visibility,
//         media_urls: parsedInput.mediaUrls || [],
//         thumbnail_url: parsedInput.mediaUrls?.[0] || null,
//       })
//       .select('id')
//       .single();

//     if (error) {
//       console.error('[createPost] Insert error:', error);
//       throw new ActionError('INTERNAL_ERROR', 'Failed to create post');
//     }

//     revalidatePath('/common-feed');

//     return { postId: data.id };
//   });



const createPostSchema = z.object({
  content: z.string().min(1).max(2000),
  type: z.enum(['video', 'photo', 'thought']).default('thought'),
  visibility: z.enum(['public', 'invite_only', 'private']).default('public'),
  mediaUrls: z.array(z.string().url()).optional(),
  linkPreview: z
    .object({
      url: z.string().url(),
      title: z.string().max(300).nullable().optional(),
      description: z.string().max(1000).nullable().optional(),
      imageUrl: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
  orgId: z.string().uuid().optional(),
});


export const createPost = actionClient
  .schema(createPostSchema)
  .action(async ({ parsedInput }) => {
    const { user, supabase } = await requireUser();

    let actorId: string | null = null;

    if (parsedInput.orgId) {
      // Check membership
      const { data: membership } = await supabase
        .from('memberships')
        .select('role')
        .eq('org_id', parsedInput.orgId)
        .eq('user_id', user.id)
        .single();

      if (!membership) {
        throw new ActionError('FORBIDDEN', 'Not authorized for this organization');
      }

      // Get org actor
      const { data: orgActor } = await supabase
        .from('actors')
        .select('id')
        .eq('org_id', parsedInput.orgId)
        .eq('type', 'org')
        .single();

      if (!orgActor) {
        throw new ActionError('NOT_FOUND', 'Organization actor not found');
      }

      actorId = orgActor.id;
    } else {
      const { data: actor } = await supabase
        .from('actors')
        .select('id')
        .eq('user_id', user.id)
        .eq('type', 'user')
        .single();

      if (!actor) {
        throw new ActionError('NOT_FOUND', 'User actor not found');
      }

      actorId = actor.id;
    }

    const { data, error } = await supabase
      .from('posts')
      .insert({
        author_actor_id: actorId,
        content: parsedInput.content,
        type: parsedInput.type,
        visibility: parsedInput.visibility,
        media_urls: parsedInput.mediaUrls || [],
        thumbnail_url: parsedInput.mediaUrls?.[0] || null,
      })
      .select('id')
      .single();

    if (error) {
      console.error('[createPost] Insert error:', error);
      throw new ActionError('INTERNAL_ERROR', 'Failed to create post');
    }

    revalidatePath('/common-feed');

    return { postId: data.id };
  });

  
const createCommentSchema = z.object({
    postId: z.string().uuid(),
    parentId: z.string().uuid().optional(),
    content: z.string().min(1, 'Comment cannot be empty').max(1000, 'Comment too long'),
    mentionUserIds: z.array(z.string().uuid()).max(20).optional(),
});

const mentionLookupSchema = z.object({
    names: z.array(z.string().min(2).max(100)).max(20).optional(),
    query: z.string().min(1).max(100).optional(),
});

const MAX_MENTION_WORDS = 3;
const MAX_MENTION_LOOKUP = 20;

function extractMentionNamesFromText(text: string): string[] {
    const names = new Set<string>();
    const mentionRegex = /(^|\s)@([a-zA-Z0-9._-]+(?:\s[a-zA-Z0-9._-]+)*)/g;
    let match: RegExpExecArray | null;
    while ((match = mentionRegex.exec(text)) !== null) {
        const raw = match[2]?.trim();
        if (!raw) continue;
        const tokens = raw.split(/\s+/).slice(0, MAX_MENTION_WORDS);
        for (let i = 1; i <= tokens.length; i += 1) {
            names.add(tokens.slice(0, i).join(' '));
            if (names.size >= MAX_MENTION_LOOKUP) {
                return Array.from(names);
            }
        }
    }
    return Array.from(names);
}

/**
 * Create a comment
 * post_comments.author_id references profiles(id), which matches auth.users(id)
 */
export const createComment = actionClient
    .schema(createCommentSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();
        const providedMentionIds = Array.from(new Set(parsedInput.mentionUserIds ?? []))
            .filter(id => id !== user.id);
        const mentionNames = extractMentionNamesFromText(parsedInput.content);
        let resolvedMentionIds: string[] = [];
        if (mentionNames.length > 0) {
            const safeNames = mentionNames.filter(name => /^[a-zA-Z0-9._-]+(?: [a-zA-Z0-9._-]+)*$/.test(name));
            if (safeNames.length > 0) {
                const filter = safeNames.map(name => `display_name.ilike.${name}`).join(',');
                const { data: mentionProfiles } = await supabase
                    .from('profiles')
                    .select('id')
                    .eq('is_active', true)
                    .is('deleted_at', null)
                    .or(filter)
                    .limit(MAX_MENTION_LOOKUP);
                resolvedMentionIds = (mentionProfiles ?? []).map(profile => profile.id);
            }
        }
        const mentionUserIds = Array.from(new Set([...providedMentionIds, ...resolvedMentionIds]))
            .filter(id => id !== user.id);
        const { data: commenterProfile } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', user.id)
            .single();
        const commenterName = commenterProfile?.display_name ?? 'Someone';

        // Enforce max depth = 2 (Root -> Reply)
        if (parsedInput.parentId) {
            const { data: parent } = await supabase
                .from('post_comments')
                .select('parent_id')
                .eq('id', parsedInput.parentId)
                .single();

            if (parent && parent.parent_id) {
                throw new ActionError('VALIDATION_FAILED', 'Maximum reply depth exceeded');
            }
        }

        // author_id references profiles(id), which is same as auth.uid()
        const { data, error } = await supabase
            .from('post_comments')
            .insert({
                post_id: parsedInput.postId,
                parent_id: parsedInput.parentId || null,
                author_id: user.id,
                content: parsedInput.content,
            })
            .select('id')
            .single();

        if (error) {
            console.error('[createComment] Insert error:', error);
            throw new ActionError('INTERNAL_ERROR', 'Failed to submit comment');
        }

        // Fetch fresh comment_count from posts table (trigger should have updated it)
        const { data: post } = await supabase
            .from('posts')
            .select('comment_count')
            .eq('id', parsedInput.postId)
            .single();

        revalidatePath('/common-feed');

        // Resolve notification targets: we need actor IDs, not user IDs
        const targetUserIds = new Set<string>();
        let parentAuthorId: string | null = null;

        if (parsedInput.parentId) {
            const { data: parentAuthor } = await supabase
                .from('post_comments')
                .select('author_id')
                .eq('id', parsedInput.parentId)
                .single();
            parentAuthorId = parentAuthor?.author_id ?? null;
            if (parentAuthorId && parentAuthorId !== user.id) {
                targetUserIds.add(parentAuthorId);
            }
        }

        if (mentionUserIds.length > 0) {
            mentionUserIds.forEach(id => {
                if (id !== user.id) targetUserIds.add(id);
            });
        }

        if (targetUserIds.size > 0) {
            const targetIds = Array.from(targetUserIds);
            const actorResults = await Promise.all(
                targetIds.map(async (targetId) => {
                    const { data: actorId } = await (supabase as any)
                        .rpc('get_or_create_user_actor', { p_user_id: targetId });
                    return { userId: targetId, actorId: actorId as string | null };
                })
            );

            const actorMap = new Map(
                actorResults
                    .filter(result => result.actorId)
                    .map(result => [result.userId, result.actorId as string])
            );

            const notifications: Array<{
                target_actor_id: string;
                type: string;
                title: string;
                body: string | null;
                data: Record<string, unknown>;
            }> = [];

            // 1) Reply notification
            if (parentAuthorId && actorMap.has(parentAuthorId)) {
                notifications.push({
                    target_actor_id: actorMap.get(parentAuthorId)!,
                    type: 'comment_reply',
                    title: `${commenterName} replied to your comment`,
                    body: parsedInput.content.slice(0, 120),
                    data: {
                        post_id: parsedInput.postId,
                        comment_id: data.id,
                        parent_comment_id: parsedInput.parentId,
                        commenter_id: user.id,
                    },
                });
            }

            // 2) Mention notifications
            mentionUserIds.forEach(mUserId => {
                if (mUserId !== user.id && mUserId !== parentAuthorId && actorMap.has(mUserId)) {
                    notifications.push({
                        target_actor_id: actorMap.get(mUserId)!,
                        type: 'comment_mention',
                        title: `${commenterName} mentioned you in a comment`,
                        body: parsedInput.content.slice(0, 120),
                        data: {
                            post_id: parsedInput.postId,
                            comment_id: data.id,
                            commenter_id: user.id,
                            mentioned_user_id: mUserId,
                        },
                    });
                }
            });

            if (notifications.length > 0) {
                const { error: notificationError } = await (supabase as any)
                    .rpc('insert_notifications', { p_notifications: notifications });
                if (notificationError) {
                    console.error('[createComment] Notification insert error:', notificationError);
                }
            }
        }
        return { commentId: data.id, commentCount: post?.comment_count ?? 0 };
    });

/**
 * Toggle like on a comment
 */
export const toggleCommentLike = actionClient
    .schema(z.object({ commentId: z.string().uuid() }))
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        // Check if already liked (using 'any' for table to bypass type check for new table)
        const { data: existing } = await supabase
            .from('comment_reactions' as any)
            .select('id')
            .eq('comment_id', parsedInput.commentId)
            .eq('user_id', user.id)
            .single();

        let isLiked = false;
        let likeCount = 0;

        if (existing) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            await supabase.from('comment_reactions' as any).delete().eq('id', (existing as any).id);
            // Decrement like count manually
            const { count } = await supabase
                .from('comment_reactions' as any)
                .select('id', { count: 'exact', head: true })
                .eq('comment_id', parsedInput.commentId);

            await supabase
                .from('post_comments')
                .update({ like_count: count ?? 0 })
                .eq('id', parsedInput.commentId);
            likeCount = count ?? 0;
        } else {
            await supabase.from('comment_reactions' as any).insert({
                comment_id: parsedInput.commentId,
                user_id: user.id,
                type: 'like'
            });
            isLiked = true;
            // Increment like count manually
            const { count } = await supabase
                .from('comment_reactions' as any)
                .select('id', { count: 'exact', head: true })
                .eq('comment_id', parsedInput.commentId);

            await supabase
                .from('post_comments')
                .update({ like_count: count ?? 0 })
                .eq('id', parsedInput.commentId);
            likeCount = count ?? 0;
        }

        return { isLiked, likeCount };
    });

export const deleteComment = actionClient
    .schema(z.object({ commentId: z.string().uuid() }))
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { data: comment, error: fetchError } = await supabase
            .from('post_comments')
            .select('id, author_id, post_id')
            .eq('id', parsedInput.commentId)
            .single();

        if (fetchError || !comment) {
            throw new ActionError('NOT_FOUND', 'Comment not found');
        }

        if (comment.author_id !== user.id) {
            throw new ActionError('FORBIDDEN', 'You cannot delete this comment');
        }

        const { error } = await supabase
            .from('post_comments')
            .update({ deleted_at: new Date().toISOString() })
            .eq('id', parsedInput.commentId);

        if (error) {
            console.error('[deleteComment] Error:', error);
            throw new ActionError('INTERNAL_ERROR', 'Failed to delete comment');
        }

        const { data: post } = await supabase
            .from('posts')
            .select('comment_count')
            .eq('id', comment.post_id)
            .single();

        revalidatePath('/common-feed');
        return { commentId: comment.id, commentCount: post?.comment_count ?? 0 };
    });

/**
 * Fetch comments for a post (callable from client)
 */
export const fetchComments = actionClient
    .schema(z.object({ postId: z.string().uuid() }))
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        // post_comments.author_id references profiles(id) directly
        const { data: comments, error } = await supabase
            .from('post_comments')
            .select(`
                id,
                content,
                created_at,
                parent_id,
                like_count,
                author_id,
                profiles!post_comments_author_id_fkey (
                    id,
                    display_name,
                    avatar_url
                )
            `)
            .eq('post_id', parsedInput.postId)
            .is('deleted_at', null)
            .order('created_at', { ascending: true })
            .limit(100);

        if (error) {
            console.error('[fetchComments] Error:', error);
            return { comments: [] };
        }

        // Fetch user's likes for these comments
        let likedCommentIds = new Set<string>();
        if (user && comments.length > 0) {
            const commentIds = comments.map(c => c.id);
            const { data: likes } = await supabase
                .from('comment_reactions' as any)
                .select('comment_id')
                .eq('user_id', user.id)
                .in('comment_id', commentIds);

            if (likes) {
                likes.forEach((l: any) => likedCommentIds.add(l.comment_id));
            }
        }

        const result = (comments || []).map(c => {
            const profile = c.profiles as any;
            return {
                id: c.id,
                parentId: c.parent_id,
                content: c.content,
                createdAt: c.created_at,
                likeCount: c.like_count ?? 0,
                isLiked: likedCommentIds.has(c.id),
                author: {
                    id: profile?.id || c.author_id,
                    displayName: profile?.display_name || 'Unknown',
                    avatarUrl: profile?.avatar_url || null,
                },
            };
        });

        return { comments: result };
    });

export const resolveMentionUsers = actionClient
    .schema(mentionLookupSchema)
    .action(async ({ parsedInput }) => {
        const { supabase } = await requireUser();
        const names = Array.from(
            new Set((parsedInput.names ?? []).map(name => name.trim()).filter(Boolean))
        );

        const safeNames = names.filter(name => /^[a-zA-Z0-9._-]+(?: [a-zA-Z0-9._-]+)*$/.test(name));
        const safeQuery = parsedInput.query?.trim();

        if (safeNames.length === 0 && !safeQuery) {
            return { users: [] };
        }

        const filters: string[] = [];
        if (safeNames.length > 0) {
            filters.push(...safeNames.map(name => `display_name.ilike.${name}`));
        }
        if (safeQuery) {
            filters.push(`display_name.ilike.${safeQuery}%`);
        }

        const { data, error } = await supabase
            .from('profiles')
            .select('id, display_name, avatar_url, is_verified')
            .eq('is_active', true)
            .is('deleted_at', null)
            .or(filters.join(','))
            .order('is_verified', { ascending: false })
            .order('display_name', { ascending: true })
            .limit(10);

        if (error) {
            console.error('[resolveMentionUsers] Error:', error);
            return { users: [] };
        }

        return {
            users: (data ?? []).map(profile => ({
                id: profile.id,
                displayName: profile.display_name,
                avatarUrl: profile.avatar_url,
                isVerified: profile.is_verified ?? false,
            })),
        };
    });

/**
 * Hide a post from the current user's feed
 * Does not delete the post - just hides it for this user
 */
export const hidePost = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        // Insert into hidden_posts (using 'any' to bypass type check for new table)
        const { error } = await supabase
            .from('hidden_posts' as any)
            .insert({
                user_id: user.id,
                post_id: parsedInput.postId,
            });

        if (error) {
            if (error.code === '23505') {
                // Already hidden - treat as success
                return { hidden: true };
            }
            console.error('[hidePost] Insert error:', error);
            throw new ActionError('INTERNAL_ERROR', 'Failed to hide post');
        }

        revalidatePath('/common-feed');
        return { hidden: true };
    });

/**
 * Delete a post (soft delete).
 * Enforces ownership via actor ID match (defense-in-depth over RLS).
 */
export const deletePost = actionClient
    .schema(postIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        // Resolve actor
        const { data: actor } = await supabase
            .from('actors')
            .select('id')
            .eq('user_id', user.id)
            .single();

        if (!actor) {
            throw new ActionError('NOT_FOUND', 'Actor not found for current user');
        }

        // Delegate to service with ownership
        const { deletePost: deletePostService } = await import('@/lib/services/posts');
        const ok = await deletePostService(parsedInput.postId, actor.id);

        if (!ok) {
            throw new ActionError('INTERNAL_ERROR', 'Failed to delete post or not authorized');
        }

        revalidatePath('/dancer/profile');
        revalidatePath('/common-feed');
        return { success: true };
    });

/**
 * Report a post for review.
 * One report per user per post (unique constraint).
 */
const reportPostSchema = z.object({
    postId: z.string().uuid('Invalid post ID'),
    reason: z.string().min(1, 'Reason is required').max(500, 'Reason too long'),
});

export const reportPost = actionClient
    .schema(reportPostSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { error } = await supabase
            .from('post_reports' as any)
            .insert({
                post_id: parsedInput.postId,
                reporter_id: user.id,
                reason: parsedInput.reason,
            });

        if (error) {
            if (error.code === '23505') {
                return { reported: true, alreadyReported: true };
            }
            console.error('[reportPost] Insert error:', error);
            throw new ActionError('INTERNAL_ERROR', 'Failed to report post');
        }

        return { reported: true, alreadyReported: false };
    });

const postLikersSchema = z.object({
    postId: z.string().uuid('Invalid post ID'),
    limit: z.number().int().min(1).max(10).optional(),
});

/**
 * Fetch recent likers for a post (for display)
 */
export const fetchPostLikers = actionClient
    .schema(postLikersSchema)
    .action(async ({ parsedInput }) => {
        const { supabase } = await requireUser();
        const limit = parsedInput.limit;
        let query = supabase
            .from('post_reactions')
            .select(`
                created_at,
                user_id,
                profiles!post_reactions_user_id_fkey (
                    id,
                    display_name,
                    avatar_url
                )
            `)
            .eq('post_id', parsedInput.postId)
            .eq('type', 'like')
            .order('created_at', { ascending: false });

        if (limit) {
            query = query.limit(limit);
        }

        const { data, error } = await query;

        if (error || !data) {
            console.error('[fetchPostLikers] Error:', error);
            return { likers: [] };
        }

        const likers = data
            .map((row: any) => {
                const profile = row.profiles as any;
                return {
                    id: profile?.id ?? row.user_id,
                    displayName: profile?.display_name ?? 'Unknown',
                    avatarUrl: profile?.avatar_url ?? null,
                };
            })
            .filter(l => l.id);

        return { likers };
    });
