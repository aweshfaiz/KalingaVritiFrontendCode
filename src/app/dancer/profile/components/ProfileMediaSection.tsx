// src/app/dancer/profile/components/ProfileMediaSection.tsx
// Async Server Component — fetches media independently and streams into the page.
// Wrapped in <Suspense> by the parent page.tsx.
//
// NO unstable_cache — getUserMedia calls createClient() which uses cookies().
// React cache() in the data layer handles per-request dedup.

import MediaGrid from './MediaGrid';
import { getUserMedia } from '@/lib/data/profileMedia';
import { timeAsync } from '@/lib/utils/perf';

interface ProfileMediaSectionProps {
    actorId: string | null;
}

export default async function ProfileMediaSection({ actorId }: ProfileMediaSectionProps) {
    const media = actorId
        ? await timeAsync('getUserMedia', () => getUserMedia(actorId))
        : { videos: [], photos: [] };

    return (
        <MediaGrid
            videos={media.videos}
            photos={media.photos}
        />
    );
}
