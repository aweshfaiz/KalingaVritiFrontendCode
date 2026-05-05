// src/app/notifications/page.tsx
import React from 'react';
import Link from 'next/link';
import { Bell, ArrowLeft } from 'lucide-react';
import { getNotifications } from '@/lib/actions/notifications';
import { getNotificationRedirectUrl, getNotificationIconConfig, type NotificationData } from '@/lib/notifications/routing';
import { formatRelativeTime } from '@/lib/utils/format';

// Client component for interactivity
import NotificationsClient from './NotificationsClient';

export default async function NotificationsPage() {
    const notifications = await getNotifications(50);

    return (
        <div className="max-w-2xl mx-auto p-6">
            <Link href="/common-feed" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Feed
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-[#8B1E1E]" />
                        <h1 className="text-lg font-bold text-gray-900">Notifications</h1>
                    </div>
                    <NotificationsClient />
                </div>

                <div className="divide-y divide-gray-50">
                    {notifications.length === 0 ? (
                        <div className="py-12 text-center">
                            <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500 text-sm">No notifications yet</p>
                        </div>
                    ) : (
                        notifications.map((notification) => {
                            const data = notification.data as NotificationData;
                            const link = getNotificationRedirectUrl(notification.type, data);
                            const iconConfig = getNotificationIconConfig(notification.type);
                            const IconComponent = iconConfig.icon;

                            return (
                                <Link
                                    key={notification.id}
                                    href={link}
                                    className={`block p-4 hover:bg-gray-50 cursor-pointer ${!notification.isRead ? 'bg-red-50/30' : ''}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconConfig.bgClassName}`}>
                                            <IconComponent className={iconConfig.className} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                                            {notification.body && (
                                                <p className="text-sm text-gray-600 truncate">{notification.body}</p>
                                            )}
                                            <p className="text-xs text-gray-400 mt-1">
                                                {formatRelativeTime(notification.createdAt)}
                                            </p>
                                        </div>
                                        {!notification.isRead && (
                                            <div className="w-2 h-2 bg-[#C62828] rounded-full shrink-0 mt-2" />
                                        )}
                                    </div>
                                </Link>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}

