/**
 * Messaging Server Actions
 * 
 * Server Actions for real-time messaging with connection-based rules.
 * 
 * RULES ENFORCED:
 * - Connected users: unlimited messaging
 * - Non-connected: 1 message until recipient replies or connection accepted
 * - Declined/Blocked: no messaging allowed
 * - User↔User only (no org messaging in this phase)
 * 
 * @module lib/actions/messaging
 */

'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import {
    type ActionResult,
    type MessageDTO,
    type ConversationDTO,
    type MessagingStatus,
    type UserSearchResult,
    MessagingErrorCodes,
} from '@/lib/types/messaging';

// ============================================================================
// VALIDATION SCHEMAS
// ============================================================================

const uuidSchema = z.string().uuid('Invalid ID format');

const getOrCreateConversationSchema = z.object({
    recipientUserId: uuidSchema,
});

const sendMessageSchema = z.object({
    conversationId: uuidSchema,
    content: z.string().min(1, 'Message cannot be empty').max(5000, 'Message too long (max 5000 characters)'),
});

const getMessagesSchema = z.object({
    conversationId: uuidSchema,
    cursor: z.string().optional(),
    limit: z.number().int().min(1).max(100).default(50),
});

const searchUsersSchema = z.object({
    query: z.string().min(2, 'Search query must be at least 2 characters').max(100),
    limit: z.number().int().min(1).max(50).default(10),
});

// ============================================================================
// HELPERS
// ============================================================================

async function getCurrentUser() {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
        return { user: null, supabase, error: 'Unauthorized' };
    }
    return { user, supabase, error: null };
}

/**
 * Verify that a user exists in the profiles table
 */
async function verifyUserExists(supabase: Awaited<ReturnType<typeof createClient>>, userId: string): Promise<boolean> {
    const { data } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', userId)
        .single();
    return !!data;
}

// Helper for calling RPC functions not yet in generated types
type AnyRpc = { rpc: (fn: string, params?: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }> };

// ============================================================================
// ACTIONS
// ============================================================================

/**
 * Get or create a 1:1 conversation with another user.
 * 
 * @param recipientUserId - UUID of the user to start conversation with
 * @returns ActionResult with conversationId and messagingStatus
 */
export async function getOrCreateConversation(recipientUserId: string): Promise<ActionResult<{
    conversationId: string;
    messagingStatus: MessagingStatus;
}>> {
    // Validate input
    const inputValidation = getOrCreateConversationSchema.safeParse({ recipientUserId });
    if (!inputValidation.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: inputValidation.error.errors[0]?.message || 'Invalid recipient ID',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in to start a conversation',
            },
        };
    }

    // Prevent self-conversation
    if (user.id === recipientUserId) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.SELF_CONVERSATION,
                message: 'Cannot start conversation with yourself',
            },
        };
    }

    // Verify recipient exists
    const recipientExists = await verifyUserExists(supabase, recipientUserId);
    if (!recipientExists) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.USER_NOT_FOUND,
                message: 'User not found',
            },
        };
    }

    // Use DB function to find or create conversation
    const { data, error } = await (supabase as unknown as AnyRpc)
        .rpc('find_or_create_dm_conversation', {
            user1_id: user.id,
            user2_id: recipientUserId
        });

    if (error) {
        console.error('[getOrCreateConversation] Error:', error);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to create conversation. Please try again.',
            },
        };
    }

    const conversationId = data as unknown as string;

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getOrCreateConversation] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    // Get messaging status for the current actor
    const { data: statusData, error: statusError } = await (supabase as unknown as AnyRpc)
        .rpc('get_messaging_status', {
            conv_id: conversationId,
            my_actor: actorId
        });

    if (statusError) {
        console.error('[getOrCreateConversation] Status error:', statusError);
    }

    return {
        success: true,
        data: {
            conversationId,
            messagingStatus: (statusData as unknown as MessagingStatus) ?? { canSend: false, reason: null }
        },
    };
}

/**
 * Send a message in a conversation.
 * RLS + can_send_message() enforce messaging rules.
 * 
 * @param input - Object containing conversationId and content
 * @returns ActionResult with the sent message
 */
