/**
 * Connection Actions
 * 
 * Server Actions for connection management.
 * 
 * RULES APPLIED:
 * - Uses requireUser() for auth
 * - Returns DTOs, not raw DB rows
 * - Never throws outside boundary
 * - Relies on RLS for access control
 * 
 * @module lib/actions/connections
 */

'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { actionClient, requireUser, ActionError, type ActionResult } from './client';
import { followUser, unfollowUser } from '@/lib/services/followers';

// ============================================================================
// TYPES
// ============================================================================

// Connection state for UI
export type ConnectionState =
    | { status: 'self' }
    | { status: null }
    | { status: 'pending'; direction: 'sent' | 'received'; connectionId: string }
    | { status: 'accepted'; connectionId: string }
    | { status: 'declined' }
    | { status: 'blocked' };

// ============================================================================
// DTOs (Data Transfer Objects)
// ============================================================================

export interface ConnectionDTO {
    id: string;
    status: 'pending' | 'accepted' | 'declined' | 'blocked';
    requesterId: string;
    recipientId: string;
    createdAt: string;
    acceptedAt: string | null;
}

function toConnectionDTO(row: {
    id: string;
    status: string;
    requester_id: string;
    recipient_id: string;
    created_at: string;
    accepted_at: string | null;
}): ConnectionDTO {
    return {
        id: row.id,
        status: row.status as ConnectionDTO['status'],
        requesterId: row.requester_id,
        recipientId: row.recipient_id,
        createdAt: row.created_at,
        acceptedAt: row.accepted_at,
    };
}

// ============================================================================
// SCHEMAS
// ============================================================================

const recipientIdSchema = z.object({
    recipientId: z.string().uuid('Invalid recipient ID'),
});

const connectionIdSchema = z.object({
    connectionId: z.string().uuid('Invalid connection ID'),
});

// ============================================================================
// ACTIONS
// ============================================================================

/**
 * Send a connection request to another user.
 * 
 * Business rules enforced here:
 * - Cannot connect to self
 * - If declined row exists, UPDATE to pending (resurrect)
 * - Cannot duplicate pending/accepted connections
 * 
 * Access control enforced by RLS:
 * - Only authenticated users can insert
 * - requester_id must match auth.uid()
 */
export const sendConnectionRequest = actionClient
    .schema(recipientIdSchema)
    .action(async ({ parsedInput }): Promise<{ connection: ConnectionDTO; state: ConnectionState }> => {
        const { user, supabase } = await requireUser();
        const { data: requesterProfile } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', user.id)
            .single();
        const requesterName = requesterProfile?.display_name ?? 'Someone';

        // Business rule: cannot connect to self
        if (user.id === parsedInput.recipientId) {
            throw new ActionError('CANNOT_CONNECT_SELF', 'Cannot send connection request to yourself');
        }

        // Check for existing connection in either direction
        // Use two separate queries to avoid SQL injection via template literals
        const { data: existingAsRequester } = await supabase
            .from('connections')
            .select('id, status, requester_id')
            .eq('requester_id', user.id)
            .eq('recipient_id', parsedInput.recipientId)
            .maybeSingle();

        const { data: existingAsRecipient } = await supabase
            .from('connections')
            .select('id, status, requester_id')
            .eq('requester_id', parsedInput.recipientId)
            .eq('recipient_id', user.id)
            .maybeSingle();

        const existing = existingAsRequester || existingAsRecipient;

        if (existing) {
            if (existing.status === 'accepted') {
                throw new ActionError('ALREADY_CONNECTED', 'Already connected');
            }
            if (existing.status === 'pending') {
                throw new ActionError('REQUEST_PENDING', 'Request already pending');
            }
            if (existing.status === 'blocked') {
                throw new ActionError('BLOCKED', 'Cannot send request');
            }

            // Status is 'declined' - resurrect by updating to pending
            // Delete old row and create new with current user as requester
            await supabase.from('connections').delete().eq('id', existing.id);
        }

        // Insert new row with current user as requester
        const { data, error } = await supabase
            .from('connections')
            .insert({
                requester_id: user.id,
                recipient_id: parsedInput.recipientId,
                status: 'pending',
            })
            .select()
            .single();

        if (error) {
            if (error.code === '23505') {
                throw new ActionError('DUPLICATE_REQUEST', 'Request already exists');
            }
            throw new ActionError('INTERNAL_ERROR', 'Failed to create connection');
        }

        revalidatePath('/dancer/my-network');
        revalidatePath('/u');
        try {
            await followUser(parsedInput.recipientId);
        } catch (error) {
            console.error('[connections.sendConnectionRequest] follow failed', error);
        }

        const { data: recipientActorId } = await (supabase as any)
            .rpc('get_or_create_user_actor', { p_user_id: parsedInput.recipientId });
        if (recipientActorId) {
            const notifications = [
                {
                    target_actor_id: recipientActorId as string,
                    type: 'connection_request',
                    title: `${requesterName} sent you a connection request`,
                    body: null,
                    data: {
                        connection_id: data.id,
                        requester_id: user.id,
                        recipient_id: parsedInput.recipientId,
                    },
                },
            ];
            const { error: notificationError } = await (supabase as any)
                .rpc('insert_notifications', { p_notifications: notifications });
            if (notificationError) {
                console.error('[connections.sendConnectionRequest] notify error:', notificationError);
            }
        }
        return {
            connection: toConnectionDTO(data),
            state: { status: 'pending', direction: 'sent', connectionId: data.id }
        };
    });

