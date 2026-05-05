/**
 * Profile Details Actions
 * 
 * Server Actions for achievements and experiences CRUD.
 * 
 * @module lib/actions/profileDetails
 */

'use server';

import { z } from 'zod';
import { actionClient, requireUser, ActionError } from './client';
import { revalidatePath } from 'next/cache';

// ============================================================================
// SCHEMAS
// ============================================================================

const achievementSchema = z.object({
    title: z.string().min(1, 'Award name is required').max(200),
    organizedBy: z.string().min(1, 'Organizer is required').max(200),
    year: z.string().regex(/^\d{4}$/, 'Enter a valid 4-digit year'),
    description: z.string().max(200).optional().default(''),
    certificateUrl: z.string().url().nullable().optional().default(null),
});

const achievementIdSchema = z.object({
    id: z.string().uuid('Invalid achievement ID'),
});

const updateAchievementSchema = achievementSchema.extend({
    id: z.string().uuid('Invalid achievement ID'),
});

const experienceSchema = z.object({
    title: z.string().min(1, 'Title is required').max(200),
    role: z.string().min(1, 'Role is required').max(200),
    year: z.string().regex(/^\d{4}$/, 'Enter a valid 4-digit year'),
    description: z.string().max(200).optional().default(''),
});

const experienceIdSchema = z.object({
    id: z.string().uuid('Invalid experience ID'),
});

const updateExperienceSchema = experienceSchema.extend({
    id: z.string().uuid('Invalid experience ID'),
});

// ============================================================================
// ACHIEVEMENTS
// ============================================================================

export const addAchievement = actionClient
    .schema(achievementSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { data, error } = await supabase
            .from('achievements')
            .insert({
                profile_id: user.id,
                title: parsedInput.title,
                organized_by: parsedInput.organizedBy,
                year: parsedInput.year,
                description: parsedInput.description,
                certificate_url: parsedInput.certificateUrl,
            })
            .select('id')
            .single();

        if (error) {
            console.error('[addAchievement]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to add achievement');
        }

        revalidatePath('/dancer/profile');
        return { id: data.id };
    });

export const updateAchievement = actionClient
    .schema(updateAchievementSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { data, error } = await supabase
            .from('achievements')
            .update({
                title: parsedInput.title,
                organized_by: parsedInput.organizedBy,
                year: parsedInput.year,
                description: parsedInput.description,
                certificate_url: parsedInput.certificateUrl,
            })
            .eq('id', parsedInput.id)
            .eq('profile_id', user.id)
            .select('id');

        if (error) {
            console.error('[updateAchievement]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to update achievement');
        }

        if (!data || data.length === 0) {
            throw new ActionError('NOT_FOUND', 'Achievement not found or not owned');
        }

        revalidatePath('/dancer/profile');
        return { success: true };
    });

export const deleteAchievement = actionClient
    .schema(achievementIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { error, data } = await supabase
            .from('achievements')
            .delete()
            .eq('id', parsedInput.id)
            .eq('profile_id', user.id)
            .select('id');

        if (error) {
            console.error('[deleteAchievement]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to delete achievement');
        }

        if (!data || data.length === 0) {
            throw new ActionError('NOT_FOUND', 'Achievement not found or not owned');
        }

        revalidatePath('/dancer/profile');
        return { success: true };
    });

// ============================================================================
// EXPERIENCES
// ============================================================================

export const addExperience = actionClient
    .schema(experienceSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { data, error } = await supabase
            .from('experiences')
            .insert({
                profile_id: user.id,
                title: parsedInput.title,
                role: parsedInput.role,
                year: parsedInput.year,
                description: parsedInput.description,
            })
            .select('id')
            .single();

        if (error) {
            console.error('[addExperience]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to add experience');
        }

        revalidatePath('/dancer/profile');
        return { id: data.id };
    });

export const updateExperience = actionClient
    .schema(updateExperienceSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { data, error } = await supabase
            .from('experiences')
            .update({
                title: parsedInput.title,
                role: parsedInput.role,
                year: parsedInput.year,
                description: parsedInput.description,
            })
            .eq('id', parsedInput.id)
            .eq('profile_id', user.id)
            .select('id');

        if (error) {
            console.error('[updateExperience]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to update experience');
        }

        if (!data || data.length === 0) {
            throw new ActionError('NOT_FOUND', 'Experience not found or not owned');
        }

        revalidatePath('/dancer/profile');
        return { success: true };
    });

export const deleteExperience = actionClient
    .schema(experienceIdSchema)
    .action(async ({ parsedInput }) => {
        const { user, supabase } = await requireUser();

        const { error, data } = await supabase
            .from('experiences')
            .delete()
            .eq('id', parsedInput.id)
            .eq('profile_id', user.id)
            .select('id');

        if (error) {
            console.error('[deleteExperience]', error.message);
            throw new ActionError('INTERNAL_ERROR', 'Failed to delete experience');
        }

        if (!data || data.length === 0) {
            throw new ActionError('NOT_FOUND', 'Experience not found or not owned');
        }

        revalidatePath('/dancer/profile');
        return { success: true };
    });
