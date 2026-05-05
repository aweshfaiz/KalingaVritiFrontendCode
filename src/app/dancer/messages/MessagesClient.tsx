// src/app/dancer/messages/MessagesClient.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ConversationList from './components/ConversationList';
import EmptyChatState from './components/EmptyChatState';
import ChatWindow from './components/ChatWindow';
import type { ConversationDTO } from '@/lib/types/messaging';
import { getOrCreateConversation } from '@/lib/actions/messaging';
import { toast } from 'react-toastify';
import { useMessagesStore } from '@/lib/stores/messages';

interface MessagesClientProps {
    currentUserId: string;
    currentUserActorId?: string;
}

export default function MessagesClient({ currentUserId, currentUserActorId }: MessagesClientProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [selectedConversation, setSelectedConversation] = useState<ConversationDTO | null>(null);
    const [isResolvingParam, setIsResolvingParam] = useState(false);
    const setActiveConversationId = useMessagesStore((state) => state.setActiveConversationId);
    const setCurrentUser = useMessagesStore((state) => state.setCurrentUser);

    const userParam = searchParams.get('user');

    useEffect(() => {
        if (!userParam || isResolvingParam) return;

        let isActive = true;
        setIsResolvingParam(true);

        const resolveConversation = async () => {
            try {
                const result = await getOrCreateConversation(userParam);
                if (!isActive) return;

                if (result.success && result.data) {
                    router.replace(`/dancer/messages/${result.data.conversationId}`, { scroll: false });
                } else {
                    const errorMessage = result.error?.message || 'Failed to open conversation';
                    toast.error(errorMessage);
                    router.replace('/dancer/messages', { scroll: false });
                }
            } catch (error) {
                if (!isActive) return;
                const errorMessage = error instanceof Error ? error.message : 'Failed to open conversation';
                toast.error(errorMessage);
                router.replace('/dancer/messages', { scroll: false });
            } finally {
                if (isActive) {
                    setIsResolvingParam(false);
                }
            }
        };

        resolveConversation();

        return () => {
            isActive = false;
        };
    }, [userParam, isResolvingParam, router]);

    useEffect(() => {
        setCurrentUser(currentUserId, currentUserActorId ?? null);
    }, [currentUserActorId, currentUserId, setCurrentUser]);

    // Handle conversation selection and update URL
    const handleConversationSelect = (conv: ConversationDTO | null) => {
        setSelectedConversation(conv);
        setActiveConversationId(conv?.id ?? null);
        if (conv) {
            // Update URL without full page reload for better UX
            router.push(`/dancer/messages/${conv.id}`, { scroll: false });
        }
    };

    return (
        <div className="h-[calc(100vh-80px)] flex bg-white overflow-hidden">
            <ConversationList
                onSelect={handleConversationSelect}
                selectedId={selectedConversation?.id || null}
            />

            {selectedConversation ? (
                <ChatWindow
                    conversation={selectedConversation}
                    currentUserId={currentUserId}
                    currentUserActorId={currentUserActorId}
                />
            ) : (
                <EmptyChatState />
            )}
        </div>
    );
}
