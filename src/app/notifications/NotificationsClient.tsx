// src/app/notifications/NotificationsClient.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { markAllNotificationsAsRead } from '@/lib/actions/notifications';

export default function NotificationsClient() {
    const [isMarking, setIsMarking] = useState(false);
    const router = useRouter();

    const handleMarkAllRead = async () => {
        setIsMarking(true);
        try {
            await markAllNotificationsAsRead();
            router.refresh();
        } catch (error) {
            console.error('Failed to mark all as read:', error);
        } finally {
            setIsMarking(false);
        }
    };

    return (
        <button
            onClick={handleMarkAllRead}
            disabled={isMarking}
            className="text-sm text-[#8B1E1E] hover:underline disabled:opacity-50"
        >
            {isMarking ? 'Marking...' : 'Mark all as read'}
        </button>
    );
}
