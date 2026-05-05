/**
 * Formatting Utilities
 *
 * Shared formatting functions used across the application.
 *
 * @module lib/utils/format
 */

/**
 * Format a date string as a human-readable relative time (e.g., "Just now", "5m ago", "3d ago").
 * Falls back to locale date string for dates older than 7 days.
 */
export function formatRelativeTime(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
}
