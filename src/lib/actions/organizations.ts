'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

/* =========================
   Validation Schema
========================= */

const createOrgSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(3).max(50).regex(/^[a-z0-9-]+$/),
  type: z.enum([
    'institution',
    'Event organiser',
    'NGO',
    'production house',
  ]),
  size: z.string(),
  description: z.string().max(1000).optional(),
  website: z.string().url().optional().or(z.literal('')),
  location: z.string().max(200).optional(),
  logoUrl: z.string().url().optional().nullable(),
  coverUrl: z.string().url().optional().nullable(),
});

export type CreateOrgFormState = {
  success: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  orgSlug?: string;
};

/* =========================
   CREATE ORGANIZATION
========================= */

export async function createOrganizationAction(
  prevState: CreateOrgFormState | null,
  formData: FormData
): Promise<CreateOrgFormState> {
  const supabase = await createClient();

  /* ---------- AUTH ---------- */

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      error: 'You must be logged in',
    };
  }

  /* ---------- PARSE DATA ---------- */

  const rawData = {
    name: formData.get('name') as string,
    slug: formData.get('slug') as string,
    type: formData.get('type') as string,
    size: formData.get('size') as string,
    description: formData.get('description') as string || undefined,
    website: formData.get('website') as string || undefined,
    location: formData.get('location') as string || undefined,
    logoUrl: (formData.get('logoUrl') as string) || undefined,
    coverUrl: (formData.get('coverUrl') as string) || undefined,
  };

  const parsed = createOrgSchema.safeParse(rawData);

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};

    parsed.error.issues.forEach(issue => {
      const field = issue.path[0] as string;
      if (!fieldErrors[field]) fieldErrors[field] = [];
      fieldErrors[field].push(issue.message);
    });

    return { success: false, fieldErrors };
  }

  const {
    name,
    slug,
    type,
    size,
    description,
    website,
    location,
    logoUrl,
    coverUrl,
  } = parsed.data;

  /* ---------- CHECK SLUG UNIQUENESS ---------- */

  const { data: existing } = await supabase
    .from('organizations')
    .select('id')
    .eq('slug', slug)
    .maybeSingle();

  if (existing) {
    return {
      success: false,
      fieldErrors: {
        slug: ['This URL is already taken'],
      },
    };
  }

  /* ---------- INSERT ORGANIZATION ---------- */

  const { data: org, error: orgError } = await supabase
    .from('organizations')
    .insert({
      name,
      slug,
      type,
      organization_size: size,
      description: description || null,
      website: website || null,
      location: location || null,
      logo_url: logoUrl || null,
      cover_url: coverUrl || null,
      created_by: user.id,
    })
    .select('id, slug')
    .single();

  if (orgError) {
    console.error('[createOrganizationAction]', orgError);
    return {
      success: false,
      error: 'Failed to create organization',
    };
  }
// 
await supabase.from('memberships').insert({
  org_id: org.id,
  user_id: user.id,
  role: 'owner',
  invited_by: user.id,
  accepted_at: new Date().toISOString(),
});
  /* ---------- REVALIDATE ---------- */

  revalidatePath('/common-feed');
  revalidatePath('/PageCreation');

  return {
    success: true,
    orgSlug: `${org.slug}-${org.id}`,
  };
}

/* =========================
   UPDATE ORGANIZATION
========================= */

// export async function updateOrganization(
//   orgId: string,
//   updates: {
//     name?: string;
//     tagline?: string;
//     website?: string;
//     email?: string;
//   }
// ) {
//   const supabase = await createClient();

//   const { data: { user } } =
//     await supabase.auth.getUser();

//   if (!user) {
//     throw new Error('Not authenticated');
//   }

//   const { data: membership } = await supabase
//     .from('memberships')
//     .select('role')
//     .eq('org_id', orgId)
//     .eq('user_id', user.id)
//     .maybeSingle();

//   if (!membership || (membership.role !== 'owner' && membership.role !== 'admin')) {
//     throw new Error('You are not authorized to update this organization');
//   }

//   const { error } = await supabase
//     .from('organizations')
//     .update({
//       name: updates.name,
//       tagline: updates.tagline,
//       website: updates.website,
//       contact_email: updates.email,
//       updated_at: new Date().toISOString(),
//     })
//     .eq('id', orgId);

//   if (error) {
//     console.error('[updateOrganization]', error);
//     throw new Error('Failed to update organization');
//   }

//   // Revalidate org pages
//   const { data: org } = await supabase
//     .from('organizations')
//     .select('slug')
//     .eq('id', orgId)
//     .single();

//   if (org?.slug) {
//     revalidatePath(`/o/${org.slug}-${orgId}`);
//   }
//   revalidatePath('/common-feed');

//   return { success: true };
// }
export async function updateOrganization(
  orgId: string,
  updates: {
    name?: string;
    description?: string;
    website?: string;
  }
) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data: membership } = await supabase
    .from('memberships')
    .select('role')
    .eq('org_id', orgId)
    .eq('user_id', user.id)
    .maybeSingle();

  if (!membership || !['owner', 'admin'].includes(membership.role)) {
    throw new Error('Not authorized');
  }

  const { error } = await supabase
    .from('organizations')
    .update({
      name: updates.name,
      description: updates.description,
      website: updates.website,
      updated_at: new Date().toISOString(),
    })
    .eq('id', orgId);

  if (error) {
    console.error('[updateOrganization]', error);
    throw new Error('Failed to update organization');
  }

  const { data: org } = await supabase
    .from('organizations')
    .select('slug')
    .eq('id', orgId)
    .single();

  if (org?.slug) {
    revalidatePath(`/o/${org.slug}-${orgId}`);
  }

  revalidatePath('/common-feed');

  return { success: true };
}