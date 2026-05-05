import { z } from 'zod';

// ========================================
// INPUT VALIDATION SCHEMAS
// ========================================

// Auth
export const signUpSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    displayName: z.string().min(1, 'Display name is required').max(100),
});

export const signInSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

// Profiles
export const updateProfileSchema = z.object({
    display_name: z.string().min(1).max(100).optional(),
    phone: z.string().max(20).optional(),
    bio: z.string().max(1000).optional(),
    designation: z.string().max(150).optional(),
    location: z.string().max(200).optional(),
    organization_name: z.string().max(200).optional(),
    work_experience: z.string().max(100).optional(),
    city: z.string().max(120).optional(),
    state: z.string().max(120).optional(),
    country: z.string().max(120).optional(),
    avatar_url: z.string().url().optional().nullable(),
    expertise_level: z.enum(['beginner', 'intermediate', 'advanced', 'professional']).optional(),
    years_of_experience: z.number().int().min(0).max(80).optional(),
    specializations: z.array(z.string()).optional(),
    social_links: z.record(z.string(), z.string().url()).optional(),
});

// Connections
export const connectionIdSchema = z.object({
    connectionId: z.string().uuid('Invalid connection ID'),
});

export const userIdSchema = z.object({
    userId: z.string().uuid('Invalid user ID'),
});

// Messages
export const sendMessageSchema = z.object({
    conversationId: z.string().uuid('Invalid conversation ID'),
    content: z.string().min(1, 'Message cannot be empty').max(5000),
});

// Organizations
export const createOrgSchema = z.object({
    name: z.string().min(2).max(200),
    slug: z.string().min(2).max(50).regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
    type: z.enum([
      'institution',
      'Event organiser',
      'NGO',
      'production house',
    ]),
    description: z.string().max(2000).optional(),
});

export const updateOrgSchema = createOrgSchema.partial();

// Opportunities
export const createOpportunitySchema = z.object({
    title: z.string().min(5).max(200),
    description: z.string().min(20).max(5000),
    type: z.enum(['performance', 'workshop', 'audition', 'collaboration', 'teaching']),
    org_id: z.string().uuid(),
    location: z.string().max(200).optional(),
    compensation_type: z.enum(['paid', 'stipend', 'unpaid', 'negotiable']).optional(),
    starts_at: z.string().datetime().optional(),
    ends_at: z.string().datetime().optional(),
    deadline: z.string().datetime().optional(),
    visibility: z.enum(['public', 'invite_only', 'private']).default('public'),
});

// Posts
export const createPostSchema = z.object({
    content: z.string().min(1).max(5000),
    type: z.enum(['photo', 'video', 'thought']).default('thought'),
    media_urls: z.array(z.string().url()).max(10).optional(),
    visibility: z.enum(['public', 'connections', 'private']).default('public'),
});

// ========================================
// TYPE EXPORTS
// ========================================

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type CreateOrgInput = z.infer<typeof createOrgSchema>;
export type UpdateOrgInput = z.infer<typeof updateOrgSchema>;
export type CreateOpportunityInput = z.infer<typeof createOpportunitySchema>;
export type CreatePostInput = z.infer<typeof createPostSchema>;
