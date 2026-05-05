'use server';

import { createClient } from '@/lib/supabase/server';

// =============================================================================
// TYPES
// =============================================================================

export interface NotificationDTO {
    id: string;
    type: string;
    title: string;
    body: string | null;
    data: Record<string, unknown>;
    isRead: boolean;
    createdAt: string;
}

// =============================================================================
// HELPERS
// =============================================================================

async function getCurrentUser() {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
        throw new Error('Unauthorized');
    }
    return { user, supabase };
}

async function getCurrentActorId() {
    const { user, supabase } = await getCurrentUser();
    const { data, error } = await (supabase as unknown as { rpc: (fn: string, params?: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }> })
        .rpc('get_or_create_user_actor', { p_user_id: user.id });
    if (error || !data) {
        throw new Error('Failed to resolve actor');
    }
    console.log("Bell Actor ID:", data);
    return { user, supabase, actorId: data as string };
}

// =============================================================================
// ACTIONS
// =============================================================================

/**
 * Get notifications for the current user.
 * RLS enforces user can only read their own.
 */
export async function getNotifications(limit = 20): Promise<NotificationDTO[]> {
    const { supabase, actorId } = await getCurrentActorId();

    const { data, error } = await supabase
        .from('notifications')
        .select('id, type, title, body, data, is_read, created_at')
        .eq('target_actor_id', actorId)
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('[getNotifications] Error:', error);
        return [];
    }

    return (data ?? []).map(n => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        data: (typeof n.data === 'object' && n.data !== null ? n.data : {}) as Record<string, unknown>,
        isRead: n.is_read,
        createdAt: n.created_at,
    }));
}

/**
 * Get unread notification count for the current user.
 */
export async function getUnreadCount(): Promise<number> {
    const { supabase, actorId } = await getCurrentActorId();

    const { count, error } = await supabase
        .from('notifications')
        .select('id', { count: 'exact', head: true })
        .eq('target_actor_id', actorId)
        .eq('is_read', false);

    if (error) {
        console.error('[getUnreadCount] Error:', error);;
        return 0;
    }

    return count ?? 0;
}

/**
 * Get notifications and unread count in a single actor resolution + parallel queries.
 *
 * Prefer this over calling getNotifications + getUnreadCount separately —
 * it resolves the actor once and fires both DB queries concurrently.
 */
export async function getNotificationState(limit = 20): Promise<{
    notifications: NotificationDTO[];
    unreadCount: number;
}> {
    try {
        const { supabase, actorId } = await getCurrentActorId();

        const [notifResult, countResult] = await Promise.all([
            supabase
                .from('notifications')
                .select('id, type, title, body, data, is_read, created_at')
                .eq('target_actor_id', actorId)
                .order('created_at', { ascending: false })
                .limit(limit),
            supabase
                .from('notifications')
                .select('id', { count: 'exact', head: true })
                .eq('target_actor_id', actorId)
                .eq('is_read', false),
        ]);

        if (notifResult.error) {
            console.error('[getNotificationState] notifications query error:', notifResult.error);
        }
        if (countResult.error) {
            console.error('[getNotificationState] count query error:', countResult.error);
        }

        const notifications = (notifResult.data ?? []).map(n => ({
            id: n.id,
            type: n.type,
            title: n.title,
            body: n.body,
            data: (typeof n.data === 'object' && n.data !== null ? n.data : {}) as Record<string, unknown>,
            isRead: n.is_read,
            createdAt: n.created_at,
        }));


        return {
            notifications,
            unreadCount: countResult.count ?? 0,
        };
    } catch (err) {
        console.error('[getNotificationState] CAUGHT ERROR:', err);
        return { notifications: [], unreadCount: 0 };
    }
}

/**
 * Mark specific notifications as read.
 */
const MAX_BATCH_SIZE = 100;

export async function markNotificationsAsRead(notificationIds: string[]): Promise<void> {
    if (notificationIds.length === 0) return;

    if (notificationIds.length > MAX_BATCH_SIZE) {
        throw new Error(`Cannot mark more than ${MAX_BATCH_SIZE} notifications at once`);
    }

    const { supabase, actorId } = await getCurrentActorId();

    const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('target_actor_id', actorId)
        .in('id', notificationIds);

    if (error) {
        console.error('[markNotificationsAsRead] Error:', error);
        throw new Error('Failed to mark notifications as read');
    }
}

/**
 * Mark all notifications as read for current user.
 */
export async function markAllNotificationsAsRead(): Promise<void> {
    const { supabase, actorId } = await getCurrentActorId();

    const { error } = await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('target_actor_id', actorId)
        .eq('is_read', false);

    if (error) {
        console.error('[markAllNotificationsAsRead] Error:', error);
        throw new Error('Failed to mark all notifications as read');
    }
}