export async function sendMessage(input: { conversationId: string; content: string }): Promise<ActionResult<{
    message: MessageDTO;
}>> {
    // Validate input
    const parsed = sendMessageSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: parsed.error.errors[0]?.message || 'Invalid input',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in to send messages',
            },
        };
    }

    const { conversationId, content } = parsed.data;

    // Resolve sender actor id (stable across actor model)
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[sendMessage] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve sender identity',
            },
        };
    }

    const senderActorId = actorData as string;

    // Insert message (RLS will enforce can_send_message)
    const { data, error } = await supabase
        .from('messages')
        .insert({
            conversation_id: conversationId,
            sender_actor_id: senderActorId,
            content: content.trim(),
        })
        .select(`
            id,
            conversation_id,
            sender_actor_id,
            content,
            created_at
        `)
        .single();

    if (error) {
        console.error('[sendMessage] Error:', error);

        // Check if it's a permission error
        if (error.code === '42501' || error.message.includes('policy')) {
            const { data: status } = await (supabase as unknown as AnyRpc).rpc('get_messaging_status', {
                conv_id: conversationId,
                my_actor: senderActorId
            });

            const reason = (status as unknown as MessagingStatus)?.reason;
            if (reason === 'awaiting_reply_or_connection') {
                return {
                    success: false,
                    error: {
                        code: MessagingErrorCodes.AWAITING_REPLY,
                        message: 'You can only send one message until this user connects with you or replies',
                    },
                };
            }
            if (reason === 'connection_declined') {
                return {
                    success: false,
                    error: {
                        code: MessagingErrorCodes.CONNECTION_DECLINED,
                        message: 'This user has declined your connection request',
                    },
                };
            }
            if (reason === 'user_blocked') {
                return {
                    success: false,
                    error: {
                        code: MessagingErrorCodes.USER_BLOCKED,
                        message: 'You cannot send messages to this user',
                    },
                };
            }
            return {
                success: false,
                error: {
                    code: MessagingErrorCodes.PERMISSION_DENIED,
                    message: 'You do not have permission to send messages in this conversation',
                },
            };
        }

        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to send message. Please try again.',
            },
        };
    }

    // Conversation last_message_at is updated by DB trigger

    // Fetch sender profile for DTO
    const { data: profile } = await supabase
        .from('profiles')
        .select('display_name, avatar_url')
        .eq('id', user.id)
        .single();

    revalidatePath('/dancer/messages');

    // Notify other participants
    try {
        const { data: participants } = await supabase
            .from('conversation_participants')
            .select('actor_id')
            .eq('conversation_id', conversationId);

        const recipientActorIds = (participants ?? [])
            .map((p: { actor_id: string }) => p.actor_id)
            .filter((actorId: string) => actorId !== senderActorId);

        if (recipientActorIds.length > 0) {
            const notifications = recipientActorIds.map((actorId: string) => ({
                target_actor_id: actorId,
                type: 'new_message',
                title: `${profile?.display_name ?? 'Someone'} sent you a message`,
                body: content.trim().slice(0, 120),
                data: {
                    conversation_id: conversationId,
                    sender_id: user.id,
                    sender_actor_id: senderActorId,
                },
            }));

            const { error: notificationError } = await (supabase as unknown as AnyRpc)
                .rpc('insert_notifications', { p_notifications: notifications });
            if (notificationError) {
                console.error('[sendMessage] notify error:', notificationError);
            }
        }
    } catch (error) {
        console.error('[sendMessage] notify exception:', error);
    }

    return {
        success: true,
        data: {
            message: {
                id: data.id,
                conversationId: data.conversation_id,
                senderActorId: data.sender_actor_id,
                content: data.content,
                createdAt: data.created_at,
                sender: {
                    id: user.id,
                    type: 'user',
                    displayName: profile?.display_name ?? 'User',
                    avatarUrl: profile?.avatar_url ?? null,
                }
            }
        },
    };
}

/**
 * Get all conversations for current user.
 * 
 * @returns ActionResult with array of conversations
 */
