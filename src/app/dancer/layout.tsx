// src/app/dancer/layout.tsx
import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import GlobalHeader from '../common-feed/components/GlobalHeader';
import UserSidebar from './components/UserSidebar';
import { SidebarProvider } from '@/app/components/SidebarContext';
import { getBadgeCounts } from '@/lib/actions/badge-counts';

export default async function UserModuleLayout({ children }: { children: React.ReactNode }) {
    // Defense-in-depth: Server-side auth check
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/auth/login?redirect=/dancer/dashboard');
    }

    // Fetch badge counts once at layout level — avoids duplicate queries
    const badgeCounts = await getBadgeCounts();

    return (
        <SidebarProvider>
            <div className="min-h-screen bg-[#FDF8F5] font-sans">
                {/* Fixed Global Header */}
                <div className="fixed top-0 left-0 right-0 z-50">
                    <GlobalHeader />
                </div>

                <div className="pt-16 flex max-w-[1600px] mx-auto">
                    {/* Sidebar */}
                    <UserSidebar pendingConnectionCount={badgeCounts.pendingConnections} />

                    {/* Main Content Area */}
                    <main className="flex-1 min-w-0 p-4 md:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
}

