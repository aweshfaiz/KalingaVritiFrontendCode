/**
 * Profile Server Actions
 * 
 * Server-side mutations for profile data.
 * @module lib/actions/profile
 */
'use server';

import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

// Input validation schema
const UpdateAccountSettingsSchema = z.object({
    displayName: z.string().min(1, 'Name is required').max(100),
    phone: z.string().max(20).optional(),
    designation: z.string().max(150).optional(),
    location: z.string().max(200).optional(),
    organizationName: z.string().max(200).optional(),
    workExperience: z.string().max(100).optional(),
    city: z.string().max(120).optional(),
    state: z.string().max(120).optional(),
    country: z.string().max(120).optional(),
});

export type UpdateAccountSettingsInput = z.infer<typeof UpdateAccountSettingsSchema>;

export interface ActionResult {
    success: boolean;
    error?: string;
}

/**
 * Update the current user's account settings.
 * Only updates display_name, phone, and location.
 */
export async function updateAccountSettings(
    input: UpdateAccountSettingsInput
): Promise<ActionResult> {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    // Validate input
    const parseResult = UpdateAccountSettingsSchema.safeParse(input);
    if (!parseResult.success) {
        return {
            success: false,
            error: parseResult.error.issues[0]?.message || 'Invalid input'
        };
    }

    const { displayName, phone, location, designation, organizationName, workExperience, city, state, country } = parseResult.data;

    // Update profile
    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            display_name: displayName,
            phone: phone || null,
            designation: designation || null,
            location: location || null,
            organization_name: organizationName || null,
            work_experience: workExperience || null,
            city: city || null,
            state: state || null,
            country: country || null,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateAccountSettings] Update error:', updateError);
        return { success: false, error: 'Failed to update profile' };
    }

    return { success: true };
}

/**
 * Update user bio
 */
export async function updateBio(bio: string): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    if (bio.length > 500) {
        return { success: false, error: 'Bio must be 500 characters or less' };
    }

    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            bio,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateBio] Update error:', updateError);
        return { success: false, error: 'Failed to update bio' };
    }

    return { success: true };
}

/**
 * Update profile avatar URL
 */
export async function updateProfileImage(avatarUrl: string): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            avatar_url: avatarUrl,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateProfileImage] Update error:', updateError);
        return { success: false, error: 'Failed to update profile image' };
    }

    return { success: true };
}

/**
 * Update profile cover/banner URL
 */
export async function updateCoverImage(coverUrl: string): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            cover_url: coverUrl,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateCoverImage] Update error:', updateError);
        return { success: false, error: 'Failed to update cover image' };
    }

    return { success: true };
}

// Input validation schema for artistic background
const UpdateArtisticBackgroundSchema = z.object({
    danceForm: z.string().max(100).optional(),
    guruName: z.string().max(200).optional(),
    lineage: z.string().max(200).optional(),
    yearsOfExperience: z.coerce.number().min(0).max(100).optional(),
    city: z.string().max(120).optional(),
    state: z.string().max(120).optional(),
    country: z.string().max(120).optional(),
});

export type UpdateArtisticBackgroundInput = z.infer<typeof UpdateArtisticBackgroundSchema>;

/**
 * Update user's artistic background information
 */
export async function updateArtisticBackground(
    input: UpdateArtisticBackgroundInput
): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    const parseResult = UpdateArtisticBackgroundSchema.safeParse(input);
    if (!parseResult.success) {
        return {
            success: false,
            error: parseResult.error.issues[0]?.message || 'Invalid input'
        };
    }

    const { danceForm, guruName, lineage, yearsOfExperience, city, state, country } = parseResult.data;

    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            dance_form: danceForm || null,
            guru_name: guruName || null,
            lineage: lineage || null,
            years_of_experience: yearsOfExperience ?? null,
            city: city || null,
            state: state || null,
            country: country || null,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateArtisticBackground] Update error:', updateError);
        return { success: false, error: 'Failed to update artistic background' };
    }

    return { success: true };
}

/**
 * Update user's specializations
 */
export async function updateSpecializations(
    specializations: string[]
): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    // Validate: max 20 specializations, each max 50 chars
    if (specializations.length > 20) {
        return { success: false, error: 'Maximum 20 specializations allowed' };
    }

    const cleanedSpecs = specializations
        .map(s => s.trim())
        .filter(s => s.length > 0 && s.length <= 50);

    const { error: updateError } = await supabase
        .from('profiles')
        .update({
            specializations: cleanedSpecs,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (updateError) {
        console.error('[updateSpecializations] Update error:', updateError);
        return { success: false, error: 'Failed to update specializations' };
    }

    return { success: true };
}

// Input validation schema for user art form
const UpsertUserArtFormSchema = z.object({
    artCategory: z.string().min(1, 'Art category is required').max(50),
    artForm: z.string().max(200).optional(),
    specialization: z.string().max(200).optional(),
    practiceStartDate: z.string().max(10).optional(),
    practiceEndDate: z.string().max(10).optional(),
});

export type UpsertUserArtFormInput = z.infer<typeof UpsertUserArtFormSchema>;

/**
 * Upsert the user's selected art category, form, specialization, and practice dates.
 * Uses ON CONFLICT(user_id) to ensure one row per user.
 */
export async function upsertUserArtForm(
    input: UpsertUserArtFormInput
): Promise<ActionResult> {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return { success: false, error: 'Not authenticated' };
    }

    const parseResult = UpsertUserArtFormSchema.safeParse(input);
    if (!parseResult.success) {
        return {
            success: false,
            error: parseResult.error.issues[0]?.message || 'Invalid input'
        };
    }

    const { artCategory, artForm, specialization, practiceStartDate, practiceEndDate } = parseResult.data;

    const { error: upsertError } = await (supabase as any)
        .from('user_art_forms')
        .upsert(
            {
                user_id: user.id,
                art_category: artCategory,
                art_form: artForm || null,
                specialization: specialization || null,
                practice_start_date: practiceStartDate || null,
                practice_end_date: practiceEndDate || null,
                updated_at: new Date().toISOString(),
            },
            { onConflict: 'user_id' }
        );

    if (upsertError) {
        console.error('[upsertUserArtForm] Upsert error:', upsertError);
        return { success: false, error: 'Failed to save art form' };
    }

    return { success: true };
}
