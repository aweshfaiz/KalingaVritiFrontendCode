/**
 * User Search Data Fetcher
 * 
 * Server-side search for users across the database.
 * Uses ILIKE for case-insensitive pattern matching.
 * 
 * @module lib/data/search
 */

import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';

export interface SearchResult {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    bio: string | null;
    location: string | null;
    isVerified: boolean;
    type: 'user' | 'organization';
}

export interface SearchResults {
    users: SearchResult[];
    totalCount: number;
}

/**
 * Search for users by name.
 * Uses Prefix-Only search (ILIKE 'query%') for performance.
 */
export const searchUsers = cache(async (
    query: string,
    limit: number = 10
): Promise<SearchResults> => {
    // Return empty results for empty or very short queries
    if (!query || query.trim().length < 2) {
        return { users: [], totalCount: 0 };
    }

    const safeLimit = Math.min(limit, 20); // Rate limiting (result capping)
    const supabase = await createClient();
    const searchTerm = `${query.trim()}%`; // Prefix search

    const { data: profiles, error, count } = await supabase
        .from('profiles')
        .select('id, display_name, avatar_url, bio, location, is_verified', { count: 'exact' })
        .eq('is_active', true)
        .is('deleted_at', null)
        .ilike('display_name', searchTerm) // Prefix only, no fuzzy %query%
        .order('is_verified', { ascending: false })
        .order('display_name', { ascending: true })
        .limit(safeLimit);

    if (error) {
        console.error('[searchUsers] Search error:', error);
        return { users: [], totalCount: 0 };
    }

    const users: SearchResult[] = (profiles ?? []).map(p => ({
        id: p.id,
        displayName: p.display_name,
        avatarUrl: p.avatar_url,
        bio: p.bio,
        location: p.location,
        isVerified: p.is_verified ?? false,
        type: 'user' as const,
    }));

    return {
        users,
        totalCount: count ?? users.length,
    };
});

/**
 * Search for organizations by name.
 * Uses Prefix-Only search (ILIKE 'query%').
 */
export const searchOrganizations = cache(async (
    query: string,
    limit: number = 3
): Promise<SearchResult[]> => {
    if (!query || query.trim().length < 2) return [];

    const safeLimit = Math.min(limit, 20);
    const supabase = await createClient();
    const searchTerm = `${query.trim()}%`;

    const { data: orgs, error } = await supabase
        .from('organizations')
        .select('id, name, logo_url, location, is_verified, type')
        .eq('is_active', true)
        .is('deleted_at', null)
        .ilike('name', searchTerm)
        .order('is_verified', { ascending: false })
        .order('name', { ascending: true })
        .limit(safeLimit);

    if (error) {
        console.error('[searchOrganizations] Search error:', error);
        return [];
    }

    return (orgs ?? []).map(org => ({
        id: org.id,
        displayName: org.name,
        avatarUrl: org.logo_url,
        bio: null, // Or description if needed
        location: org.location,
        isVerified: org.is_verified ?? false,
        type: 'organization' as const,
    }));
});

/**
 * Global Search (Users + Organizations)
 * Aggregates results from both sources.
 */
export const globalSearch = cache(async (
    query: string,
    limit: number = 10
): Promise<SearchResults> => {
    if (!query || query.trim().length < 2) {
        return { users: [], totalCount: 0 };
    }

    const safeLimit = Math.min(limit, 20);

    // Run searches in parallel
    const [userResults, orgResults] = await Promise.all([
        searchUsers(query, safeLimit), // Returns SearchResults
        searchOrganizations(query, safeLimit) // Returns SearchResult[]
    ]);

    // specific logic: prioritize orgs if query matches exactly?
    // For now simple concatenation: Users first, then Orgs (or interleaved?)
    // Let's just return combined list.
    const combined = [...userResults.users, ...orgResults];

    return {
        users: combined.slice(0, safeLimit), // Cap total
        totalCount: userResults.totalCount + orgResults.length,
    };
});

/**
 * Global Search Server Action
 * Used by client components (SearchBar).
 */
export async function globalSearchAction(query: string): Promise<SearchResults> {
    'use server';
    return globalSearch(query, 10);
}
