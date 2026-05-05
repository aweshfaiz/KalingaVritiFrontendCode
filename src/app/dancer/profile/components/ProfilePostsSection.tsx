// src/app/dancer/profile/components/ProfilePostsSection.tsx
// Async Server Component — fetches achievements + experiences independently and streams into the page.
// Wrapped in <Suspense> by the parent page.tsx.
//
// NO unstable_cache — getUserAchievements/getUserExperiences call createClient()
// which uses cookies(). React cache() in the data layer handles per-request dedup.

import AchievementsList from './AchievementsList';
import ExperienceTimeline from './ExperienceTimeline';
import { getUserAchievements, getUserExperiences } from '@/lib/data/profileDetails';
import { timeAsync } from '@/lib/utils/perf';

interface ProfilePostsSectionProps {
    profileId: string;
}

export default async function ProfilePostsSection({ profileId }: ProfilePostsSectionProps) {
    // Fan out achievements + experiences in parallel within this section
    const [achievements, experiences] = await Promise.all([
        timeAsync('getUserAchievements', () => getUserAchievements(profileId)),
        timeAsync('getUserExperiences', () => getUserExperiences(profileId)),
    ]);

    return (
        <>
            <AchievementsList initialAchievements={achievements} />
            <ExperienceTimeline initialExperiences={experiences} />
        </>
    );
}
