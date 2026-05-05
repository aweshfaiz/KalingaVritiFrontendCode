// src/app/dancer/profile/page.tsx
// Streaming Server Component — renders header/info instantly, defers heavy sections.
//
// Architecture:
//   1. Page blocks ONLY on basic profile + actorId (required for auth gating + header).
//   2. Stats, media, and posts stream in via <Suspense> with matching skeleton fallbacks.
//   3. Each deferred section fetches its own data independently (no Promise.all waterfall).

import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import ProfileHeader from './components/ProfileHeader';
import InfoSection from './components/InfoSection';
import ProfileStatsSection from './components/ProfileStatsSection';
import ProfileMediaSection from './components/ProfileMediaSection';
import ProfilePostsSection from './components/ProfilePostsSection';
import { getPrivateProfile } from '@/lib/data/profile';
import { getUserStats } from '@/lib/data/userStats';
import { getActorIdForUser } from '@/lib/services/posts';
import { calculateProfileStrength } from '@/lib/utils/profileStrength';
import { createRouteTimer } from '@/lib/utils/perf';

// ---------------------------------------------------------------------------
// Inline skeleton fallbacks (co-located for zero-import overhead)
// ---------------------------------------------------------------------------

function StatsRowSkeleton() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 animate-pulse">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl" />
                    <div className="space-y-2">
                        <div className="h-6 w-8 bg-gray-200 rounded" />
                        <div className="h-2 w-12 bg-gray-100 rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
}

function MediaGridSkeleton() {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 animate-pulse">
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                    <div className="h-8 w-20 bg-gray-200 rounded-lg" />
                    <div className="h-8 w-20 bg-transparent rounded-lg" />
                </div>
                <div className="h-7 w-24 bg-gray-100 rounded-lg" />
            </div>
            <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100">
                        <div className="w-20 h-14 rounded-lg bg-gray-100" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-32 bg-gray-200 rounded" />
                            <div className="h-2 w-20 bg-gray-100 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function PostsSectionSkeleton() {
    return (
        <>
            {/* Achievements skeleton */}
            <div className="relative overflow-hidden rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 border border-amber-100/80 rounded-3xl p-6 animate-pulse">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-amber-200/50 rounded-xl" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-36 bg-gray-200 rounded" />
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                            </div>
                        </div>
                        <div className="h-8 w-16 bg-gray-100 rounded-xl" />
                    </div>
                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="bg-white/70 border border-amber-100/60 rounded-2xl p-4">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-11 h-11 bg-amber-50 rounded-xl" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-40 bg-gray-200 rounded" />
                                        <div className="h-2 w-24 bg-gray-100 rounded" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Experience skeleton */}
            <div className="relative overflow-hidden rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/30 border border-indigo-100/70 rounded-3xl p-6 animate-pulse">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-indigo-200/50 rounded-xl" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-24 bg-gray-200 rounded" />
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                            </div>
                        </div>
                        <div className="h-8 w-16 bg-gray-100 rounded-xl" />
                    </div>
                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="relative pl-12">
                                <div className="absolute left-[11px] top-4">
                                    <div className="w-[18px] h-[18px] bg-gray-200 rounded-full ring-4 ring-gray-100" />
                                </div>
                                <div className="bg-white/70 border border-gray-100 rounded-2xl p-4 space-y-2">
                                    <div className="h-3 w-36 bg-gray-200 rounded" />
                                    <div className="h-2 w-20 bg-gray-100 rounded" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

// ---------------------------------------------------------------------------
// Page (streaming)
// ---------------------------------------------------------------------------

export default async function ProfilePage() {
    const timer = createRouteTimer('dancer/profile');

    // ── Gate: must have profile (auth check) ──
    const profile = await timer.time('getPrivateProfile', () => getPrivateProfile());

    if (!profile) {
        redirect('/login');
    }

    // ── Minimal blocking fetches for the header shell ──
    const [actorId, userStats] = await Promise.all([
        timer.time('getActorIdForUser', () => getActorIdForUser(profile.id)),
        timer.time('getUserStats', () => getUserStats(profile.id)),
    ]);

    const strength = calculateProfileStrength(profile);

    const stats = {
        followers: userStats.followersCount,
        following: userStats.followingCount,
        connections: userStats.connectionsCount,
        profileScore: strength.percentage,
        profileViews: userStats.profileViewsCount,
    };

    // Log header-blocking fetch timings
    timer.finish();

    return (
        <div className="max-w-5xl mx-auto pb-12">
            {/* ── Instant: header + info (already resolved) ── */}
            <ProfileHeader
                profile={profile}
                isOwner={true}
                stats={stats}
            />
            <InfoSection profile={profile} />

            {/* ── Streamed: stats row ── */}
            <Suspense fallback={<StatsRowSkeleton />}>
                <ProfileStatsSection actorId={actorId} />
            </Suspense>

            {/* ── Streamed: media grid ── */}
            <Suspense fallback={<MediaGridSkeleton />}>
                <ProfileMediaSection actorId={actorId} />
            </Suspense>

            <div className="h-6" />

            {/* ── Streamed: achievements + experiences ── */}
            <Suspense fallback={<PostsSectionSkeleton />}>
                <ProfilePostsSection profileId={profile.id} />
            </Suspense>
        </div>
    );
}
