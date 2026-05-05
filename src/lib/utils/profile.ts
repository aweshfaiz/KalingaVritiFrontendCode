/**
 * Profile Utilities
 * 
 * Pure functions and types that can be used on both server and client.
 * No server-only imports here.
 * 
 * @module lib/utils/profile
 */

/**
 * Suggested profile for discovery/connections
 */
export interface SuggestedProfile {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    bio: string | null;
    location: string | null;
    isVerified: boolean;
}

/**
 * Current user profile data
 */
export interface CurrentUserProfile {
    id: string;
    displayName: string;
    email: string | null;
    avatarUrl: string | null;
    coverUrl: string | null;
    bio: string | null;
    designation: string | null;
    location: string | null;
    organizationName: string | null;
    workExperience: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    isVerified: boolean;
    // Scoring-relevant dancer fields
    guruName: string | null;
    lineage: string | null;
    yearsOfExperience: number | null;
    expertiseLevel: string | null;
    danceForm: string | null;
    // Art form selection (from user_art_forms table)
    artCategory: string | null;
    artForm: string | null;
    specialization: string | null;
    practiceStartDate: string | null;
    practiceEndDate: string | null;
    specializations: string[];
    userType: 'dancer' | 'normal';
}

/**
 * Get initials from display name (for avatar fallback)
 */
export function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
}

/**
 * Infer user role from bio (temporary logic until we have explicit roles)
 */
export function inferRole(bio: string | null | undefined): string {
    if (!bio) return 'Member';

    const bioLower = bio.toLowerCase();
    if (bioLower.includes('guru') || bioLower.includes('teacher')) return 'Guru';
    if (bioLower.includes('organizer') || bioLower.includes('event')) return 'Event Organizer';
    if (bioLower.includes('institution') || bioLower.includes('academy')) return 'Institution';
    if (bioLower.includes('dancer') || bioLower.includes('odissi')) return 'Odissi Dancer';

    return 'Member';
}