export async function getConversations(): Promise<ActionResult<ConversationDTO[]>> {
    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in to view conversations',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getConversations] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    const { data, error } = await (supabase as unknown as AnyRpc).rpc('get_inbox_conversations', {
        my_actor: actorId,
    });

    if (error) {
        console.error('[getConversations] Error:', error);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to load conversations',
            },
        };
    }

    if (!data || (Array.isArray(data) && data.length === 0)) {
        return { success: true, data: [] };
    }

    const rows = data as unknown as Array<{
        conversation_id: string;
        last_message_at: string;
        other_actor_id: string;
        other_user_id: string;
        other_display_name: string;
        other_avatar_url: string | null;
        other_is_verified: boolean;
        last_message_content: string | null;
        last_message_sender_actor_id: string | null;
        last_message_created_at: string | null;
        unread_count: number;
        messaging_status: MessagingStatus;
    }>;

    const conversations: ConversationDTO[] = rows.map((row) => ({
        id: row.conversation_id,
        lastMessageAt: row.last_message_at,
        otherParticipant: {
            userId: row.other_user_id,
            actorId: row.other_actor_id,
            displayName: row.other_display_name ?? 'User',
            avatarUrl: row.other_avatar_url ?? null,
            isVerified: row.other_is_verified ?? false,
        },
        lastMessage: row.last_message_created_at ? {
            content: row.last_message_content ?? '',
            senderActorId: row.last_message_sender_actor_id,
            createdAt: row.last_message_created_at,
        } : null,
        unreadCount: row.unread_count ?? 0,
        messagingStatus: row.messaging_status ?? { canSend: true, reason: null },
    }));

    return { success: true, data: conversations };
}

/**
 * Get messages for a conversation with pagination.
 * 
 * @param conversationId - UUID of the conversation
 * @param cursor - Optional cursor for pagination (created_at timestamp)
 * @param limit - Maximum number of messages to return (default 50)
 * @returns ActionResult with messages and next cursor
 */
export async function getMessages(conversationId: string, cursor?: string, limit = 50): Promise<ActionResult<{
    messages: MessageDTO[];
    nextCursor: string | null;
}>> {
    // Validate input
    const parsed = getMessagesSchema.safeParse({ conversationId, cursor, limit });
    if (!parsed.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: parsed.error.errors[0]?.message || 'Invalid input',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in to view messages',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getMessages] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    let query = supabase
        .from('messages')
        .select(`
            id,
            conversation_id,
            sender_actor_id,
            content,
            created_at,
            actors:sender_actor_id (
                id,
                type,
                user_id,
                profiles:user_id (
                    display_name,
                    avatar_url
                )
            )
        `)
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(limit + 1);

    if (cursor) {
        query = query.lt('created_at', cursor);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[getMessages] Error:', error);
        
        // Check if it's a permission error (user not participant)
        if (error.code === '42501') {
            return {
                success: false,
                error: {
                    code: MessagingErrorCodes.PERMISSION_DENIED,
                    message: 'You do not have access to this conversation',
                },
            };
        }
        
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to load messages',
            },
        };
    }

    const hasMore = data.length > limit;
    const messages = data.slice(0, limit);

    // Update last_read
    await supabase
        .from('conversation_participants')
        .update({
            last_read_at: new Date().toISOString(),
            last_read_message_id: messages[0]?.id
        })
        .eq('conversation_id', conversationId)
        .eq('actor_id', actorId);

    return {
        success: true,
        data: {
            messages: messages.reverse().map(m => {
                const actor = m.actors as { id: string; type: string; user_id: string; profiles: { display_name: string; avatar_url: string | null } | null } | null;
                return {
                    id: m.id,
                    conversationId: m.conversation_id,
                    senderActorId: m.sender_actor_id,
                    content: m.content,
                    createdAt: m.created_at,
                    sender: actor?.profiles ? {
                        id: actor.user_id,
                        type: actor.type as 'user' | 'org',
                        displayName: actor.profiles.display_name,
                        avatarUrl: actor.profiles.avatar_url,
                    } : null
                };
            }),
            nextCursor: hasMore ? messages[messages.length - 1].created_at : null,
        },
    };
}

/**
 * Get messaging status for a conversation.
 * 
 * @param conversationId - UUID of the conversation
 * @returns ActionResult with messaging status
 */
export async function getMessagingStatus(conversationId: string): Promise<ActionResult<MessagingStatus>> {
    // Validate input
    const validationResult = uuidSchema.safeParse(conversationId);
    if (!validationResult.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: 'Invalid conversation ID',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getMessagingStatus] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    const { data, error } = await (supabase as unknown as AnyRpc).rpc('get_messaging_status', {
        conv_id: conversationId,
        my_actor: actorId
    });

    if (error) {
        console.error('[getMessagingStatus] Error:', error);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to get messaging status',
            },
        };
    }

    return {
        success: true,
        data: data as unknown as MessagingStatus,
    };
}

