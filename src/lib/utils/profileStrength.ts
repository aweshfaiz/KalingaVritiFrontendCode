/**
 * Profile Strength Calculator
 *
 * Pure, deterministic scoring function. No server imports — safe for
 * both server components and client code.
 *
 * Scoring rules:
 *  - Each section has a base weight.
 *  - Dancer-only sections are excluded when userType !== 'dancer'.
 *  - Remaining weights are re-scaled so 100% is always achievable.
 *
 * @module lib/utils/profileStrength
 */

// ============================================================================
// TYPES
// ============================================================================

export type UserType = 'dancer' | 'normal';

export interface ProfileStrengthInput {
    displayName: string;
    avatarUrl: string | null;
    coverUrl: string | null;
    bio: string | null;
    designation: string | null;
    location: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    workExperience: string | null;
    guruName: string | null;
    lineage: string | null;
    yearsOfExperience: number | null;
    expertiseLevel: string | null;
    danceForm: string | null;
    specializations: string[];
    userType: UserType;
}

export interface ProfileStrengthResult {
    /** 0–100 integer */
    percentage: number;
    /** Human-readable names of completed sections */
    completedSections: string[];
    /** Human-readable labels of missing fields */
    missingFields: string[];
}

// ============================================================================
// SECTION DEFINITIONS
// ============================================================================

interface ScoringField {
    /** Human-readable label shown in UI hints */
    label: string;
    /** Base weight contribution */
    weight: number;
    /** True when this field is only relevant for dancer profiles */
    dancerOnly: boolean;
    /** Evaluator — returns true when the field is considered filled */
    isFilled: (input: ProfileStrengthInput) => boolean;
    /** Section name for grouping in completedSections */
    section: string;
}

const SCORING_FIELDS: readonly ScoringField[] = [
    // ── Identity ──
    {
        label: 'Display Name',
        weight: 10,
        dancerOnly: false,
        section: 'Identity',
        isFilled: (p) => p.displayName.trim().length > 0,
    },
    // ── Avatar ──
    {
        label: 'Profile Photo',
        weight: 15,
        dancerOnly: false,
        section: 'Avatar',
        isFilled: (p) => p.avatarUrl !== null && p.avatarUrl.length > 0,
    },
    // ── About ──
    {
        label: 'Bio',
        weight: 15,
        dancerOnly: false,
        section: 'About',
        isFilled: (p) => p.bio !== null && p.bio.trim().length > 0,
    },
    // ── Location ──
    {
        label: 'Location',
        weight: 10,
        dancerOnly: false,
        section: 'Location',
        isFilled: (p) => {
            if (p.location !== null && p.location.trim().length > 0) return true;
            return [p.city, p.state, p.country].some(
                (v) => v !== null && v.trim().length > 0,
            );
        },
    },
    // ── Professional ──
    {
        label: 'Designation',
        weight: 5,
        dancerOnly: false,
        section: 'Professional',
        isFilled: (p) => p.designation !== null && p.designation.trim().length > 0,
    },
    {
        label: 'Work Experience',
        weight: 5,
        dancerOnly: false,
        section: 'Professional',
        isFilled: (p) =>
            p.workExperience !== null && p.workExperience.trim().length > 0,
    },
    // ── Cover Photo ──
    {
        label: 'Cover Photo',
        weight: 10,
        dancerOnly: false,
        section: 'Cover Photo',
        isFilled: (p) => p.coverUrl !== null && p.coverUrl.length > 0,
    },
    // ── Dancer-only sections ──
    {
        label: 'Guru Name',
        weight: 6,
        dancerOnly: true,
        section: 'Dancer Info',
        isFilled: (p) => p.guruName !== null && p.guruName.trim().length > 0,
    },
    {
        label: 'Lineage',
        weight: 6,
        dancerOnly: true,
        section: 'Dancer Info',
        isFilled: (p) => p.lineage !== null && p.lineage.trim().length > 0,
    },
    {
        label: 'Years of Experience',
        weight: 6,
        dancerOnly: true,
        section: 'Dancer Info',
        isFilled: (p) =>
            p.yearsOfExperience !== null && p.yearsOfExperience > 0,
    },
    {
        label: 'Expertise Level',
        weight: 6,
        dancerOnly: true,
        section: 'Dancer Info',
        isFilled: (p) =>
            p.expertiseLevel !== null && p.expertiseLevel.trim().length > 0,
    },
    {
        label: 'Dance Form',
        weight: 6,
        dancerOnly: true,
        section: 'Dancer Info',
        isFilled: (p) => p.danceForm !== null && p.danceForm.trim().length > 0,
    },
] as const;

// ============================================================================
// CALCULATOR
// ============================================================================

/**
 * Compute profile strength from actual profile data.
 *
 * Deterministic: same input always produces the same output.
 * O(n) where n = number of scoring fields (constant, ~13).
 */
export function calculateProfileStrength(
    input: ProfileStrengthInput,
): ProfileStrengthResult {
    const isDancer = input.userType === 'dancer';

    // Filter to applicable fields
    const applicableFields = SCORING_FIELDS.filter(
        (f) => !f.dancerOnly || isDancer,
    );

    let earnedWeight = 0;
    let totalWeight = 0;
    const completedSectionsSet = new Set<string>();
    const missingFields: string[] = [];

    for (const field of applicableFields) {
        totalWeight += field.weight;

        if (field.isFilled(input)) {
            earnedWeight += field.weight;
            completedSectionsSet.add(field.section);
        } else {
            missingFields.push(field.label);
        }
    }

    // Guard against division by zero (shouldn't happen with current config)
    const percentage =
        totalWeight === 0 ? 0 : Math.round((earnedWeight / totalWeight) * 100);

    return {
        percentage,
        completedSections: Array.from(completedSectionsSet),
        missingFields,
    };
}
