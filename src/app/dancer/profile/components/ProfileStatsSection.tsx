// src/app/dancer/profile/components/ProfileStatsSection.tsx
// Async Server Component — fetches stats independently and streams into the page.
// Wrapped in <Suspense> by the parent page.tsx.
//
// NO unstable_cache — getUserPostCounts calls createClient() which uses cookies().
// React cache() in the data layer handles per-request dedup.

import StatsRow from './StatsRow';
import { getUserPostCounts } from '@/lib/data/profileMedia';
import { timeAsync } from '@/lib/utils/perf';

interface ProfileStatsSectionProps {
    actorId: string | null;
}

export default async function ProfileStatsSection({ actorId }: ProfileStatsSectionProps) {
    const postCounts = actorId
        ? await timeAsync('getUserPostCounts', () => getUserPostCounts(actorId))
        : { videoCount: 0, photoCount: 0 };

    return (
        <StatsRow
            videoCount={postCounts.videoCount}
            photoCount={postCounts.photoCount}
        />
    );
}