/**
 * Accept a connection request.
 * 
 * Business rules:
 * - Only pending connections can be accepted
 * - Only recipient can accept
 * 
 * RLS enforces:
 * - recipient_id = auth.uid() for update
 */
export const acceptConnection = actionClient
    .schema(connectionIdSchema)
    .action(async ({ parsedInput }): Promise<{ connection: ConnectionDTO }> => {
        const { user, supabase } = await requireUser();
        const { data: recipientProfile } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('id', user.id)
            .single();
        const recipientName = recipientProfile?.display_name ?? 'Someone';

        const { data, error } = await supabase
            .from('connections')
            .update({
                status: 'accepted',
                accepted_at: new Date().toISOString(),
            })
            .eq('id', parsedInput.connectionId)
            .eq('recipient_id', user.id)
            .eq('status', 'pending')
            .select()
            .single();

        if (error || !data) {
            throw new ActionError('NOT_FOUND', 'Connection not found or already processed');
        }

        revalidatePath('/dancer/my-network');
        try {
            await followUser(data.requester_id);
        } catch (error) {
            console.error('[connections.acceptConnection] follow failed', error);
        }

        const { data: requesterActorId } = await (supabase as any)
            .rpc('get_or_create_user_actor', { p_user_id: data.requester_id });
        if (requesterActorId) {
            const notifications = [
                {
                    target_actor_id: requesterActorId as string,
                    type: 'connection_accepted',
                    title: `${recipientName} accepted your connection request`,
                    body: null,
                    data: {
                        connection_id: data.id,
                        requester_id: data.requester_id,
                        recipient_id: data.recipient_id,
                    },
                },
            ];
            const { error: notificationError } = await (supabase as any)
                .rpc('insert_notifications', { p_notifications: notifications });
            if (notificationError) {
                console.error('[connections.acceptConnection] notify error:', notificationError);
            }
        }
        return { connection: toConnectionDTO(data) };
    });

/**
 * Decline a connection request.
 */
export const declineConnection = actionClient
    .schema(connectionIdSchema)
    .action(async ({ parsedInput }): Promise<{ success: true }> => {
        const { user, supabase } = await requireUser();

        const { data, error } = await supabase
            .from('connections')
            .update({ status: 'declined' })
            .eq('id', parsedInput.connectionId)
            .eq('recipient_id', user.id)
            .eq('status', 'pending')
            .select()
            .single();

        if (error || !data) {
            throw new ActionError('NOT_FOUND', 'Connection not found or already processed');
        }

        revalidatePath('/dancer/my-network');
        return { success: true };
    });

