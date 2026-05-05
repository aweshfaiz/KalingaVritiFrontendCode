import { createClient } from '@/lib/supabase/server';
import { getCurrentUserActorId } from '@/lib/actions/messaging';
import { getBadgeCounts } from '@/lib/actions/badge-counts';
import MessagesBadge from './MessagesBadge';

/**
 * Server Component wrapper for MessagesBadge.
 *
 * Fetches the unread message count and actor ID server-side,
 * then passes them to the client component for realtime updates.
 */
export default async function MessagesBadgeServer() {
    try {
        const supabase = await createClient();
        const {
            data: { user },
            error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
            return <MessagesBadge initialCount={0} />;
        }

        const [counts, actorResult] = await Promise.all([
            getBadgeCounts(),
            getCurrentUserActorId().catch(() => ({
                success: false as const,
                error: { code: 'UNKNOWN_ERROR', message: 'Actor lookup failed' },
            })),
        ]);

        const actorId = actorResult.success ? actorResult.data : undefined;

        return (
            <MessagesBadge
                initialCount={counts.unreadMessages}
                actorId={actorId}
            />
        );
    } catch {
        // Silently fail — don't break the header
        return <MessagesBadge initialCount={0} />;
    }
}

