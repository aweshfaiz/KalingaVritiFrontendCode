// src/app/dancer/messages/page.tsx
import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUserActorId } from '@/lib/actions/messaging';
import MessagesClient from './MessagesClient';

export const metadata = {
    title: 'Messages | Odissi',
    description: 'Send and receive messages with your dance network',
};

export default async function MessagesPage() {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    // Redirect to login if not authenticated
    if (error || !user) {
        redirect('/auth/login?redirect=/dancer/messages');
    }

    const actorResult = await getCurrentUserActorId();
    return (
        <MessagesClient
            currentUserId={user.id}
            currentUserActorId={actorResult.success ? actorResult.data : undefined}
        />
    );
}

