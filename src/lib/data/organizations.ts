/**
 * Organizations Data Fetcher
 * 
 * Server-side utilities for fetching organizations.
 * Used by Server Components only.
 * 
 * @module lib/data/organizations
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import {
    OrganizationDTO,
    PaginatedResponse,
    PaginationParams,
    DEFAULT_PAGE_SIZE
} from '@/types/dtos';

/**
 * Fetch suggested organizations (institutions) for discovery
 */
export const getSuggestedOrganizations = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<OrganizationDTO>> => {
    const { limit = 3 } = params;
    const supabase = await createClient();

    // Fetch active, verified organizations
    // In future: exclude those user already follows
    const { data: orgs, error } = await supabase
        .from('organizations')
        .select(`
            id,
            name,
            slug,
            type,
            logo_url,
            cover_url,
            description,
            location,
            is_verified
        `)
        .eq('is_active', true)
        .is('deleted_at', null)
        .order('is_verified', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(limit);

    if (error) {
        console.error('[getSuggestedOrganizations] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!orgs || orgs.length === 0) {
        return { data: [], hasMore: false };
    }

    // Transform to DTOs
    const dtos: OrganizationDTO[] = orgs.map(org => ({
        id: org.id,
        name: org.name,
        slug: org.slug,
        type: org.type as OrganizationDTO['type'],
        logoUrl: org.logo_url,
        coverUrl: org.cover_url,
        description: org.description,
        location: org.location,
        isVerified: org.is_verified ?? false,
    }));

    return {
        data: dtos,
        hasMore: orgs.length >= limit,
    };
});

/**
 * Get organization by slug
 */
export const getOrganizationBySlug = cache(async (slug: string): Promise<OrganizationDTO | null> => {
    const supabase = await createClient();

    const { data: org, error } = await supabase
        .from('organizations')
        .select(`
            id,
            name,
            slug,
            type,
            logo_url,
            cover_url,
            description,
            location,
            is_verified
        `)
        .eq('slug', slug)
        .is('deleted_at', null)
        .single();

    if (error || !org) {
        return null;
    }

    return {
        id: org.id,
        name: org.name,
        slug: org.slug,
        type: org.type as OrganizationDTO['type'],
        logoUrl: org.logo_url,
        coverUrl: org.cover_url,
        description: org.description,
        location: org.location,
        isVerified: org.is_verified ?? false,
    };
});
