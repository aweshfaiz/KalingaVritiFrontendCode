'use client';
import { acceptOrgInvite } from '@/lib/actions/memberships';
import { useState, useEffect, useRef, useCallback } from 'react';
import { Bell, X } from 'lucide-react';
import {
    getNotificationState,
    markNotificationsAsRead,
    type NotificationDTO,
} from '@/lib/actions/notifications';
import Link from 'next/link';
import { getNotificationRedirectUrl, getNotificationIconConfig, type NotificationData } from '@/lib/notifications/routing';
import { formatRelativeTime } from '@/lib/utils/format';

interface NotificationBellProps {
    initialNotifications: NotificationDTO[];
    initialUnreadCount: number;
    userId: string;
    actorId?: string;
}

export default function NotificationBell({
    initialNotifications,
    initialUnreadCount,
    userId,
    actorId,
}: NotificationBellProps) {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [unreadCount, setUnreadCount] = useState(initialUnreadCount);
    const [isOpen, setIsOpen] = useState(false);
    const [isMarking, setIsMarking] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const channelRef = useRef<RealtimeChannel | null>(null);
    // Ref mirror of isOpen — lets the realtime handler read current open state
    // without being added to the effect's dependency array.
    const isOpenRef = useRef(false);

    useEffect(() => {
        isOpenRef.current = isOpen;
    }, [isOpen]);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Realtime subscription for new notifications.
    //
    // Two mechanisms are wired up:
    //   1. postgres_changes (INSERT on notifications table)
    //      → Requires the `notifications` table to be added to the Supabase
    //        Realtime publication and have REPLICA IDENTITY set appropriately.
    //        If not configured, this listener silently does nothing.
    //   2. broadcast (event: 'notification')
    //      → Requires a server-side sender to call supabase.channel(...).send().
    //        No sender exists yet; kept here for when one is added.
    //
    // If neither realtime mechanism is active, the badge updates on next page load.
    useEffect(() => {
        if (!actorId) return;
        let channel: ReturnType<ReturnType<typeof createClient>['channel']> | null = null;

        try {
            const supabase = createClient();

            channel = supabase
                .channel(`notifications-realtime-${actorId}`)
                .on(
                    'broadcast',
                    { event: 'notification' },
                    (payload) => {
                        try {
                            const newNotification = payload.payload as NotificationDTO;
                            setNotifications((prev) => {
                                if (prev.some((n) => n.id === newNotification.id)) return prev;
                                return [newNotification, ...prev.slice(0, 19)];
                            });
                            // Only bump badge when dropdown is closed; if it's open the user
                            // is actively reading and the new item will appear in the list.
                            if (!newNotification.isRead && !isOpenRef.current) {
                                setUnreadCount((prev) => prev + 1);
                            }
                        } catch {
                            // Ignore malformed payloads
                        }
                    }
                )
                .on(
                    'postgres_changes',
                    {
                        event: 'INSERT',
                        schema: 'public',
                        table: 'notifications',
                        filter: `target_actor_id=eq.${actorId}`,
                    },
                    (payload) => {
                        try {
                            const newNotification: NotificationDTO = {
                                id: payload.new.id,
                                type: payload.new.type,
                                title: payload.new.title,
                                body: payload.new.body,
                                data: payload.new.data ?? {},
                                isRead: payload.new.is_read,
                                createdAt: payload.new.created_at,
                            };
                            setNotifications((prev) => {
                                if (prev.some((n) => n.id === newNotification.id)) return prev;
                                return [newNotification, ...prev.slice(0, 19)];
                            });
                            // Only bump badge when dropdown is closed (same rationale as broadcast).
                            if (!isOpenRef.current) {
                                setUnreadCount((prev) => prev + 1);
                            }
                        } catch {
                            // Ignore malformed payloads
                        }
                    }
                )
                .subscribe((status) => {
                    if (status === 'CHANNEL_ERROR') {
                        console.warn('[NotificationBell] Realtime channel error');
                    }
                });

            channelRef.current = channel;
        } catch {
            console.warn('[NotificationBell] Failed to setup realtime subscription');
        }

        return () => {
            if (channel) {
                try {
                    const supabase = createClient();
                    channelRef.current = null;
                    supabase.removeChannel(channel);
                } catch {
                    // Ignore cleanup errors
                }
            }
        };
    }, [actorId]);

    // Mark visible unread notifications as read when dropdown opens.
    // Uses getNotificationState on the revert path so actor is resolved once
    // and both queries run in parallel.
    const handleOpenDropdown = useCallback(async () => {
        setIsOpen(true);

        const unreadIds = notifications
            .filter((n) => !n.isRead)
            .map((n) => n.id);

        if (unreadIds.length === 0) return;

        setIsMarking(true);

        // Optimistic update
        setNotifications((prev) =>
            prev.map((n) => (unreadIds.includes(n.id) ? { ...n, isRead: true } : n))
        );
        setUnreadCount(0);

        try {
            await markNotificationsAsRead(unreadIds);
        } catch {
            // Revert on error — parallel fetch via merged action
            const state = await getNotificationState(20);
            setNotifications(state.notifications);
            setUnreadCount(state.unreadCount);
        } finally {
            setIsMarking(false);
        }
    }, [notifications]);

    const renderNotificationIcon = (type: string) => {
        const config = getNotificationIconConfig(type);
        const IconComponent = config.icon;
        return <IconComponent className={config.className} />;
    };

    const getNotificationLink = (notification: NotificationDTO): string => {
        const data = notification.data as NotificationData;
        return getNotificationRedirectUrl(notification.type, data);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Bell Button */}
            <button
                onClick={() => (isOpen ? setIsOpen(false) : handleOpenDropdown())}
                className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Notifications"
            >
                <Bell className="w-6 h-6 text-gray-600" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1 rounded-full hover:bg-gray-100"
                        >
                            <X className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>

                    {/* Notification List */}
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="py-12 text-center">
                                <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500 text-sm">No notifications yet</p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <Link
                                    key={notification.id}
                                    href={getNotificationLink(notification)}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${!notification.isRead ? 'bg-blue-50/50' : ''
                                        }`}
                                >
                                    <div className="mt-1 p-2 rounded-full bg-gray-100">
                                        {renderNotificationIcon(notification.type)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm ${!notification.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                                            {notification.title}
                                        </p>
                                        {notification.body && (
                                            <p className="text-xs text-gray-500 mt-0.5 truncate">
                                                {notification.body}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-400 mt-1">
                                            {formatRelativeTime(notification.createdAt)}
                                        </p>
                                    </div>
                                    {!notification.isRead && (
                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                                    )}
                                </Link>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {notifications.length > 0 && (
                        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
                            <Link
                                href="/notifications"
                                onClick={() => setIsOpen(false)}
                                className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                            >
                                View all notifications
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
