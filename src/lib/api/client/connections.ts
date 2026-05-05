/**
 * Client API: Connections
 * 
 * Client-safe functions for connection-related reads.
 * 
 * ALLOWED OPERATIONS (RLS protected):
 * - Read pending requests (scoped to auth.uid)
 * - Read own connections (scoped to auth.uid)
 * 
 * FORBIDDEN (use Server Actions instead):
 * - sendConnectionRequest (has side effects)
 * - acceptConnection (updates + notifications)
 * - declineConnection (updates + notifications)
 * 
 * IMPORT RULES:
 * - May ONLY import from: 
 *   - ../client/types (shared types)
 *   - @/lib/supabase/client (browser client)
 *   - @/types/* (shared types)
 * - NEVER import from:
 *   - @/lib/actions/*
 *   - @/lib/services/*
 *   - @/lib/supabase/server
 * 
 * @module lib/api/client/connections
 */

import { createClient } from '@/lib/supabase/client';
import { success, failure, type ClientResult } from './types';

// Types
interface ConnectionRequest {
    id: string;
    requester: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
    created_at: string;
}

interface Connection {
    id: string;
    connected_user: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
    connected_at: string;
}

interface BlockedUser {
    id: string;
    blocked_user: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
    blocked_at: string;
}

/**
 * Get pending connection requests for current user.
 * RLS ensures only own requests are returned.
 */
export async function getPendingRequests(): Promise<ClientResult<ConnectionRequest[]>> {
    const supabase = createClient();

    const { data: userData, error: authError } = await supabase.auth.getUser();
    if (authError || !userData.user) {
        return failure('Not authenticated', 'AUTH_REQUIRED');
    }

    const { data, error } = await supabase
        .from('connections')
        .select(`
            id,
            created_at,
            requester:profiles!connections_requester_id_fkey(
                id, display_name, avatar_url, bio
            )
        `)
        .eq('recipient_id', userData.user.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[api/client/connections] getPendingRequests error:', error.message);
        return failure('Failed to load requests');
    }

    // Transform to match expected shape
    const requests: ConnectionRequest[] = (data ?? []).map((row: Record<string, unknown>) => ({
        id: row.id as string,
        created_at: row.created_at as string,
        requester: row.requester as ConnectionRequest['requester'],
    }));

    return success(requests);
}

/**
 * Get accepted connections for current user.
 * RLS ensures only own connections are returned.
 */
export async function getMyConnections(): Promise<ClientResult<Connection[]>> {
    const supabase = createClient();

    const { data: userData, error: authError } = await supabase.auth.getUser();
    if (authError || !userData.user) {
        return failure('Not authenticated', 'AUTH_REQUIRED');
    }

    const userId = userData.user.id;

    // Get connections where user is requester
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

    // Get connections where user is recipient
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

    const error = error1 || error2;
    const data = [...(asRequester ?? []), ...(asRecipient ?? [])];

    if (error) {
        console.error('[api/client/connections] getMyConnections error:', error.message);
        return failure('Failed to load connections');
    }

    // Transform: return the "other" user in each connection
    const connections: Connection[] = (data ?? []).map((row: Record<string, unknown>) => {
        const isRequester = row.requester_id === userId;
        const otherUser = isRequester ? row.recipient : row.requester;
        return {
            id: row.id as string,
            connected_at: row.accepted_at as string,
            connected_user: otherUser as Connection['connected_user'],
        };
    });

    return success(connections);
}

/**
 * Get blocked users for current user.
 * RLS ensures only own blocks are returned.
 */
export async function getBlockedUsers(): Promise<ClientResult<BlockedUser[]>> {
    const supabase = createClient();

    const { data: userData, error: authError } = await supabase.auth.getUser();
    if (authError || !userData.user) {
        return failure('Not authenticated', 'AUTH_REQUIRED');
    }

    const userId = userData.user.id;

    const { data, error } = await supabase
        .from('connections')
        .select(`
            id,
            created_at,
            requester_id,
            recipient_id,
            recipient:profiles!connections_recipient_id_fkey(
                id, display_name, avatar_url, bio
            )
        `)
        .eq('status', 'blocked')
        .eq('requester_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[api/client/connections] getBlockedUsers error:', error.message);
        return failure('Failed to load blocked users');
    }

    const blockedUsers: BlockedUser[] = (data ?? []).map((row: Record<string, unknown>) => {
        return {
            id: row.id as string,
            blocked_at: row.created_at as string,
            blocked_user: row.recipient as BlockedUser['blocked_user'],
        };
    });

    return success(blockedUsers);
}

