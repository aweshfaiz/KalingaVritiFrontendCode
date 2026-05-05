// src/app/dancer/messages/[conversationId]/page.tsx
import React from 'react';
import { redirect, notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getConversationById, getCurrentUserActorId } from '@/lib/actions/messaging';
import MessagesClientWithConversation from './MessagesClientWithConversation';

interface ConversationPageProps {
    params: Promise<{
        conversationId: string;
    }>;
}

export const metadata = {
    title: 'Conversation | Odissi',
    description: 'View your conversation',
};

export default async function ConversationPage({ params }: ConversationPageProps) {
    const { conversationId } = await params;
    
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    // Redirect to login if not authenticated
    if (authError || !user) {
        redirect(`/auth/login?redirect=/dancer/messages/${conversationId}`);
    }

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(conversationId)) {
        notFound();
    }

    // Fetch the conversation to verify access
    const result = await getConversationById(conversationId);
    
    if (!result.success || !result.data) {
        // If conversation not found or user doesn't have access, show 404
        notFound();
    }

    const actorResult = await getCurrentUserActorId();

    return (
        <MessagesClientWithConversation 
            currentUserId={user.id} 
            currentUserActorId={actorResult.success ? actorResult.data : undefined}
            initialConversation={result.data}
        />
    );
}


