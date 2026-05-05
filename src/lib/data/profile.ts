/**
 * Current User Profile Fetcher
 * 
 * Server-side utility to get the authenticated user's profile data.
 * Use this in Server Components or Server Actions.
 * 
 * @module lib/data/profile
 */

import 'server-only';

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import { CurrentUserProfile, SuggestedProfile } from '@/lib/utils/profile';
import type { PublicProfileDTO, PrivateProfileDTO } from '@/types/dtos';

// Re-export types and utils for convenience
export type { CurrentUserProfile, SuggestedProfile };
export type { PublicProfileDTO, PrivateProfileDTO };
export { getInitials } from '@/lib/utils/profile';

/**
 * Get the current authenticated user's profile.
 * Returns null if not authenticated or profile doesn't exist.
 * 
 * Cached per request to avoid duplicate DB calls.
 */
export const getCurrentUserProfile = cache(async (): Promise<CurrentUserProfile | null> => {
    const supabase = await createClient();

    // Get auth user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return null;
    }

    // Fetch profile from profiles table
    // Note: cover_url may not exist in DB yet - handle gracefully
    const [profileResult, artFormResult] = await Promise.all([
        (supabase as any)
            .from('profiles')
            .select('id, display_name, email, avatar_url, cover_url, bio, designation, location, organization_name, work_experience, city, state, country, is_verified, guru_name, lineage, years_of_experience, expertise_level, dance_form, specializations, user_type')
            .eq('id', user.id)
            .single(),
        (supabase as any)
            .from('user_art_forms')
            .select('art_category, art_form, specialization, practice_start_date, practice_end_date')
            .eq('user_id', user.id)
            .maybeSingle(),
    ]);

    const { data: profile, error: profileError } = profileResult as any;
    const artForm = artFormResult?.data as { art_category: string; art_form: string | null; specialization: string | null; practice_start_date: string | null; practice_end_date: string | null } | null;

    if (profileError || !profile) {
        return {
            id: user.id,
            displayName: user.user_metadata?.display_name || 'User',
            email: user.email || null,
            avatarUrl: user.user_metadata?.avatar_url || null,
            coverUrl: null,
            bio: null,
            designation: null,
            location: null,
            organizationName: null,
            workExperience: null,
            city: null,
            state: null,
            country: null,
            isVerified: false,
            guruName: null,
            lineage: null,
            yearsOfExperience: null,
            expertiseLevel: null,
            danceForm: null,
            artCategory: artForm?.art_category ?? null,
            artForm: artForm?.art_form ?? null,
            specialization: artForm?.specialization ?? null,
            practiceStartDate: artForm?.practice_start_date ?? null,
            practiceEndDate: artForm?.practice_end_date ?? null,
            specializations: [],
            userType: 'normal',
        };
    }

    return {
        id: profile.id,
        displayName: profile.display_name,
        email: profile.email,
        avatarUrl: profile.avatar_url,
        coverUrl: profile.cover_url ?? null,
        bio: profile.bio,
        designation: profile.designation ?? null,
        location: profile.location,
        organizationName: profile.organization_name ?? null,
        workExperience: profile.work_experience ?? null,
        city: profile.city ?? null,
        state: profile.state ?? null,
        country: profile.country ?? null,
        isVerified: profile.is_verified,
        guruName: profile.guru_name ?? null,
        lineage: profile.lineage ?? null,
        yearsOfExperience: profile.years_of_experience ?? null,
        expertiseLevel: profile.expertise_level ?? null,
        danceForm: profile.dance_form ?? null,
        artCategory: artForm?.art_category ?? null,
        artForm: artForm?.art_form ?? null,
        specialization: artForm?.specialization ?? null,
        practiceStartDate: artForm?.practice_start_date ?? null,
        practiceEndDate: artForm?.practice_end_date ?? null,
        specializations: profile.specializations ?? [],
        userType: (profile.user_type === 'dancer' ? 'dancer' : 'normal'),
    };
});

/**
 * Get suggested profiles for connection discovery.
 */
export const getSuggestedProfiles = cache(async (limit: number = 3): Promise<SuggestedProfile[]> => {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id;

    let query = supabase
        .from('profiles')
        .select('id, display_name, avatar_url, bio, location, is_verified')
        .eq('is_active', true)
        .is('deleted_at', null)
        .limit(limit);

    if (userId) {
        query = query.neq('id', userId);
    }

    const { data: profiles, error } = await query;

    if (error || !profiles) {
        return [];
    }

    return profiles.map(p => ({
        id: p.id,
        displayName: p.display_name,
        avatarUrl: p.avatar_url,
        bio: p.bio,
        location: p.location,
        isVerified: p.is_verified ?? false,
    }));
});

