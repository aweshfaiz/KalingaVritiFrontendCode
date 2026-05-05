import 'server-only';

import { cache } from 'react';
import { getCurrentUserProfile } from '@/lib/data/profile';
import { getBadgeCounts } from '@/lib/actions/badge-counts';
import { getNotificationState } from '@/lib/actions/notifications';
import { getCurrentUserActorId } from '@/lib/actions/messaging';

export interface ViewerData {
    profile: Awaited<ReturnType<typeof getCurrentUserProfile>>;
    badgeCounts: Awaited<ReturnType<typeof getBadgeCounts>>;
    notificationState: Awaited<ReturnType<typeof getNotificationState>>;
    actorId?: string;
}

export const getViewerData = cache(async (): Promise<ViewerData> => {
    const profile = await getCurrentUserProfile();

    if (!profile) {
        return {
            profile: null,
            badgeCounts: { unreadMessages: 0, pendingConnections: 0 },
            notificationState: { notifications: [], unreadCount: 0 },
        };
    }

    const [badgeCounts, notificationState, actorResult] = await Promise.all([
        getBadgeCounts(),
        getNotificationState(20),
        getCurrentUserActorId().catch(() => ({
            success: false as const,
            error: { code: 'UNKNOWN_ERROR', message: 'Actor lookup failed' },
        })),
    ]);

    const actorId = actorResult.success ? actorResult.data : undefined;

    return {
        profile,
        badgeCounts,
        notificationState,
        actorId,
    };
});
