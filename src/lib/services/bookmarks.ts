/**
 * Bookmarks Service
 * 
 * Server-side bookmarks and event interests data access.
 * RLS enforces access control automatically.
 * 
 * @module lib/services/bookmarks
 */

import { createClient } from '@/lib/supabase/server';

// Types
interface Bookmark {
    id: string;
    user_id: string;
    post_id: string | null;
    opportunity_id: string | null;
    created_at: string;
}

interface EventInterest {
    id: string;
    user_id: string;
    opportunity_id: string;
    is_interested: boolean;
    is_attending: boolean;
    notes: string | null;
    created_at: string;
}

// ============================================================================
// BOOKMARKS
// ============================================================================

/**
 * Get all bookmarks for current user
 */
export async function getBookmarks(): Promise<Bookmark[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('bookmarks')
        .select(`
            *,
            post:posts(id, type, content, thumbnail_url, author:actors(user:profiles(display_name))),
            opportunity:opportunities(id, title, org:organizations(name))
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[bookmarks.getBookmarks]', error.message);
        return [];
    }

    return data ?? [];
}

/**
 * Bookmark a post
 */
export async function bookmarkPost(postId: string): Promise<Bookmark | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[bookmarks.bookmarkPost] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('bookmarks')
        .insert({
            user_id: user.id,
            post_id: postId,
        })
        .select()
        .single();

    if (error) {
        console.error('[bookmarks.bookmarkPost]', error.message);
        return null;
    }

    return data;
}

/**
 * Bookmark an opportunity
 */
export async function bookmarkOpportunity(opportunityId: string): Promise<Bookmark | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[bookmarks.bookmarkOpportunity] No authenticated user');
        return null;
    }

    const { data, error } = await supabase
        .from('bookmarks')
        .insert({
            user_id: user.id,
            opportunity_id: opportunityId,
        })
        .select()
        .single();

    if (error) {
        console.error('[bookmarks.bookmarkOpportunity]', error.message);
        return null;
    }

    return data;
}

/**
 * Remove bookmark
 */
export async function removeBookmark(bookmarkId: string): Promise<boolean> {
    const supabase = await createClient();

    const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', bookmarkId);

    if (error) {
        console.error('[bookmarks.removeBookmark]', error.message);
        return false;
    }

    return true;
}

/**
 * Check if post is bookmarked
 */
export async function isPostBookmarked(postId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data } = await supabase
        .from('bookmarks')
        .select('id')
        .eq('user_id', user.id)
        .eq('post_id', postId)
        .single();

    return !!data;
}

/**
 * Check if opportunity is bookmarked
 */
export async function isOpportunityBookmarked(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data } = await supabase
        .from('bookmarks')
        .select('id')
        .eq('user_id', user.id)
        .eq('opportunity_id', opportunityId)
        .single();

    return !!data;
}

// ============================================================================
// EVENT INTERESTS
// ============================================================================

/**
 * Mark interest in an opportunity/event
 */
export async function markInterested(opportunityId: string): Promise<EventInterest | null> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.error('[bookmarks.markInterested] No authenticated user');
        return null;
    }

    // Upsert to handle toggle
    const { data: existing } = await supabase
        .from('event_interests')
        .select('id, is_interested')
        .eq('user_id', user.id)
        .eq('opportunity_id', opportunityId)
        .single();

    if (existing) {
        // Toggle interest
        const { data, error } = await supabase
            .from('event_interests')
            .update({ is_interested: !existing.is_interested })
            .eq('id', existing.id)
            .select()
            .single();

        if (error) {
            console.error('[bookmarks.markInterested]', error.message);
            return null;
        }
        return data;
    }

    // Create new interest
    const { data, error } = await supabase
        .from('event_interests')
        .insert({
            user_id: user.id,
            opportunity_id: opportunityId,
            is_interested: true,
        })
        .select()
        .single();

    if (error) {
        console.error('[bookmarks.markInterested]', error.message);
        return null;
    }

    return data;
}

/**
 * Mark attendance at an event
 */
export async function markAttending(opportunityId: string, attending: boolean): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { error } = await supabase
        .from('event_interests')
        .upsert({
            user_id: user.id,
            opportunity_id: opportunityId,
            is_attending: attending,
            is_interested: true,
        }, {
            onConflict: 'user_id,opportunity_id',
        });

    if (error) {
        console.error('[bookmarks.markAttending]', error.message);
        return false;
    }

    return true;
}

/**
 * Check if user is interested in an opportunity
 */
export async function isInterestedIn(opportunityId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return false;

    const { data } = await supabase
        .from('event_interests')
        .select('is_interested')
        .eq('user_id', user.id)
        .eq('opportunity_id', opportunityId)
        .single();

    return data?.is_interested ?? false;
}

/**
 * Get all events user is interested in
 */
export async function getInterestedEvents(): Promise<EventInterest[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('event_interests')
        .select(`
            *,
            opportunity:opportunities(id, title, type, deadline, location, org:organizations(name, logo_url))
        `)
        .eq('user_id', user.id)
        .eq('is_interested', true);

    if (error) {
        console.error('[bookmarks.getInterestedEvents]', error.message);
        return [];
    }

    return data ?? [];
}
