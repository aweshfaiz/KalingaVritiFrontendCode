'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquare } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@/lib/supabase/client';

interface MessagesBadgeProps {
    initialCount: number;
    actorId?: string;
}

/**
 * Messages icon with a live-updating unread badge.
 *
 * Badge updates via:
 * 1. Realtime INSERT on `messages` → increments count for incoming messages
 * 2. Pathname detection → refetches true count when user navigates to /dancer/messages
 *    (ChatWindow marks conversations as read client-side, so we refetch after a short
 *    delay to let the DB update propagate)
 * 3. Page visibility → refetches when the tab regains focus (catches reads from
 *    other tabs or after the user returns from reading messages)
 */
export default function MessagesBadge({ initialCount, actorId }: MessagesBadgeProps) {
    const [count, setCount] = useState(initialCount);
    const channelRef = useRef<RealtimeChannel | null>(null);
    const refetchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const pathname = usePathname();

    // Sync with server-provided count on prop change
    useEffect(() => {
        setCount(initialCount);
    }, [initialCount]);

    /**
     * Re-fetch the true unread count from the DB via get_inbox_conversations RPC.
     * Debounced to avoid rapid-fire calls.
     */
    const refetchUnreadCount = useCallback((delayMs = 300) => {
        if (!actorId) return;

        if (refetchTimerRef.current) {
            clearTimeout(refetchTimerRef.current);
        }

        refetchTimerRef.current = setTimeout(async () => {
            try {
                const supabase = createClient();
                const { data, error } = await (supabase as any).rpc(
                    'get_inbox_conversations',
                    { my_actor: actorId },
                );

                if (!error && Array.isArray(data)) {
                    const total = (data as Array<{ unread_count: number }>).reduce(
                        (sum, row) => sum + (row.unread_count ?? 0),
                        0,
                    );
                    setCount(total);
                }
            } catch {
                // Silently fail — badge will stay at current value
            }
        }, delayMs);
    }, [actorId]);

    // Cleanup debounce timer
    useEffect(() => {
        return () => {
            if (refetchTimerRef.current) {
                clearTimeout(refetchTimerRef.current);
            }
        };
    }, []);

    // Refetch when user navigates to messages pages.
    // ChatWindow marks conversations read on mount, so we refetch after a
    // short delay to let the client-side DB write complete.
    useEffect(() => {
        if (pathname?.startsWith('/dancer/messages') && count > 0) {
            refetchUnreadCount(1500);
        }
    }, [pathname, refetchUnreadCount]); // eslint-disable-line react-hooks/exhaustive-deps

    // Refetch when the tab regains focus (user may have read messages and come back)
    useEffect(() => {
        function handleVisibilityChange() {
            if (document.visibilityState === 'visible') {
                refetchUnreadCount(500);
            }
        }

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [refetchUnreadCount]);

    // Realtime subscription for new incoming messages
    useEffect(() => {
        if (!actorId) return;

        let channel: RealtimeChannel | null = null;

        try {
            const supabase = createClient();

            channel = supabase
                .channel(`messages-badge-${actorId}`)
                .on(
                    'postgres_changes',
                    {
                        event: 'INSERT',
                        schema: 'public',
                        table: 'messages',
                    },
                    (payload) => {
                        try {
                            // Only count messages NOT sent by the current user
                            if (payload.new.sender_actor_id !== actorId) {
                                // If user is currently on a messages page, the ChatWindow
                                // will mark it read — refetch to get the accurate count.
                                // Otherwise just increment optimistically.
                                if (pathname?.startsWith('/dancer/messages')) {
                                    refetchUnreadCount(2000);
                                } else {
                                    setCount((prev) => prev + 1);
                                }
                            }
                        } catch {
                            // Ignore malformed payloads
                        }
                    },
                )
                .subscribe((status) => {
                    if (status === 'CHANNEL_ERROR') {
                        console.warn('[MessagesBadge] Realtime channel error');
                    }
                });

            channelRef.current = channel;
        } catch {
            console.warn('[MessagesBadge] Failed to setup realtime subscription');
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
    }, [actorId, pathname, refetchUnreadCount]);

    return (
        <Link
            href="/dancer/messages"
            className="text-gray-600 hover:text-[#8B1E1E] relative p-2"
        >
            <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
            {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </Link>
    );
}

