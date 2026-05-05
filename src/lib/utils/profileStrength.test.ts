import { describe, it, expect } from 'vitest';
import {
    calculateProfileStrength,
    type ProfileStrengthInput,
} from './profileStrength';

// ============================================================================
// HELPERS
// ============================================================================

function emptyProfile(userType: 'dancer' | 'normal' = 'dancer'): ProfileStrengthInput {
    return {
        displayName: '',
        avatarUrl: null,
        coverUrl: null,
        bio: null,
        designation: null,
        location: null,
        city: null,
        state: null,
        country: null,
        workExperience: null,
        guruName: null,
        lineage: null,
        yearsOfExperience: null,
        expertiseLevel: null,
        danceForm: null,
        specializations: [],
        userType,
    };
}

function fullDancerProfile(): ProfileStrengthInput {
    return {
        displayName: 'Priya Sharma',
        avatarUrl: 'https://example.com/avatar.jpg',
        coverUrl: 'https://example.com/cover.jpg',
        bio: 'Dedicated Odissi dancer with a passion for classical art.',
        designation: 'Professional Dancer',
        location: 'Bhubaneswar, Odisha',
        city: 'Bhubaneswar',
        state: 'Odisha',
        country: 'India',
        workExperience: '10 years of performing experience',
        guruName: 'Guru Kelucharan Mohapatra',
        lineage: 'Gotipua tradition',
        yearsOfExperience: 10,
        expertiseLevel: 'professional',
        danceForm: 'Odissi',
        specializations: ['Abhinaya', 'Pallavi'],
        userType: 'dancer',
    };
}

function fullNormalProfile(): ProfileStrengthInput {
    return {
        displayName: 'Rahul Verma',
        avatarUrl: 'https://example.com/avatar.jpg',
        coverUrl: 'https://example.com/cover.jpg',
        bio: 'Art enthusiast and event organizer.',
        designation: 'Event Coordinator',
        location: 'Mumbai, Maharashtra',
        city: 'Mumbai',
        state: 'Maharashtra',
        country: 'India',
        workExperience: '5 years in events',
        guruName: null,
        lineage: null,
        yearsOfExperience: null,
        expertiseLevel: null,
        danceForm: null,
        specializations: [],
        userType: 'normal',
    };
}

// ============================================================================
// TESTS
// ============================================================================

describe('calculateProfileStrength', () => {
    // ── Boundary cases ──

    it('returns 0% for a completely empty dancer profile', () => {
        const result = calculateProfileStrength(emptyProfile('dancer'));
        expect(result.percentage).toBe(0);
        expect(result.completedSections).toHaveLength(0);
        expect(result.missingFields.length).toBeGreaterThan(0);
    });

    it('returns 0% for a completely empty normal profile', () => {
        const result = calculateProfileStrength(emptyProfile('normal'));
        expect(result.percentage).toBe(0);
        expect(result.completedSections).toHaveLength(0);
    });

    it('returns 100% for a fully filled dancer profile', () => {
        const result = calculateProfileStrength(fullDancerProfile());
        expect(result.percentage).toBe(100);
        expect(result.missingFields).toHaveLength(0);
    });

    it('returns 100% for a fully filled normal profile (dancer fields excluded)', () => {
        const result = calculateProfileStrength(fullNormalProfile());
        expect(result.percentage).toBe(100);
        expect(result.missingFields).toHaveLength(0);
    });

    // ── Dancer fields must not penalize normal users ──

    it('does not include dancer fields for normal user scoring', () => {
        const profile = fullNormalProfile();
        // Even though dancer fields are null, score is still 100
        expect(profile.guruName).toBeNull();
        const result = calculateProfileStrength(profile);
        expect(result.percentage).toBe(100);
        // Missing fields should not include dancer-specific items
        expect(result.missingFields).not.toContain('Guru Name');
        expect(result.missingFields).not.toContain('Lineage');
        expect(result.missingFields).not.toContain('Dance Form');
    });

    it('includes dancer fields for dancer user scoring', () => {
        const profile = { ...fullDancerProfile(), guruName: null };
        const result = calculateProfileStrength(profile);
        expect(result.percentage).toBeLessThan(100);
        expect(result.missingFields).toContain('Guru Name');
    });

    // ── Partial fill ──

    it('computes correct percentage for partial dancer profile', () => {
        const profile: ProfileStrengthInput = {
            ...emptyProfile('dancer'),
            displayName: 'Priya', // 10 weight
            avatarUrl: 'https://example.com/a.jpg', // 15 weight
            bio: 'A brief bio', // 15 weight
        };
        // Total dancer weight = 100, earned = 40
        const result = calculateProfileStrength(profile);
        expect(result.percentage).toBe(40);
    });

    it('computes correct percentage for partial normal profile', () => {
        const profile: ProfileStrengthInput = {
            ...emptyProfile('normal'),
            displayName: 'Rahul', // 10 weight
            bio: 'A brief bio', // 15 weight
        };
        // Normal total weight = 70 (all non-dancer weights), earned = 25
        // percentage = round(25/70 * 100) = 36
        const result = calculateProfileStrength(profile);
        expect(result.percentage).toBe(36);
    });

    // ── Location logic ──

    it('counts location as filled when location string is provided', () => {
        const profile = {
            ...emptyProfile('normal'),
            displayName: 'Test',
            location: 'Mumbai',
        };
        const result = calculateProfileStrength(profile);
        expect(result.completedSections).toContain('Location');
    });

    it('counts location as filled when city/state/country is provided', () => {
        const profile = {
            ...emptyProfile('normal'),
            displayName: 'Test',
            city: 'Mumbai',
        };
        const result = calculateProfileStrength(profile);
        expect(result.completedSections).toContain('Location');
    });

    it('counts location as missing when all location fields are null', () => {
        const profile = emptyProfile('normal');
        const result = calculateProfileStrength(profile);
        expect(result.missingFields).toContain('Location');
    });

    // ── Completedness tracking ──

    it('reports correct completedSections', () => {
        const profile = {
            ...emptyProfile('dancer'),
            displayName: 'Priya',
            avatarUrl: 'https://example.com/a.jpg',
        };
        const result = calculateProfileStrength(profile);
        expect(result.completedSections).toContain('Identity');
        expect(result.completedSections).toContain('Avatar');
        expect(result.completedSections).not.toContain('About');
    });

    it('reports correct missingFields', () => {
        const profile = fullDancerProfile();
        profile.coverUrl = null;
        profile.lineage = null;
        const result = calculateProfileStrength(profile);
        expect(result.missingFields).toEqual(
            expect.arrayContaining(['Cover Photo', 'Lineage']),
        );
        expect(result.missingFields).toHaveLength(2);
    });

    // ── Determinism ──

    it('produces the same result for the same input', () => {
        const profile = fullDancerProfile();
        const a = calculateProfileStrength(profile);
        const b = calculateProfileStrength(profile);
        expect(a).toEqual(b);
    });

    // ── Edge cases ──

    it('handles whitespace-only strings as unfilled', () => {
        const profile = {
            ...emptyProfile('dancer'),
            displayName: '   ',
            bio: '  ',
            designation: '\t',
        };
        const result = calculateProfileStrength(profile);
        expect(result.percentage).toBe(0);
    });

    it('handles yearsOfExperience = 0 as unfilled', () => {
        const profile = {
            ...fullDancerProfile(),
            yearsOfExperience: 0,
        };
        const result = calculateProfileStrength(profile);
        expect(result.missingFields).toContain('Years of Experience');
    });
});
