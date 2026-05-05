/**
 * Conversations Service
 * 
 * Server-side messaging data access via actors.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/conversations
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Conversation = Database['public']['Tables']['conversations']['Row'];
type Message = Database['public']['Tables']['messages']['Row'];
type Actor = Database['public']['Tables']['actors']['Row'];

// ============================================================================
// CONVERSATIONS
// ============================================================================

/**
 * Get current user's actor ID
 */
async function getCurrentActorId(): Promise<string | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data } = await supabase
        .from('actors')
        .select('id')
        .eq('user_id', user.id)
        .single();

    return data?.id ?? null;
}

/**
 * Get all conversations for current user/org
 */
export async function getConversations(): Promise<Conversation[]> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) return [];

    // Get conversations where user is participant
    const { data: participations } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('actor_id', actorId);

    if (!participations?.length) return [];

    const conversationIds = participations.map((p) => p.conversation_id);

    const { data, error } = await supabase
        .from('conversations')
        .select(`
      *,
      participants:conversation_participants(
        actor_id,
        last_read_message_id,
        actor:actors(
          id,
          type,
          user:profiles(id, display_name, avatar_url),
          org:organizations(id, name, logo_url)
        )
      )
    `)
        .in('id', conversationIds)
        .order('last_message_at', { ascending: false });

    if (error) {
        console.error('[conversations.getConversations]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get conversation by ID
 */
export async function getConversation(conversationId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('conversations')
        .select(`
      *,
      participants:conversation_participants(
        actor_id,
        last_read_message_id,
        last_read_at,
        actor:actors(
          id,
          type,
          user:profiles(id, display_name, avatar_url),
          org:organizations(id, name, logo_url)
        )
      )
    `)
        .eq('id', conversationId)
        .single();

    if (error) {
        console.error('[conversations.getConversation]', error.message);
        return null;
    }

    return data;
}

/**
 * Get or create conversation between two actors
 */
export async function getOrCreateConversation(
    otherActorId: string
): Promise<Conversation | null> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) return null;

    // Check if conversation already exists
    const { data: myParticipations } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('actor_id', actorId);

    if (myParticipations?.length) {
        const myConvIds = myParticipations.map((p) => p.conversation_id);

        const { data: theirParticipation } = await supabase
            .from('conversation_participants')
            .select('conversation_id')
            .eq('actor_id', otherActorId)
            .in('conversation_id', myConvIds)
            .single();

        if (theirParticipation) {
            // Conversation exists
            return getConversation(theirParticipation.conversation_id);
        }
    }

    // Create new conversation
    const { data: conversation, error: convError } = await supabase
        .from('conversations')
        .insert({})
        .select()
        .single();

    if (convError || !conversation) {
        console.error('[conversations.getOrCreateConversation]', convError?.message);
        return null;
    }

    // Add both participants
    const { error: partError } = await supabase
        .from('conversation_participants')
        .insert([
            { conversation_id: conversation.id, actor_id: actorId },
            { conversation_id: conversation.id, actor_id: otherActorId },
        ]);

    if (partError) {
        console.error('[conversations.getOrCreateConversation]', partError.message);
        return null;
    }

    return conversation;
}

// ============================================================================
// MESSAGES
// ============================================================================

/**
 * Get messages in a conversation
 */
export async function getMessages(
    conversationId: string,
    limit = 50,
    before?: string
): Promise<Message[]> {
    const supabase = await createClient();

    let query = supabase
        .from('messages')
        .select(`
      *,
      sender:actors!messages_sender_actor_id_fkey(
        id,
        type,
        user:profiles(id, display_name, avatar_url),
        org:organizations(id, name, logo_url)
      )
    `)
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (before) {
        query = query.lt('created_at', before);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[conversations.getMessages]', error.message);
        return [];
    }

    // Return in chronological order
    return (data ?? []).reverse();
}

/**
 * Send message
 */
export async function sendMessage(
    conversationId: string,
    content: string
): Promise<Message | null> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) {
        console.error('[conversations.sendMessage] No actor found');
        return null;
    }

    const { data, error } = await supabase
        .from('messages')
        .insert({
            conversation_id: conversationId,
            sender_actor_id: actorId,
            content,
        })
        .select()
        .single();

    if (error) {
        console.error('[conversations.sendMessage]', error.message);
        return null;
    }

    return data;
}

/**
 * Mark messages as read
 */
export async function markAsRead(conversationId: string): Promise<boolean> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) return false;

    // Get latest message
    const { data: latestMessage } = await supabase
        .from('messages')
        .select('id')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    if (!latestMessage) return true; // No messages to mark

    const { error } = await supabase
        .from('conversation_participants')
        .update({
            last_read_message_id: latestMessage.id,
            last_read_at: new Date().toISOString(),
        })
        .eq('conversation_id', conversationId)
        .eq('actor_id', actorId);

    if (error) {
        console.error('[conversations.markAsRead]', error.message);
        return false;
    }

    return true;
}

/**
 * Get unread count for current user
 */
export async function getUnreadCount(): Promise<number> {
    const supabase = await createClient();
    const actorId = await getCurrentActorId();

    if (!actorId) return 0;

    // Get all participations with last_read_message_id
    const { data: participations } = await supabase
        .from('conversation_participants')
        .select('conversation_id, last_read_message_id')
        .eq('actor_id', actorId);

    if (!participations?.length) return 0;

    let totalUnread = 0;

    for (const p of participations) {
        let query = supabase
            .from('messages')
            .select('id', { count: 'exact', head: true })
            .eq('conversation_id', p.conversation_id)
            .neq('sender_actor_id', actorId); // Not sent by me

        if (p.last_read_message_id) {
            // Count messages after last read
            const { data: lastReadMsg } = await supabase
                .from('messages')
                .select('created_at')
                .eq('id', p.last_read_message_id)
                .single();

            if (lastReadMsg) {
                query = query.gt('created_at', lastReadMsg.created_at);
            }
        }

        const { count } = await query;
        totalUnread += count ?? 0;
    }

    return totalUnread;
}
