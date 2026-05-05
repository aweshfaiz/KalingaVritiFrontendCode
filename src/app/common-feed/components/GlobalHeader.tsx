// src/app/commonFeed/components/GlobalHeader.tsx
import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageSquare, Home } from 'lucide-react';
import { getCurrentUserProfile } from '@/lib/data/profile';
import { globalSearchAction } from '@/lib/data/search';
import SearchBar from './SearchBar';
import MobileHeaderSearch from './MobileHeaderSearch';
import NotificationBellServer from '@/app/components/NotificationBellServer';
import MessagesBadgeServer from '@/app/components/MessagesBadgeServer';
import ProfileDropdown from '@/app/components/ProfileDropdown';
import { LeftSidebarToggle, RightSidebarToggle } from '@/app/components/SidebarToggles';

export default async function GlobalHeader() {
    // Fetch profile server-side - self-contained header
    const profile = await getCurrentUserProfile();

    // Default initials if no profile
    const displayName = profile?.displayName ?? 'User';
    const avatarUrl = profile?.avatarUrl ?? null;

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 px-4 md:px-8 flex items-center justify-between z-50">
            {/* Left: Menu toggle + Logo */}
            <div className="flex items-center gap-2">
                {/* Left sidebar toggle - mobile only */}
                <LeftSidebarToggle />

                {/* Logo */}
                <Link href="/common-feed" className="flex items-center gap-3">
                    <Image src="/images/signup-images/kvlogo.png" alt="Kalinga Vriti Logo" width={46} height={46} />
                    <h1 className="text-lg md:text-xl font-bold text-[#4A0E0E] tracking-tight hidden sm:block">Kalinga Vriti</h1>
                </Link>
            </div>

            {/* Desktop Search Bar */}
            <div className="flex-1 max-w-xl mx-4 md:mx-12 hidden sm:block">
                <SearchBar searchAction={globalSearchAction} currentUserId={profile?.id} />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-4">
                {/* Mobile Search Toggle — Visible only on mobile */}
                <MobileHeaderSearch searchAction={globalSearchAction} currentUserId={profile?.id} />

                {/* Home / Feed */}
                <Link href="/common-feed" className="text-gray-600 hover:text-[#8B1E1E] relative p-2">
                    <Home className="w-5 h-5 md:w-6 md:h-6" />
                </Link>

                {/* Notification Bell — Suspense prevents the bell from blocking header render.
                     Skeleton matches button dimensions exactly to avoid layout shift. */}
                <Suspense fallback={<div className="w-10 h-10 rounded-full bg-gray-100 animate-pulse" aria-hidden />}>
                    <NotificationBellServer />
                </Suspense>

                {/* Messages — Suspense prevents the badge from blocking header render. */}
                <Suspense fallback={
                    <Link href="/dancer/messages" className="text-gray-600 hover:text-[#8B1E1E] relative p-2">
                        <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
                    </Link>
                }>
                    <MessagesBadgeServer />
                </Suspense>

                {/* Right sidebar toggle - mobile only */}
                <RightSidebarToggle />

                <div className="h-6 w-px bg-gray-200 hidden lg:block"></div>

                {/* Profile Dropdown */}
                <ProfileDropdown displayName={displayName} avatarUrl={avatarUrl} userId={profile?.id} />
            </div>
        </header>
    );
}