/**
 * Remove a connection (unfriend).
 */
export const removeConnection = actionClient
    .schema(connectionIdSchema)
    .action(async ({ parsedInput }): Promise<{ success: true }> => {
        const { user, supabase } = await requireUser();

        // Verify user is part of the connection before deleting
        const { data: connection } = await supabase
            .from('connections')
            .select('requester_id, recipient_id')
            .eq('id', parsedInput.connectionId)
            .single();

        if (!connection || (connection.requester_id !== user.id && connection.recipient_id !== user.id)) {
            throw new ActionError('FORBIDDEN', 'Not authorized to remove this connection');
        }

        const { error } = await supabase
            .from('connections')
            .delete()
            .eq('id', parsedInput.connectionId);

        if (error) {
            throw new ActionError('INTERNAL_ERROR', 'Failed to remove connection');
        }

        revalidatePath('/dancer/my-network');
        const otherUserId = connection.requester_id === user.id ? connection.recipient_id : connection.requester_id;
        try {
            await unfollowUser(otherUserId);
        } catch (error) {
            console.error('[connections.removeConnection] unfollow failed', error);
        }
        return { success: true };
    });

/**
 * Withdraw a pending connection request (requester only).
 */
export const withdrawRequest = actionClient
    .schema(recipientIdSchema)
    .action(async ({ parsedInput }): Promise<{ success: true }> => {
        const { user, supabase } = await requireUser();

        const { error } = await supabase
            .from('connections')
            .delete()
            .eq('requester_id', user.id)
            .eq('recipient_id', parsedInput.recipientId)
            .eq('status', 'pending');

        if (error) {
            throw new ActionError('INTERNAL_ERROR', 'Failed to withdraw request');
        }

        revalidatePath('/dancer/my-network');
        revalidatePath('/common-feed');
        return { success: true };
    });

/**
 * Block a user.
 */
export const blockUser = actionClient
    .schema(recipientIdSchema)
    .action(async ({ parsedInput }): Promise<{ success: true }> => {
        const { user, supabase } = await requireUser();

        const { data: asRequester } = await supabase
            .from('connections')
            .select('id')
            .eq('requester_id', user.id)
            .eq('recipient_id', parsedInput.recipientId)
            .maybeSingle();

        const { data: asRecipient } = await supabase
            .from('connections')
            .select('id')
            .eq('requester_id', parsedInput.recipientId)
            .eq('recipient_id', user.id)
            .maybeSingle();

        const existing = asRequester || asRecipient;

        if (existing) {
            const { error } = await supabase
                .from('connections')
                .update({ status: 'blocked' })
                .eq('id', existing.id);

            if (error) {
                throw new ActionError('INTERNAL_ERROR', 'Failed to block user');
            }
        } else {
            const { error } = await supabase
                .from('connections')
                .insert({
                    requester_id: user.id,
                    recipient_id: parsedInput.recipientId,
                    status: 'blocked',
                });

            if (error) {
                throw new ActionError('INTERNAL_ERROR', 'Failed to block user');
            }
        }

        revalidatePath('/dancer/my-network');
        revalidatePath('/u');
        return { success: true };
    });

/**
 * Unblock a user.
 */
export const unblockUser = actionClient
    .schema(recipientIdSchema)
    .action(async ({ parsedInput }): Promise<{ success: true }> => {
        const { user, supabase } = await requireUser();

        const { data: asRequester } = await supabase
            .from('connections')
            .select('id, status')
            .eq('requester_id', user.id)
            .eq('recipient_id', parsedInput.recipientId)
            .maybeSingle();

        const { data: asRecipient } = await supabase
            .from('connections')
            .select('id, status')
            .eq('requester_id', parsedInput.recipientId)
            .eq('recipient_id', user.id)
            .maybeSingle();

        const existing = asRequester || asRecipient;

        if (existing && existing.status === 'blocked') {
            const { error } = await supabase
                .from('connections')
                .delete()
                .eq('id', existing.id);

            if (error) {
                throw new ActionError('INTERNAL_ERROR', 'Failed to unblock user');
            }
        }

        revalidatePath('/dancer/my-network');
        revalidatePath('/u');
        return { success: true };
    });

