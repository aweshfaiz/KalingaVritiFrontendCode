// src/app/commonFeed/page.tsx
import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import GlobalHeader from './components/GlobalHeader';
import ProfileCard from './components/ProfileCard';
import NavigationMenu from './components/NavigationMenu';
import CreatePostWidget from './components/CreatePostWidget';
import PostsFeedClient from './components/PostsFeedClient';
import TrendingEvents from './components/TrendingEvents';
import ConnectWith from './components/ConnectWith';
import SuggestedInstitutions from './components/SuggestedInstitutions';
import { getCurrentUserProfile } from '@/lib/data/profile';
import { getFeedPosts } from '@/lib/data/posts';
import { Building2 } from "lucide-react";
import Link from 'next/link';
import ResponsiveSidebar from '@/app/components/ResponsiveSidebar';
import { createRouteTimer } from '@/lib/utils/perf';
import { getBadgeCounts } from '@/lib/actions/badge-counts';

// Loading skeleton for posts
function PostsSkeleton() {
    return (
        <div className="space-y-6">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full" />
                        <div className="space-y-2">
                            <div className="h-3 w-24 bg-gray-200 rounded" />
                            <div className="h-2 w-16 bg-gray-100 rounded" />
                        </div>
                    </div>
                    <div className="space-y-2 mb-4">
                        <div className="h-3 w-full bg-gray-100 rounded" />
                        <div className="h-3 w-3/4 bg-gray-100 rounded" />
                    </div>
                    <div className="h-48 bg-gray-100 rounded-2xl" />
                </div>
            ))}
        </div>
    );
}

// Empty state component
function EmptyFeed() {
    return (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📭</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Your feed is empty</h3>
            <p className="text-sm text-gray-500 mb-6">
                Start by following some dancers, gurus, or institutions to see their posts here.
            </p>
            <a
                href="/dancer/my-network"
                className="inline-block bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
                Discover People
            </a>
        </div>
    );
}

// Posts feed component (fetches data)
async function PostsFeed({
    currentUser,
    highlightPostId,
    highlightCommentId,
}: {
    currentUser: any;
    highlightPostId?: string | null;
    highlightCommentId?: string | null;
}) {
    const { data: posts, hasMore } = await getFeedPosts({ limit: 20 });

    if (posts.length === 0) {
        return <EmptyFeed />;
    }

    return (
        <>
            <PostsFeedClient
                initialPosts={posts}
                currentUser={currentUser}
                highlightPostId={highlightPostId}
                highlightCommentId={highlightCommentId}
            />
            {hasMore && (
                <div className="text-center py-4">
                    <button className="text-sm text-[#8B1E1E] font-medium hover:underline">
                        Load more posts
                    </button>
                </div>
            )}
        </>
    );
}

// Left sidebar content
function LeftSidebarContent({ pendingConnections, userId }: { pendingConnections: number; userId?: string }) {
    return (
        <>
            <ProfileCard />
            <NavigationMenu badgeCounts={{ pendingConnections }} userId={userId} />
            <div className="text-[10px] text-gray-400 space-y-1 bg-white p-4 rounded-lg">
                <p className='flex gap-2 flex-wrap'>
                    <Link href="/about" className="hover:text-gray-600">About</Link>  ·{" "}
                    <Link href="/contact" className="hover:text-gray-600">Contact</Link> ·{" "}
                    <Link href="/privacy-policy" className="hover:text-gray-600">Privacy Policy</Link> ·{" "}
                    <Link href="/terms" className="hover:text-gray-600">Terms & Conditions</Link>
                </p>

                <p className='flex gap-2 flex-wrap'>
                    <Link href="/cookie-policy" className="hover:text-gray-600">Cookie Policy</Link> ·{" "}
                    <Link href="/legal" className="hover:text-gray-600">Legal</Link> ·{" "}
                    <Link href="/community-guidelines" className="hover:text-gray-600">
                        Community Guidelines
                    </Link>
                </p>

                <p>© {new Date().getFullYear()} Kalinga Vriti (Qyrex Technologies Pvt Ltd)</p>
            </div>
        </>
    );
}

// Right sidebar content
function RightSidebarContent() {
    return (
        <>
            <TrendingEvents />
            <ConnectWith />
            <SuggestedInstitutions />

            {/* Ads Widget */}
            <div className="bg-[#F8E1E1] rounded-2xl p-5 text-center border border-red-100">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Sponsored</p>
                <h4 className="text-sm font-bold text-gray-900 mb-1">Master Classical Dance</h4>
                <p className="text-xs text-gray-600 mb-4">Join exclusive online workshops with renowned artists</p>
                <button className="w-full bg-white text-[#8B1E1E] text-xs font-semibold py-2 rounded-full border border-[#8B1E1E]/20 hover:bg-gradient-to-r hover:from-[#4A0E0E] hover:to-[#8B1E1E] hover:text-white hover:border-transparent transition-all">
                    Learn More
                </button>
            </div>
        </>
    );
}

export default async function CommonFeedPage({
    searchParams,
}: {
    searchParams?: Promise<{ post?: string; comment?: string }>;
}) {
    const timer = createRouteTimer('common-feed');

    // Fetch current user profile (server-side)
    const profile = await timer.time('getCurrentUserProfile', () => getCurrentUserProfile());

    // Redirect to login if not authenticated
    if (!profile) {
        redirect('/auth/login?redirect=/common-feed');
    }

    const resolvedSearchParams = searchParams ? await searchParams : null;
    const highlightPostId = resolvedSearchParams?.post ?? null;
    const highlightCommentId = resolvedSearchParams?.comment ?? null;

    // Fetch badge counts for sidebar (runs in parallel with page render)
    const badgeCounts = await getBadgeCounts();

    // Log timing for the blocking auth fetch
    timer.finish();

    return (
        <div className="min-h-screen bg-[#FDF8F5] pt-20 pb-12">
            <GlobalHeader />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">

                {/* Left Sidebar */}
                <ResponsiveSidebar
                    side="left"
                    className="lg:col-span-3 space-y-6 sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide pb-4"
                >
                <LeftSidebarContent pendingConnections={badgeCounts.pendingConnections} userId={profile.id} />
                </ResponsiveSidebar>

                {/* Middle Column (Feed) */}
                <div className="col-span-1 lg:col-span-6 space-y-6">
                    <CreatePostWidget />

                    <Suspense fallback={<PostsSkeleton />}>
                        <PostsFeed
                            currentUser={profile}
                            highlightPostId={highlightPostId}
                            highlightCommentId={highlightCommentId}
                        />
                    </Suspense>
                </div>

                {/* Right Sidebar */}
                <ResponsiveSidebar
                    side="right"
                    className="lg:col-span-3 space-y-6 sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide pb-4"
                >
                    <RightSidebarContent />
                </ResponsiveSidebar>

            </main>
        </div>
    );
}
