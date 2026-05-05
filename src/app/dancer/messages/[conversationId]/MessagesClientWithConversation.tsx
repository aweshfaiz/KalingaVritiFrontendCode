// src/app/dancer/messages/[conversationId]/MessagesClientWithConversation.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ConversationList from '../components/ConversationList';
import ChatWindow from '../components/ChatWindow';
import type { ConversationDTO } from '@/lib/types/messaging';
import { useMessagesStore } from '@/lib/stores/messages';

interface MessagesClientWithConversationProps {
    currentUserId: string;
    initialConversation: ConversationDTO;
    currentUserActorId?: string;
}

export default function MessagesClientWithConversation({ 
    currentUserId, 
    initialConversation,
    currentUserActorId
}: MessagesClientWithConversationProps) {
    const router = useRouter();
    const setActiveConversationId = useMessagesStore((state) => state.setActiveConversationId);
    const setCurrentUser = useMessagesStore((state) => state.setCurrentUser);
    // Initialize state with the initial conversation directly
    const [selectedConversation, setSelectedConversation] = useState<ConversationDTO | null>(initialConversation);

    useEffect(() => {
        setActiveConversationId(initialConversation.id);
    }, [initialConversation.id, setActiveConversationId]);

    useEffect(() => {
        setCurrentUser(currentUserId, currentUserActorId ?? null);
    }, [currentUserActorId, currentUserId, setCurrentUser]);

    // Update URL when conversation changes
    const handleConversationSelect = (conv: ConversationDTO | null) => {
        setSelectedConversation(conv);
        setActiveConversationId(conv?.id ?? null);
        if (conv) {
            // Update URL without full page reload
            router.push(`/dancer/messages/${conv.id}`, { scroll: false });
        } else {
            router.push('/dancer/messages', { scroll: false });
        }
    };

    return (
        <div className="h-[calc(100vh-80px)] flex bg-white overflow-hidden">
            <ConversationList
                onSelect={handleConversationSelect}
                selectedId={selectedConversation?.id || null}
            />

            <ChatWindow
                conversation={selectedConversation}
                currentUserId={currentUserId}
                currentUserActorId={currentUserActorId}
            />
        </div>
    );
}
