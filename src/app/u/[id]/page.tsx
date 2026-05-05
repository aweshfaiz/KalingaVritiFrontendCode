/**
 * Public User Profile Page
 *
 * Route: /u/[id]
 */

import { notFound } from 'next/navigation';
import { getProfile } from '@/lib/services/profiles';
import { getConnectionStatus } from '@/lib/actions/connections';
import { getCurrentUserProfile, getSuggestedProfiles } from '@/lib/data/profile';
import { isFollowing } from '@/lib/services/followers';
import { getUserStats } from '@/lib/data/userStats';
import { getUserAchievements, getUserExperiences } from '@/lib/data/profileDetails';
import { getUserPosts } from '@/lib/data/posts';
import { getUserPublicMemberships } from '@/lib/services/organizations';
import { createClient } from '@/lib/supabase/server';
import ProfileRelationshipCtaGroup from '../components/ProfileRelationshipCtaGroup';
import OrganizationLinks from '../components/OrganizationLinks';

// Imported Components
import ProfileHeader from '../components/ProfileHeader';
import AboutSection from '../components/AboutSection';
import UserSidebar from '../components/UserSidebar';
import TabsSection from '../components/TabsSection';
import ExperienceList, { ExperienceItem } from '../components/ExperienceList';
import AchievementList, { AchievementItem } from '../components/AchievementList';

// Using relative import or assuming location if generic
import GlobalHeader from '@/app/common-feed/components/GlobalHeader';
import { SidebarProvider } from '@/app/components/SidebarContext';

interface PageProps {
    params: Promise<{ id: string }>;
}

function parseSocialLinks(raw: unknown): { key: string; url: string; label: string }[] {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
    const entries: { key: string; url: string; label: string }[] = [];
    for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
        if (typeof value === 'string' && value.length > 0) {
            entries.push({ key: key.toLowerCase(), url: value, label: key });
        }
    }
    return entries;
}

export default async function UserProfilePage({ params }: PageProps) {
    const { id } = await params;
    const supabase = await createClient();
    const [
        profile,
        connectionState,
        currentUser,
        userStats,
        isFollowingUser,
        achievements,
        experiences,
        postsData,
        suggestedProfiles,
        artFormResult,
        userMemberships
    ] = await Promise.all([
        getProfile(id),
        getConnectionStatus(id),
        getCurrentUserProfile(),
        getUserStats(id),
        isFollowing(id),
        getUserAchievements(id),
        getUserExperiences(id),
        getUserPosts(id, { limit: 10 }),
        getSuggestedProfiles(3),
        (supabase as any)
            .from('user_art_forms')
            .select('art_category, art_form, specialization')
            .eq('user_id', id)
            .maybeSingle(),
        getUserPublicMemberships(id),
    ]);


    if (!profile) {
        notFound();
    }

    const isConnected = connectionState.status === 'accepted';
    const isOwnProfile = currentUser?.id === id;

    if (currentUser?.id && !isOwnProfile) {
        const { error: profileViewError } = await supabase
            .rpc('log_profile_view', { target_user_id: id });

        if (profileViewError) {
            console.error('[profileView.log]', profileViewError.message);
        }
    }

    // Format Location
    const locationParts = [profile.city, profile.state, profile.country].filter(Boolean);
    const locationString = locationParts.length > 0 ? locationParts.join(', ') : profile.location;

    // Parse Data for Components
    const socialLinks = parseSocialLinks(profile.social_links);

    const formattedExperiences: ExperienceItem[] = experiences.map(exp => ({
        id: exp.id,
        year: exp.year,
        title: exp.title,
        role: exp.role,
        description: exp.description
    }));

    const formattedAchievements: AchievementItem[] = achievements.map(ach => ({
        id: ach.id,
        title: ach.title,
        organizedBy: ach.organizedBy,
        year: ach.year,
        description: ach.description,
        certificateUrl: ach.certificateUrl
    }));

    const danceForm = (profile as any).dance_form as string | null | undefined;
    const guruName = (profile as any).guru_name as string | null | undefined;
    const lineage = (profile as any).lineage as string | null | undefined;
    const yearsOfExperience = (profile as any).years_of_experience as number | null | undefined;
    const userArtForm = artFormResult?.data as { art_category: string; art_form: string | null; specialization: string | null } | null;
    const artCategory = userArtForm?.art_category ?? null;
    const artForm = userArtForm?.art_form ?? null;
    const specialization = userArtForm?.specialization ?? null;

    return (
        <SidebarProvider>
            <div className="bg-[#f6f3ef] min-h-screen">
                {/* NAVBAR — Same GlobalHeader used in common-feed */}
                <GlobalHeader />

                {/* MAIN CONTAINER — pt-16 offsets the fixed header */}
                <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* LEFT MAIN CONTENT */}
                        <div className="lg:col-span-8 space-y-6">

                                <ProfileHeader
                                    name={profile.display_name}
                                    designation={profile.designation || 'Dancer'}
                                    location={locationString}
                                    followersCount={userStats.followersCount}
                                    followingCount={userStats.followingCount}
                                    connectionsCount={userStats.connectionsCount}
                                    coverUrl={profile.cover_url || undefined}
                                    avatarUrl={profile.avatar_url || undefined}
                                    isOwner={isOwnProfile}
                                    actions={
                                        !isOwnProfile && (
                                            <ProfileRelationshipCtaGroup
                                                targetUserId={id}
                                                viewerUserId={currentUser?.id ?? null}
                                                initialConnectionState={connectionState}
                                                initialIsFollowing={isFollowingUser}
                                            />
                                        )
                                    }
                                />

                            <AboutSection bio={profile.bio} />

                            <TabsSection
                                posts={postsData.data}
                                userId={id}
                            />

                            <ExperienceList experiences={formattedExperiences} />

                            <AchievementList achievements={formattedAchievements} />

                        </div>

                        {/* RIGHT SIDEBAR */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-5">
                                <OrganizationLinks memberships={userMemberships} />
                                <UserSidebar
                                    expertiseLevel={profile.expertise_level}
                                    yearsOfExperience={yearsOfExperience}
                                    specializations={profile.specializations}
                                    danceForm={danceForm}
                                    guruName={guruName}
                                    lineage={lineage}
                                    socialLinks={socialLinks}
                                    artCategory={artCategory}
                                    artForm={artForm}
                                    specialization={specialization}
                                    isConnected={isConnected}
                                    isOwner={isOwnProfile}
                                    organization={profile.organization_name}
                                    workExperience={profile.work_experience}
                                    phone={profile.phone}
                                    email={profile.email}
                                    suggestedProfiles={suggestedProfiles}
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </SidebarProvider>
    );
}

export async function generateMetadata({ params }: PageProps) {
    const { id } = await params;
    const profile = await getProfile(id);
    if (!profile) return { title: 'User Not Found' };
    return {
        title: `${profile.display_name} | Kalinga Vriti`,
        description: profile.bio?.slice(0, 160) || `View ${profile.display_name}'s profile on Kalinga Vriti`,
    };
}


