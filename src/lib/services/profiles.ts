/**
 * Profiles Service
 * 
 * Server-side profile data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/profiles
 */

import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

type Profile = Database['public']['Tables']['profiles']['Row'];
type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

/**
 * Get profile by ID
 */
export async function getProfile(userId: string): Promise<Profile | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

    if (error) {
        console.error('[profiles.getProfile]', error.message);
        return null;
    }

    return data;
}

/**
 * Get profile with email (uses view)
 */
export async function getProfileWithEmail(userId: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles_with_email')
        .select('*')
        .eq('id', userId)
        .single();

    if (error) {
        console.error('[profiles.getProfileWithEmail]', error.message);
        return null;
    }

    return data;
}

/**
 * Update current user's profile
 */
export async function updateProfile(updates: ProfileUpdate): Promise<Profile | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[profiles.updateProfile] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

    if (error) {
        console.error('[profiles.updateProfile]', error.message);
        return null;
    }

    return data;
}

/**
 * Search profiles by name or location
 * Uses safe parameterized queries to prevent SQL injection
 */
export async function searchProfiles(query: string, limit = 20): Promise<Profile[]> {
    const supabase = await createClient();

    // Sanitize input: remove dangerous characters, limit length
    const sanitizedQuery = query
        .replace(/[%_\\]/g, '') // Remove SQL wildcards and escape chars
        .slice(0, 100); // Limit query length

    if (!sanitizedQuery.trim()) {
        return [];
    }

    // Use safe ilike with escaped parameter - Supabase handles parameterization
    const searchPattern = `%${sanitizedQuery}%`;
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .ilike('display_name', searchPattern)
        .limit(Math.min(limit, 50));

    if (error) {
        console.error('[profiles.searchProfiles]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get profiles by specialization
 */
export async function getProfilesBySpecialization(
    specialization: string,
    limit = 20
): Promise<Profile[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .contains('specializations', [specialization])
        .limit(limit);

    if (error) {
        console.error('[profiles.getProfilesBySpecialization]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Get current user's actor
 */
export async function getCurrentUserActor() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data, error } = await supabase
        .from('actors')
        .select('*')
        .eq('user_id', user.id)
        .single();

    if (error) {
        console.error('[profiles.getCurrentUserActor]', error.message);
        return null;
    }

    return data;
}
