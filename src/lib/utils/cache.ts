/**
 * Cache Constants
 *
 * Revalidation tier constants for reference. These were previously used
 * with unstable_cache, but that pattern is unsafe for any function that
 * transitively calls cookies() (which includes all Supabase server functions).
 *
 * These constants are kept for documentation and for use in contexts where
 * cross-request caching IS safe (e.g. fetch() with next.revalidate, or
 * future cache APIs that don't conflict with dynamic functions).
 *
 * Tiers:
 *   profile:  60s  — stable, rarely changes
 *   stats:    15s  — moderate churn (followers/connections)
 *   media:   120s  — very stable once uploaded
 *   posts:    10s  — frequently changing feed content
 *
 * @module lib/utils/cache
 */

/** Revalidation windows (seconds) */
export const REVALIDATE = {
    profile: 60,
    stats: 15,
    media: 120,
    posts: 10,
} as const;

// NOTE: The cachedFn() helper that previously lived here has been REMOVED.
// It wrapped unstable_cache() around arbitrary async functions, which is
// illegal when those functions transitively call cookies(), headers(), or
// createClient() (Supabase server). All Supabase-based fetchers must be
// called directly from Server Components without cross-request caching.
//
// For per-request dedup, use React cache() in the data layer instead.