/**
 * Search users for starting new conversations.
 * Order: connections first, then existing conversations, then global.
 * 
 * @param query - Search query string (min 2 characters)
 * @param limit - Maximum results to return (default 10)
 * @returns ActionResult with array of search results
 */
export async function searchUsersForMessaging(query: string, limit = 10): Promise<ActionResult<UserSearchResult[]>> {
    // Validate input
    const parsed = searchUsersSchema.safeParse({ query, limit });
    if (!parsed.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: parsed.error.errors[0]?.message || 'Invalid search query',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in to search users',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[searchUsersForMessaging] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    // Search profiles with actor_id
    const { data: profiles, error } = await supabase
        .from('profiles')
        .select(`
            id,
            display_name,
            avatar_url,
            is_verified,
            actors!inner(id)
        `)
        .neq('id', user.id)
        .ilike('display_name', `%${query}%`)
        .limit(limit * 2); // Get more to allow for sorting

    if (error) {
        console.error('[searchUsersForMessaging] Error:', error);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Search failed. Please try again.',
            },
        };
    }

    if (!profiles || profiles.length === 0) {
        return { success: true, data: [] };
    }

    // Get connections where user is requester
    const { data: asRequester } = await supabase
        .from('connections')
        .select('requester_id, recipient_id, status')
        .eq('requester_id', user.id)
        .eq('status', 'accepted');

    // Get connections where user is recipient
    const { data: asRecipient } = await supabase
        .from('connections')
        .select('requester_id, recipient_id, status')
        .eq('recipient_id', user.id)
        .eq('status', 'accepted');

    const connections = [...(asRequester ?? []), ...(asRecipient ?? [])];

    const connectedIds = new Set<string>();
    connections?.forEach(c => {
        if (c.requester_id === user.id) connectedIds.add(c.recipient_id);
        else connectedIds.add(c.requester_id);
    });

    // Get existing conversations
    const { data: myConversations } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('actor_id', actorId);

    const convIds = myConversations?.map(c => c.conversation_id) ?? [];

    const existingConvUserIds = new Set<string>();
    if (convIds.length > 0) {
        const { data: otherParticipants } = await supabase
            .from('conversation_participants')
            .select('actor_id, actors!inner(user_id)')
            .in('conversation_id', convIds)
            .neq('actor_id', actorId);

        otherParticipants?.forEach(p => {
            const actor = p.actors as { user_id: string };
            if (actor?.user_id) existingConvUserIds.add(actor.user_id);
        });
    }

    // Sort: connections first, then existing conv, then others
    const results = profiles.map(p => {
        const actor = p.actors as { id: string } | null;
        return {
            userId: p.id,
            actorId: actor?.id ?? p.id,
            displayName: p.display_name,
            avatarUrl: p.avatar_url,
            isVerified: p.is_verified,
            isConnected: connectedIds.has(p.id),
            hasExistingConversation: existingConvUserIds.has(p.id),
        };
    });

    results.sort((a, b) => {
        if (a.isConnected && !b.isConnected) return -1;
        if (!a.isConnected && b.isConnected) return 1;
        if (a.hasExistingConversation && !b.hasExistingConversation) return -1;
        if (!a.hasExistingConversation && b.hasExistingConversation) return 1;
        return 0;
    });

    return { success: true, data: results.slice(0, limit) };
}

/**
 * Mark conversation as read.
 * 
 * @param conversationId - UUID of the conversation
 * @returns ActionResult indicating success or failure
 */
export async function markConversationAsRead(conversationId: string): Promise<ActionResult<void>> {
    // Validate input
    const validationResult = uuidSchema.safeParse(conversationId);
    if (!validationResult.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: 'Invalid conversation ID',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[markConversationAsRead] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    // Get latest message
    const { data: latestMessage } = await supabase
        .from('messages')
        .select('id')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    const { error } = await supabase
        .from('conversation_participants')
        .update({
            last_read_at: new Date().toISOString(),
            last_read_message_id: latestMessage?.id
        })
        .eq('conversation_id', conversationId)
        .eq('actor_id', actorId);

    if (error) {
        console.error('[markConversationAsRead] Error:', error);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to mark conversation as read',
            },
        };
    }

    revalidatePath('/dancer/messages');
    return { success: true };
}