/**
 * Get a user's public profile by ID.
 * Used for viewing other users' profiles.
 * Includes ONLY public fields (BaseProfileDTO).
 */
export const getPublicProfile = cache(async (userId: string): Promise<PublicProfileDTO | null> => {
    const supabase = await createClient();

    const { data: profile, error } = await supabase
        .from('profiles')
        .select(`
            id,
            display_name,
            avatar_url,
            cover_url,
            bio,
            designation,
            is_verified,
            is_active
        `)
        .eq('id', userId)
        .eq('is_active', true)
        .is('deleted_at', null)
        .single();

    if (error || !profile) {
        return null;
    }

    return {
        id: profile.id,
        displayName: profile.display_name,
        avatarUrl: profile.avatar_url,
        coverUrl: (profile as any).cover_url ?? null,
        bio: profile.bio,
        designation: profile.designation ?? null,
        isVerified: profile.is_verified ?? false,
        expertiseLevel: null,
        yearsOfExperience: null,
        specializations: [],
        socialLinks: {},
    };
});

/**
 * Get the current authenticated user's private profile.
 * Includes all editable fields for the Settings page.
 * Returns null if not authenticated.
 */
export const getPrivateProfile = cache(async (): Promise<PrivateProfileDTO | null> => {
    const supabase = await createClient();

    // Get auth user first
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user || !user.email) {
        return null;
    }

    // Fetch profile with all editable fields
    const [profileResult, artFormResult] = await Promise.all([
        (supabase as any)
            .from('profiles')
            .select(`
                id,
                display_name,
                email,
                phone,
                avatar_url,
                cover_url,
                bio,
                designation,
                location,
                organization_name,
                work_experience,
                city,
                state,
                country,
                is_verified,
                is_active,
                created_at,
                updated_at,
                dance_form,
                guru_name,
                lineage,
                years_of_experience,
                expertise_level,
                specializations,
                user_type
            `)
            .eq('id', user.id)
            .single(),
        (supabase as any)
            .from('user_art_forms')
            .select('art_category, art_form, specialization, practice_start_date, practice_end_date')
            .eq('user_id', user.id)
            .maybeSingle(),
    ]);

    const { data: profile, error: profileError } = profileResult as any;
    const userArtForm = artFormResult?.data as { art_category: string; art_form: string | null; specialization: string | null; practice_start_date: string | null; practice_end_date: string | null } | null;

    if (profileError || !profile) {
        return {
            id: user.id,
            displayName: user.user_metadata?.display_name || 'User',
            avatarUrl: user.user_metadata?.avatar_url || null,
            coverUrl: null,
            bio: null,
            isVerified: false,
            designation: null,
            expertiseLevel: null,
            yearsOfExperience: null,
            specializations: [],
            socialLinks: {},
            email: user.email,
            phone: user.phone || null,
            location: null,
            organizationName: null,
            workExperience: null,
            city: null,
            state: null,
            country: null,
            danceForm: null,
            artCategory: userArtForm?.art_category ?? null,
            artForm: userArtForm?.art_form ?? null,
            specialization: userArtForm?.specialization ?? null,
            practiceStartDate: userArtForm?.practice_start_date ?? null,
            practiceEndDate: userArtForm?.practice_end_date ?? null,
            guruName: null,
            lineage: null,
            userType: 'normal',
            settings: {},
            isActive: true,
            createdAt: user.created_at,
            updatedAt: user.created_at,
        };
    }

    return {
        id: profile.id,
        displayName: profile.display_name,
        avatarUrl: profile.avatar_url,
        coverUrl: profile.cover_url ?? null,
        bio: profile.bio,
        designation: profile.designation ?? null,
        isVerified: profile.is_verified ?? false,
        expertiseLevel: profile.expertise_level ?? null,
        yearsOfExperience: profile.years_of_experience ?? null,
        specializations: profile.specializations ?? [],
        socialLinks: {},
        email: user.email,
        phone: profile.phone || user.phone || null,
        location: profile.location,
        organizationName: profile.organization_name ?? null,
        workExperience: profile.work_experience ?? null,
        city: profile.city ?? null,
        state: profile.state ?? null,
        country: profile.country ?? null,
        danceForm: profile.dance_form ?? null,
        artCategory: userArtForm?.art_category ?? null,
        artForm: userArtForm?.art_form ?? null,
        specialization: userArtForm?.specialization ?? null,
        practiceStartDate: userArtForm?.practice_start_date ?? null,
        practiceEndDate: userArtForm?.practice_end_date ?? null,
        guruName: profile.guru_name ?? null,
        lineage: profile.lineage ?? null,
        userType: (profile.user_type === 'dancer' ? 'dancer' : 'normal'),
        settings: {},
        isActive: profile.is_active ?? true,
        createdAt: profile.created_at,
        updatedAt: profile.updated_at,
    };
});
