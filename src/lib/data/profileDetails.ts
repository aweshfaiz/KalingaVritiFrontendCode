/**
 * Profile Achievements & Experiences Data Fetcher
 * 
 * Server-side fetcher for user achievements and experiences.
 * 
 * @module lib/data/profileDetails
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';

// ============================================================================
// TYPES
// ============================================================================

export interface AchievementDTO {
    id: string;
    title: string;
    organizedBy: string;
    year: string;
    description: string;
    certificateUrl: string | null;
    createdAt: string;
}

export interface ExperienceDTO {
    id: string;
    title: string;
    role: string;
    year: string;
    description: string;
    createdAt: string;
}

// ============================================================================
// ACHIEVEMENTS
// ============================================================================

export const getUserAchievements = cache(async (
    profileId: string,
): Promise<AchievementDTO[]> => {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('achievements')
        .select('id, title, organized_by, year, description, certificate_url, created_at')
        .eq('profile_id', profileId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[profileDetails.getUserAchievements]', error.message);
        return [];
    }

    return (data ?? []).map(row => ({
        id: row.id,
        title: row.title,
        organizedBy: row.organized_by,
        year: row.year,
        description: row.description ?? '',
        certificateUrl: row.certificate_url,
        createdAt: row.created_at,
    }));
});

// ============================================================================
// EXPERIENCES
// ============================================================================

export const getUserExperiences = cache(async (
    profileId: string,
): Promise<ExperienceDTO[]> => {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('experiences')
        .select('id, title, role, year, description, created_at')
        .eq('profile_id', profileId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[profileDetails.getUserExperiences]', error.message);
        return [];
    }

    return (data ?? []).map(row => ({
        id: row.id,
        title: row.title,
        role: row.role,
        year: row.year,
        description: row.description ?? '',
        createdAt: row.created_at,
    }));
});
