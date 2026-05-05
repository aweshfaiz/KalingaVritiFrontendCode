/**
 * Notification Routing Helper
 * 
 * Single source of truth for notification redirect URLs and icons.
 * Both NotificationBell and notifications page import from here.
 * 
 * @module lib/notifications/routing
 */

import { Heart, MessageCircle, Reply, UserPlus, UserCheck, Mail, Calendar, Briefcase, FileText, Bell, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// =============================================================================
// NOTIFICATION DATA CONTRACTS
// =============================================================================

export type NotificationType =
    | 'post_like'
    | 'post_comment'
    | 'comment_like'
    | 'comment_mention'
    | 'comment_reply'
    | 'new_follower'
    | 'connection_request'
    | 'connection_accepted'
    | 'new_message'
    | 'opportunity_match'
    | 'application_received'
    | 'application_status_changed'
    | 'event_reminder'
    | 'org_invite';

export interface NotificationData {
    post_id?: string;
    comment_id?: string;
    liker_id?: string;
    commenter_id?: string;
    sender_id?: string;
    actor_id?: string;
    follower_id?: string;
    conversation_id?: string;
    opportunity_id?: string;
    application_id?: string;
    event_id?: string;
    org_id?: string;
}

// =============================================================================
// REDIRECT URL GENERATOR
// =============================================================================

/**
 * Get the redirect URL for a notification based on type and payload.
 * Uses existing routes - no new pages required.
 */
export function getNotificationRedirectUrl(
    type: string,
    data: NotificationData
): string {
    switch (type) {
        case 'post_like':
            if (data.post_id) {
                return `/common-feed?post=${encodeURIComponent(data.post_id)}`;
            }
            return '/common-feed';

        case 'post_comment':
        case 'comment_like':
        case 'comment_mention':
        case 'comment_reply':
            if (data.post_id && data.comment_id) {
                return `/common-feed?post=${encodeURIComponent(data.post_id)}&comment=${encodeURIComponent(data.comment_id)}`;
            }
            if (data.post_id) {
                return `/common-feed?post=${encodeURIComponent(data.post_id)}`;
            }
            return '/common-feed';

        case 'connection_request':
            return '/dancer/my-network?tab=requests';

        case 'connection_accepted':
            if (data.actor_id || data.sender_id) {
                return `/u/${data.actor_id || data.sender_id}`;
            }
            return '/dancer/my-network';

        case 'new_message':
            if (data.conversation_id) {
                return `/dancer/messages/${data.conversation_id}`;
            }
            if (data.sender_id) {
                return `/dancer/messages?user=${data.sender_id}`;
            }
            return '/dancer/messages';

        case 'opportunity_match':
            if (data.opportunity_id) {
                return `/opportunities/${data.opportunity_id}`;
            }
            return '/opportunities';

        case 'application_received':
            if (data.opportunity_id) {
                return `/opportunities/${data.opportunity_id}`;
            }
            return '/dancer/applications';

        case 'application_status_changed':
            return '/dancer/applications';

        case 'event_reminder':
            if (data.event_id) {
                return `/events/${data.event_id}`;
            }
            return '/dancer/events';

        case 'org_invite':
            return '/dancer/invites';

        case 'new_follower':
            if (data.follower_id) {
                return `/u/${data.follower_id}`;
            }
            return '/dancer/my-network';

        default:
            return '/common-feed';
    }
}

// =============================================================================
// ICON MAPPING
// =============================================================================

interface IconConfig {
    icon: LucideIcon;
    className: string;
    bgClassName: string;
}

const ICON_MAP: Record<string, IconConfig> = {
    post_like: {
        icon: Heart,
        className: 'w-4 h-4 text-red-500 fill-red-500',
        bgClassName: 'bg-red-100',
    },
    post_comment: {
        icon: MessageCircle,
        className: 'w-4 h-4 text-blue-500',
        bgClassName: 'bg-blue-100',
    },
    comment_like: {
        icon: Heart,
        className: 'w-4 h-4 text-pink-500 fill-pink-500',
        bgClassName: 'bg-pink-100',
    },
    comment_mention: {
        icon: MessageCircle,
        className: 'w-4 h-4 text-amber-600',
        bgClassName: 'bg-amber-100',
    },
    comment_reply: {
        icon: Reply,
        className: 'w-4 h-4 text-sky-600',
        bgClassName: 'bg-sky-100',
    },
    connection_request: {
        icon: UserPlus,
        className: 'w-4 h-4 text-blue-600',
        bgClassName: 'bg-blue-100',
    },
    connection_accepted: {
        icon: UserCheck,
        className: 'w-4 h-4 text-green-600',
        bgClassName: 'bg-green-100',
    },
    new_message: {
        icon: Mail,
        className: 'w-4 h-4 text-purple-600',
        bgClassName: 'bg-purple-100',
    },
    opportunity_match: {
        icon: Briefcase,
        className: 'w-4 h-4 text-amber-600',
        bgClassName: 'bg-amber-100',
    },
    application_received: {
        icon: FileText,
        className: 'w-4 h-4 text-teal-600',
        bgClassName: 'bg-teal-100',
    },
    application_status_changed: {
        icon: Bell,
        className: 'w-4 h-4 text-orange-600',
        bgClassName: 'bg-orange-100',
    },
    event_reminder: {
        icon: Calendar,
        className: 'w-4 h-4 text-indigo-600',
        bgClassName: 'bg-indigo-100',
    },
    org_invite: {
        icon: Users,
        className: 'w-4 h-4 text-pink-600',
        bgClassName: 'bg-pink-100',
    },
    new_follower: {
        icon: Users,
        className: 'w-4 h-4 text-emerald-600',
        bgClassName: 'bg-emerald-100',
    },
};

const DEFAULT_ICON: IconConfig = {
    icon: Bell,
    className: 'w-4 h-4 text-gray-500',
    bgClassName: 'bg-gray-100',
};

/**
 * Get icon configuration for a notification type.
 */
export function getNotificationIconConfig(type: string): IconConfig {
    return ICON_MAP[type] || DEFAULT_ICON;
}

/**
 * Get just the LucideIcon component for a notification type.
 */
export function getNotificationIcon(type: string): LucideIcon {
    return (ICON_MAP[type] || DEFAULT_ICON).icon;
}
