import { getNotificationState } from '@/lib/actions/notifications';
import { createClient } from '@/lib/supabase/server';
import NotificationBell from './NotificationBell';
import { getCurrentUserActorId } from '@/lib/actions/messaging';

/**
 * Server Component wrapper for NotificationBell.
 * Uses getNotificationState to resolve actor once and fetch both
 * notifications + unread count in parallel.
 */
export default async function NotificationBellServer() {
    try {
        const supabase = await createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
            return null;
        }

        const [state, actorResult] = await Promise.all([
            getNotificationState(20),
            getCurrentUserActorId().catch(() => ({ success: false as const, error: { code: 'UNKNOWN_ERROR', message: 'Actor lookup failed' } })),
        ]);

        const actorId = actorResult.success ? actorResult.data : undefined;

        return (
            <NotificationBell
                initialNotifications={state.notifications}
                initialUnreadCount={state.unreadCount}
                userId={user.id}
                actorId={actorId}
            />
        );
    } catch {
        // Silently fail — don't break the header
        return null;
    }
}

