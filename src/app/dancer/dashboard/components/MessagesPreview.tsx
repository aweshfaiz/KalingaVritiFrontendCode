// src/app/dancer/dashboard/components/MessagesPreview.tsx
'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageSquare } from 'lucide-react';
import DashboardCard from './DashboardCard';
import { getConversations } from '@/lib/actions/messaging';
import type { ConversationDTO } from '@/lib/types/messaging';

function formatTime(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

interface MessagesPreviewProps {
    staggerIndex?: number;
    className?: string;
}

export default function MessagesPreview({ staggerIndex = 0, className = '' }: MessagesPreviewProps) {
    const [conversations, setConversations] = useState<ConversationDTO[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isActive = true;

        const loadConversations = async () => {
            const result = await getConversations();
            if (!isActive) return;

            if (result.success && result.data) {
                setConversations(result.data.slice(0, 3));
            } else {
                setConversations([]);
            }

            setIsLoading(false);
        };

        loadConversations();

        return () => {
            isActive = false;
        };
    }, []);

    return (
        <DashboardCard
            title="Messages Preview"
            staggerIndex={staggerIndex}
            className={`h-full ${className}`}
            action={
                <Link href="/dancer/messages" className="flex items-center text-xs text-red-600 font-medium hover:underline">
                    View all messages <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
            }
        >

            <div className="space-y-4">
                {isLoading ? (
                    <div className="text-center py-4">
                        <MessageSquare className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-xs text-gray-500">Loading messages...</p>
                    </div>
                ) : conversations.length === 0 ? (
                    <div className="text-center py-4">
                        <MessageSquare className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-xs text-gray-500">No messages yet</p>
                    </div>
                ) : (
                    conversations.map((conv) => (
                        <Link
                            key={conv.id}
                            href={`/dancer/messages/${conv.id}`}
                            className="block border-b border-gray-50 last:border-0 pb-3 last:pb-0 hover:bg-gray-50 -mx-2 px-2 py-1 rounded-lg transition-colors"
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h4 className="text-xs font-bold text-gray-900 truncate max-w-[70%]">
                                    {conv.otherParticipant.displayName}
                                </h4>
                                <span className="text-[10px] text-gray-400 shrink-0">
                                    {conv.lastMessage ? formatTime(conv.lastMessage.createdAt) : ''}
                                </span>
                            </div>
                            <p className="text-[10px] text-gray-500 truncate">
                                {conv.lastMessage?.content || 'No messages yet'}
                            </p>
                            {conv.unreadCount > 0 && (
                                <span className="inline-block mt-1 text-[9px] px-1.5 py-0.5 bg-red-100 text-red-700 rounded-full font-medium">
                                    {conv.unreadCount} unread
                                </span>
                            )}
                        </Link>
                    ))
                )}
            </div>
        </DashboardCard>
    );
}
