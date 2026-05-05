/**
 * Opportunities & Events Data Fetcher
 * 
 * Server-side utilities for fetching opportunities and events.
 * Used by Server Components only.
 * 
 * @module lib/data/opportunities
 */

import { createClient } from '@/lib/supabase/server';
import { cache } from 'react';
import {
    OpportunityDTO,
    PaginatedResponse,
    PaginationParams,
    DEFAULT_PAGE_SIZE
} from '@/types/dtos';

/**
 * Fetch trending/upcoming events (opportunities of type that are events)
 */
export const getTrendingEvents = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<OpportunityDTO>> => {
    const { limit = 5 } = params;
    const supabase = await createClient();

    const now = new Date().toISOString();

    // Fetch published opportunities that are performance/workshop type
    // and have a future start date
    const { data: opportunities, error } = await supabase
        .from('opportunities')
        .select(`
            id,
            title,
            description,
            type,
            status,
            location,
            is_remote,
            start_date,
            end_date,
            application_deadline,
            cover_image,
            organizations!opportunities_org_id_fkey (
                id,
                name,
                logo_url
            )
        `)
        .eq('status', 'published')
        .in('type', ['performance', 'workshop'])
        .gte('start_date', now)
        .order('start_date', { ascending: true })
        .limit(limit);

    if (error) {
        console.error('[getTrendingEvents] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!opportunities || opportunities.length === 0) {
        return { data: [], hasMore: false };
    }

    // Transform to DTOs
    const dtos: OpportunityDTO[] = opportunities.map(opp => {
        const org = opp.organizations as any;

        return {
            id: opp.id,
            title: opp.title,
            description: opp.description,
            type: opp.type as OpportunityDTO['type'],
            status: opp.status as OpportunityDTO['status'],
            location: opp.location,
            isRemote: opp.is_remote ?? false,
            startDate: opp.start_date,
            endDate: opp.end_date,
            applicationDeadline: opp.application_deadline,
            coverImage: opp.cover_image,
            organization: {
                id: org?.id ?? '',
                name: org?.name ?? 'Unknown Organization',
                logoUrl: org?.logo_url ?? null,
            },
        };
    });

    return {
        data: dtos,
        hasMore: opportunities.length >= limit,
    };
});

/**
 * Fetch all published opportunities with pagination
 */
export const getOpportunities = cache(async (
    params: PaginationParams = {}
): Promise<PaginatedResponse<OpportunityDTO>> => {
    const { limit = DEFAULT_PAGE_SIZE, offset = 0 } = params;
    const supabase = await createClient();

    const { data: opportunities, error } = await supabase
        .from('opportunities')
        .select(`
            id,
            title,
            description,
            type,
            status,
            location,
            is_remote,
            start_date,
            end_date,
            application_deadline,
            cover_image,
            organizations!opportunities_org_id_fkey (
                id,
                name,
                logo_url
            )
        `)
        .eq('status', 'published')
        .order('created_at', { ascending: false })
        .range(offset, offset + limit);

    if (error) {
        console.error('[getOpportunities] Query error:', error);
        return { data: [], hasMore: false };
    }

    if (!opportunities || opportunities.length === 0) {
        return { data: [], hasMore: false };
    }

    // Transform to DTOs
    const dtos: OpportunityDTO[] = opportunities.map(opp => {
        const org = opp.organizations as any;

        return {
            id: opp.id,
            title: opp.title,
            description: opp.description,
            type: opp.type as OpportunityDTO['type'],
            status: opp.status as OpportunityDTO['status'],
            location: opp.location,
            isRemote: opp.is_remote ?? false,
            startDate: opp.start_date,
            endDate: opp.end_date,
            applicationDeadline: opp.application_deadline,
            coverImage: opp.cover_image,
            organization: {
                id: org?.id ?? '',
                name: org?.name ?? 'Unknown Organization',
                logoUrl: org?.logo_url ?? null,
            },
        };
    });

    return {
        data: dtos,
        hasMore: opportunities.length > limit,
    };
});
