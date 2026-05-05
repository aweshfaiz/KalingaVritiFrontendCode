'use client';

import React, { useEffect, useState } from 'react';

interface NavigationMenuBadgeClientProps {
    userId: string;
    initialPending: number;
}

export default function NavigationMenuBadgeClient({ userId, initialPending }: NavigationMenuBadgeClientProps) {
    const [pending, setPending] = useState(initialPending);

    useEffect(() => {
        setPending(initialPending);
    }, [initialPending]);

    // Realtime subscription removed - no Supabase

    if (pending <= 0) return null;

    return (
        <span className="min-w-[20px] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
            {pending > 99 ? '99+' : pending}
        </span>
    );
}
