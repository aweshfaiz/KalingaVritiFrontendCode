/**
 * Connections Service
 * 
 * Server-side user-to-user connections data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/connections
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Connection = Database['public']['Tables']['connections']['Row'];
type ConnectionStatus = Database['public']['Enums']['connection_status'];

/**
 * Get all connections for current user
 * Uses safe parameterized queries to prevent SQL injection
 */
export async function getConnections(status?: ConnectionStatus): Promise<Connection[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    // Query connections where user is requester
    const { data: asRequester, error: error1 } = await supabase
        .from('connections')
        .select(`
            *,
            requester:profiles!connections_requester_id_fkey(id, display_name, avatar_url),
            recipient:profiles!connections_recipient_id_fkey(id, display_name, avatar_url)
        `)
        .eq('requester_id', user.id)
        .eq('status', status ?? 'accepted');

    // Query connections where user is recipient
    const { data: asRecipient, error: error2 } = await supabase
        .from('connections')
        .select(`
            *,
            requester:profiles!connections_requester_id_fkey(id, display_name, avatar_url),
            recipient:profiles!connections_recipient_id_fkey(id, display_name, avatar_url)
        `)
        .eq('recipient_id', user.id)
        .eq('status', status ?? 'accepted');

    if (error1 || error2) {
        console.error('[connections.getConnections]', error1?.message || error2?.message);
        return [];
    }

    // Combine and deduplicate
    const allConnections = [...(asRequester ?? []), ...(asRecipient ?? [])];
    const seen = new Set<string>();
    return allConnections.filter(c => {
        if (seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
    });
}

/**
 * Get accepted connections (network)
 */
export async function getNetwork(): Promise<Connection[]> {
    return getConnections('accepted');
}

/**
 * Get accepted connection count for a user
 * Uses COUNT query for O(1) performance
 */
export async function getConnectionCount(userId: string): Promise<number> {
    const supabase = await createClient();

    // Count connections where user is requester
    const { count: asRequester, error: error1 } = await supabase
        .from('connections')
        .select('id', { count: 'exact', head: true })
        .eq('requester_id', userId)
        .eq('status', 'accepted');

    // Count connections where user is recipient
    const { count: asRecipient, error: error2 } = await supabase
        .from('connections')
        .select('id', { count: 'exact', head: true })
        .eq('recipient_id', userId)
        .eq('status', 'accepted');

    if (error1 || error2) {
        console.error('[connections.getConnectionCount]', error1?.message || error2?.message);
        return 0;
    }

    return (asRequester ?? 0) + (asRecipient ?? 0);
}

/**
 * Get pending connection requests received
 */
export async function getPendingRequests(): Promise<Connection[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('connections')
        .select(`
      *,
      requester:profiles!connections_requester_id_fkey(id, display_name, avatar_url, bio)
    `)
        .eq('recipient_id', user.id)
        .eq('status', 'pending');

    if (error) {
        console.error('[connections.getPendingRequests]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Send connection request
 */
export async function sendConnectionRequest(recipientId: string): Promise<Connection | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[connections.sendConnectionRequest] No authenticated user');
        return null;
    }

    if (user.id === recipientId) {
        console.error('[connections.sendConnectionRequest] Cannot connect to self');
        return null;
    }

    const { data, error } = await supabase
        .from('connections')
        .insert({
            requester_id: user.id,
            recipient_id: recipientId,
            status: 'pending',
        })
        .select()
        .single();

    if (error) {
        console.error('[connections.sendConnectionRequest]', error.message);
        return null;
    }

    return data;
}

/**
 * Accept connection request
 */
export async function acceptConnection(connectionId: string): Promise<Connection | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
        .from('connections')
        .update({
            status: 'accepted',
            accepted_at: new Date().toISOString(),
        })
        .eq('id', connectionId)
        .eq('recipient_id', user.id) // Only recipient can accept
        .select()
        .single();

    if (error) {
        console.error('[connections.acceptConnection]', error.message);
        return null;
    }

    return data;
}

/**
 * Decline connection request
 */
export async function declineConnection(connectionId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('connections')
        .update({ status: 'declined' })
        .eq('id', connectionId)
        .eq('recipient_id', user.id);

    if (error) {
        console.error('[connections.declineConnection]', error.message);
        return false;
    }

    return true;
}

/**
 * Remove connection (unfriend)
 */
export async function removeConnection(connectionId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    // Verify user is part of the connection before deleting
    const { data: connection } = await supabase
        .from('connections')
        .select('requester_id, recipient_id')
        .eq('id', connectionId)
        .single();

    if (!connection || (connection.requester_id !== user.id && connection.recipient_id !== user.id)) {
        return false;
    }

    const { error } = await supabase
        .from('connections')
        .delete()
        .eq('id', connectionId);

    if (error) {
        console.error('[connections.removeConnection]', error.message);
        return false;
    }

    return true;
}

/**
 * Check connection status with another user
 */
export async function getConnectionStatus(
    otherUserId: string
): Promise<{ status: ConnectionStatus | null; isRequester: boolean }> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { status: null, isRequester: false };

    // Query both directions using safe parameterized queries
    const { data: asRequester } = await supabase
        .from('connections')
        .select('status, requester_id')
        .eq('requester_id', user.id)
        .eq('recipient_id', otherUserId)
        .maybeSingle();

    const { data: asRecipient } = await supabase
        .from('connections')
        .select('status, requester_id')
        .eq('requester_id', otherUserId)
        .eq('recipient_id', user.id)
        .maybeSingle();

    const data = asRequester || asRecipient;

    if (!data) {
        return { status: null, isRequester: false };
    }

    return {
        status: data.status,
        isRequester: data.requester_id === user.id,
    };
}

/**
 * Block user
 */
export async function blockUser(userId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    // First check if connection exists using safe parameterized queries
    const { data: asRequester } = await supabase
        .from('connections')
        .select('id')
        .eq('requester_id', user.id)
        .eq('recipient_id', userId)
        .maybeSingle();

    const { data: asRecipient } = await supabase
        .from('connections')
        .select('id')
        .eq('requester_id', userId)
        .eq('recipient_id', user.id)
        .maybeSingle();

    const existing = asRequester || asRecipient;

    if (existing) {
        // Update existing connection
        const { error } = await supabase
            .from('connections')
            .update({ status: 'blocked' })
            .eq('id', existing.id);

        return !error;
    } else {
        // Create new blocked connection
        const { error } = await supabase
            .from('connections')
            .insert({
                requester_id: user.id,
                recipient_id: userId,
                status: 'blocked',
            });

        return !error;
    }
}
