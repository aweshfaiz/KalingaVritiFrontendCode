/**
 * Badge Counts Server Actions
 *
 * Efficient server actions for fetching unread message count
 * and pending connection request count for the current user.
 *
 * Designed to be called once at layout level and passed down
 * to avoid duplicate queries.
 *
 * @module lib/actions/badge-counts
 */

'use server';

import { createClient } from '@/lib/supabase/server';

// Helper for calling RPC functions not yet in generated types
type AnyRpc = {
    rpc: (fn: string, params?: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }>;
};

export interface BadgeCounts {
    unreadMessages: number;
    pendingConnections: number;
}

/**
 * Get the total unread message count across all conversations.
 *
 * Uses the get_inbox_conversations RPC (which already computes
 * per-conversation unread counts) and sums them up.
 */
async function getUnreadMessageCount(
    supabase: Awaited<ReturnType<typeof createClient>>,
    actorId: string,
): Promise<number> {
    const { data, error } = await (supabase as unknown as AnyRpc).rpc(
        'get_inbox_conversations',
        { my_actor: actorId },
    );

    if (error || !data) return 0;

    const rows = data as unknown as Array<{ unread_count: number }>;
    return rows.reduce((sum, row) => sum + (row.unread_count ?? 0), 0);
}

/**
 * Get the count of pending connection requests received by the current user.
 *
 * Uses a COUNT query for O(1) performance — no row data is fetched.
 */
async function getPendingConnectionCount(
    supabase: Awaited<ReturnType<typeof createClient>>,
    userId: string,
): Promise<number> {
    const { count, error } = await supabase
        .from('connections')
        .select('id', { count: 'exact', head: true })
        .eq('recipient_id', userId)
        .eq('status', 'pending');

    if (error) {
        console.error('[getPendingConnectionCount] Error:', error);
        return 0;
    }

    return count ?? 0;
}

/**
 * Get all badge counts in a single call.
 *
 * Resolves the actor once, then fires both queries concurrently.
 * Should be called once at the layout level and passed to child components.
 */
export async function getBadgeCounts(): Promise<BadgeCounts> {
    try {
        const supabase = await createClient();
        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
            return { unreadMessages: 0, pendingConnections: 0 };
        }

        // Resolve actor id
        const { data: actorData, error: actorError } = await (
            supabase as unknown as AnyRpc
        ).rpc('get_or_create_user_actor', { p_user_id: user.id });

        if (actorError || !actorData) {
            // Fall back to connection count only (doesn't need actor)
            const pendingConnections = await getPendingConnectionCount(supabase, user.id);
            return { unreadMessages: 0, pendingConnections };
        }

        const actorId = actorData as string;

        // Fire both queries in parallel
        const [unreadMessages, pendingConnections] = await Promise.all([
            getUnreadMessageCount(supabase, actorId),
            getPendingConnectionCount(supabase, user.id),
        ]);

        return { unreadMessages, pendingConnections };
    } catch (err) {
        console.error('[getBadgeCounts] Error:', err);
        return { unreadMessages: 0, pendingConnections: 0 };
    }
}
