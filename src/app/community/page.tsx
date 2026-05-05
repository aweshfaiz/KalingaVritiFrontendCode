import CommunityHero from './components/CommunityHero';
import FeedPreview from './components/FeedPreview';
import ValueProps from './components/ValueProps';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Community | Kalinga Vriti',
    description: 'Join the global community of Odissi dancers, experts, and enthusiasts.',
};

export default async function CommunityPage() {
    // Removed Supabase user check
    const isLoggedIn = false;
    // TODO: In Phase 2, fetch real membership status from DB
    // const isMember = user ? await getMembershipStatus(user.id) : false;
    const isMember = false;

    return (
        <main className="min-h-screen bg-gray-50 pb-20">
            <CommunityHero
                isLoggedIn={isLoggedIn}
                isMember={isMember}
            />

            <FeedPreview isMember={isMember} />

            <ValueProps />
        </main>
    );
}
