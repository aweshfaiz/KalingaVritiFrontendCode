/**
 * Server-side Performance Observability
 *
 * Provides timing instrumentation for data fetches and route rendering.
 * Logs duration per fetch, total route time, and identifies the slowest dependency.
 *
 * Usage:
 *   const timer = createRouteTimer('dancer-profile');
 *   const data = await timer.time('getProfile', () => getProfile());
 *   timer.finish(); // logs summary
 *
 * @module lib/utils/perf
 */

import 'server-only';

interface TimingEntry {
    label: string;
    durationMs: number;
    error: boolean;
}

export interface RouteTimer {
    /** Wrap an async call to measure its duration. Returns the call's result. */
    time: <T>(label: string, fn: () => Promise<T>) => Promise<T>;
    /** Log the summary and return all timing entries. Call once when the route is done. */
    finish: () => TimingEntry[];
    /** Get all entries recorded so far. */
    entries: () => readonly TimingEntry[];
}

/**
 * Create a timer scoped to a single route render.
 * Each `time()` call records the label + duration.
 * `finish()` prints a structured summary to stdout.
 */
export function createRouteTimer(routeName: string): RouteTimer {
    const entries: TimingEntry[] = [];
    const routeStart = performance.now();

    return {
        time: async <T>(label: string, fn: () => Promise<T>): Promise<T> => {
            const start = performance.now();
            let error = false;
            try {
                return await fn();
            } catch (err) {
                error = true;
                throw err;
            } finally {
                const durationMs = Math.round(performance.now() - start);
                entries.push({ label, durationMs, error });
            }
        },

        finish: () => {
            const totalMs = Math.round(performance.now() - routeStart);
            const slowest = entries.length > 0
                ? entries.reduce((a, b) => (a.durationMs >= b.durationMs ? a : b))
                : null;

            const breakdown = entries
                .map((e) => `  ${e.error ? '[ERR]' : '[OK] '} ${e.label}: ${e.durationMs}ms`)
                .join('\n');

            console.log(
                `[perf] ${routeName} rendered in ${totalMs}ms` +
                (slowest ? ` | slowest: ${slowest.label} (${slowest.durationMs}ms)` : '') +
                (entries.length > 0 ? `\n${breakdown}` : ''),
            );

            return entries;
        },

        entries: () => entries,
    };
}

/**
 * Convenience: time a single async call and log it immediately.
 * Useful for one-off instrumentation outside a route timer context.
 */
export async function timeAsync<T>(
    label: string,
    fn: () => Promise<T>,
): Promise<T> {
    const start = performance.now();
    try {
        return await fn();
    } finally {
        const ms = Math.round(performance.now() - start);
        console.log(`[perf] ${label}: ${ms}ms`);
    }
}