/**
 * Get connection status between current user and target user
 * Handles bidirectional lookup (A->B or B->A) and self-check
 */
export async function getConnectionStatus(targetUserId: string): Promise<ConnectionState> {
    const { createClient } = await import('@/lib/supabase/server');
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { status: null };
    }

    // Self-check
    if (user.id === targetUserId) {
        return { status: 'self' };
    }

    // Query both directions using safe parameterized queries
    const { data: asRequester } = await supabase
        .from('connections')
        .select('id, requester_id, recipient_id, status')
        .eq('requester_id', user.id)
        .eq('recipient_id', targetUserId)
        .maybeSingle();

    const { data: asRecipient } = await supabase
        .from('connections')
        .select('id, requester_id, recipient_id, status')
        .eq('requester_id', targetUserId)
        .eq('recipient_id', user.id)
        .maybeSingle();

    const data = asRequester || asRecipient;

    if (!data) {
        return { status: null };
    }

    const status = data.status as 'pending' | 'accepted' | 'declined' | 'blocked';

    if (status === 'pending') {
        // Determine direction: did I send or did they send?
        const direction = data.requester_id === user.id ? 'sent' : 'received';
        return { status: 'pending', direction, connectionId: data.id };
    }

    if (status === 'accepted') {
        return { status: 'accepted', connectionId: data.id };
    }

    if (status === 'blocked') {
        return { status: 'blocked' };
    }

    // Declined
    return { status: 'declined' };
}

interface Connection {
    id: string;
    connected_at: string;
    connected_user: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
}

export async function getMyConnections(): Promise<{ data: Connection[] | null; error: string | null }> {
    const { createClient } = await import('@/lib/supabase/server');
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: null, error: 'Not authenticated' };

    const userId = user.id;

    // Use two separate queries to avoid SQL injection via template literals
    const { data: asRequester, error: error1 } = await supabase
        .from('connections')
        .select(`
            id,
            accepted_at,
            requester_id,
            recipient_id,
            recipient:profiles!connections_recipient_id_fkey(
                id, display_name, avatar_url, bio
            )
        `)
        .eq('status', 'accepted')
        .eq('requester_id', userId)
        .order('accepted_at', { ascending: false });

    const { data: asRecipient, error: error2 } = await supabase
        .from('connections')
        .select(`
            id,
            accepted_at,
            requester_id,
            recipient_id,
            requester:profiles!connections_requester_id_fkey(
                id, display_name, avatar_url, bio
            )
        `)
        .eq('status', 'accepted')
        .eq('recipient_id', userId)
        .order('accepted_at', { ascending: false });

    if (error1 || error2) {
        console.error('[api/client/connections] getMyConnections error:', error1?.message || error2?.message);
        return { data: null, error: 'Failed to load connections' };
    }

    const connections: Connection[] = [
        ...(asRequester ?? []).filter((row) => row.accepted_at && row.recipient).map((row) => ({
            id: row.id,
            connected_at: row.accepted_at!,
            connected_user: row.recipient as unknown as Connection['connected_user'],
        })),
        ...(asRecipient ?? []).filter((row) => row.accepted_at && row.requester).map((row) => ({
            id: row.id,
            connected_at: row.accepted_at!,
            connected_user: row.requester as unknown as Connection['connected_user'],
        })),
    ].sort((a, b) => new Date(b.connected_at).getTime() - new Date(a.connected_at).getTime());
    return { data: connections, error: null };
}