/**
 * Get current user's actor id.
 */
export async function getCurrentUserActorId(): Promise<ActionResult<string>> {
    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in',
            },
        };
    }

    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getCurrentUserActorId] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    return {
        success: true,
        data: actorData as string,
    };
}

/**
 * Get a single conversation by ID.
 * Used for direct navigation to a conversation.
 * 
 * @param conversationId - UUID of the conversation
 * @returns ActionResult with conversation data
 */
export async function getConversationById(conversationId: string): Promise<ActionResult<ConversationDTO>> {
    // Validate input
    const validationResult = uuidSchema.safeParse(conversationId);
    if (!validationResult.success) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.INVALID_INPUT,
                message: 'Invalid conversation ID',
            },
        };
    }

    const { user, supabase, error: authError } = await getCurrentUser();
    if (authError || !user) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.UNAUTHORIZED,
                message: 'You must be logged in',
            },
        };
    }

    // Resolve actor id for current user
    const { data: actorData, error: actorError } = await (supabase as unknown as AnyRpc)
        .rpc('get_or_create_user_actor', { p_user_id: user.id });

    if (actorError || !actorData) {
        console.error('[getConversationById] Actor resolution error:', actorError);
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to resolve your identity',
            },
        };
    }

    const actorId = actorData as string;

    // Verify user is a participant
    const { data: participation, error: participationError } = await supabase
        .from('conversation_participants')
        .select('conversation_id, last_read_at')
        .eq('conversation_id', conversationId)
        .eq('actor_id', actorId)
        .single();

    if (participationError || !participation) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.PERMISSION_DENIED,
                message: 'You do not have access to this conversation',
            },
        };
    }

    // Get conversation details
    const { data: conversation, error: convError } = await supabase
        .from('conversations')
        .select('id, last_message_at')
        .eq('id', conversationId)
        .single();

    if (convError || !conversation) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.CONVERSATION_NOT_FOUND,
                message: 'Conversation not found',
            },
        };
    }

    // Get other participant
    const { data: otherParticipant, error: otherError } = await supabase
        .from('conversation_participants')
        .select(`
            actor_id,
            actors!inner (
                id,
                type,
                user_id,
                profiles:user_id (
                    display_name,
                    avatar_url,
                    is_verified
                )
            )
        `)
        .eq('conversation_id', conversationId)
        .neq('actor_id', actorId)
        .single();

    if (otherError || !otherParticipant) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to load conversation details',
            },
        };
    }

    const actor = otherParticipant.actors as { id: string; type: string; user_id: string; profiles: { display_name: string; avatar_url: string | null; is_verified: boolean } | null };
    if (!actor?.profiles) {
        return {
            success: false,
            error: {
                code: MessagingErrorCodes.DB_ERROR,
                message: 'Failed to load participant profile',
            },
        };
    }

    // Get last message
    const { data: lastMsg } = await supabase
        .from('messages')
        .select('content, sender_actor_id, created_at')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    // Get messaging status
    const { data: status } = await (supabase as unknown as AnyRpc).rpc('get_messaging_status', {
        conv_id: conversationId,
        my_actor: actorId
    });

    // Count unread
    let unreadCount = 0;
    if (participation.last_read_at && lastMsg) {
        const { count } = await supabase
            .from('messages')
            .select('id', { count: 'exact', head: true })
            .eq('conversation_id', conversationId)
            .neq('sender_actor_id', actorId)
            .gt('created_at', participation.last_read_at);
        unreadCount = count ?? 0;
    }

    return {
        success: true,
        data: {
            id: conversationId,
            lastMessageAt: conversation.last_message_at,
            otherParticipant: {
                userId: actor.user_id,
                actorId: actor.id,
                displayName: actor.profiles.display_name,
                avatarUrl: actor.profiles.avatar_url,
                isVerified: actor.profiles.is_verified,
            },
            lastMessage: lastMsg ? {
                content: lastMsg.content,
                senderActorId: lastMsg.sender_actor_id,
                createdAt: lastMsg.created_at,
            } : null,
            unreadCount,
            messagingStatus: (status as unknown as MessagingStatus) ?? { canSend: true, reason: null },
        },
    };
}
