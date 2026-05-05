/**
 * Art Form Categories, Sub-forms, and Specializations
 *
 * Static lookup for all supported art categories, their predefined forms,
 * and form-specific specializations.
 * Used by the Artist Background edit modal for cascading selection:
 *   Art Category → Art Form → Specialization
 *
 * @module lib/constants/artForms
 */

export interface ArtCategory {
    /** Display label */
    label: string;
    /** Predefined sub-forms (empty array = free text only) */
    forms: string[];
    /** Whether "Others" is offered as an additional option with free text */
    hasOthers: boolean;
    /**
     * Specializations keyed by art form name.
     * If a form has specializations, they are listed here.
     * A special key '_default' applies when the category has no sub-forms (e.g. Painting).
     */
    specializations?: Record<string, string[]>;
    /** Whether the specialization field allows free text when "Others" is selected or no predefined options exist */
    hasOtherSpecialization?: boolean;
}

/**
 * Ordered list of art category keys for consistent UI rendering.
 */
export const ART_CATEGORY_KEYS = [
    'Dance',
    'Music',
    'Drama',
    'Folk and Tribal',
    'Puppetry',
    'Painting',
    'Others',
] as const;

export type ArtCategoryKey = (typeof ART_CATEGORY_KEYS)[number];

/**
 * Complete art category → sub-form → specialization mapping.
 *
 * Rules:
 * - forms.length > 0  → render a dropdown of predefined forms
 * - hasOthers = true   → append "Others" option that reveals a free-text input
 * - forms.length === 0 && hasOthers = false → category itself is the selection (e.g. Painting)
 * - forms.length === 0 && hasOthers = true  → show free-text input immediately (e.g. Folk and Tribal)
 * - specializations[formName] → if present, render a third dropdown for that form
 * - hasOtherSpecialization = true → append "Others" to specialization dropdown
 */
export const ART_CATEGORIES: Record<ArtCategoryKey, ArtCategory> = {
    Dance: {
        label: 'Dance',
        forms: [
            'Odissi',
            'Bharatanatyam',
            'Kathak',
            'Kathakali',
            'Kuchipudi',
            'Manipuri',
            'Mohiniyattam',
            'Sattriya',
            'Chhau',
        ],
        hasOthers: false,
        specializations: {
            Odissi: ['Nritta', 'Nritya', 'Abhinaya', 'Pallavi', 'Moksha'],
            Bharatanatyam: ['Nritta', 'Nritya', 'Abhinaya', 'Alarippu', 'Tillana'],
            Kathak: ['Lucknow Gharana', 'Jaipur Gharana', 'Banaras Gharana', 'Raigarh Gharana'],
            Kathakali: ['Pacha', 'Kathi', 'Thadi', 'Minukku'],
            Kuchipudi: ['Solo', 'Group', 'Yakshagana'],
            Manipuri: ['Ras Leela', 'Lai Haraoba', 'Thang Ta'],
            Mohiniyattam: ['Cholkettu', 'Jatiswaram', 'Padam', 'Tillana'],
            Sattriya: ['Apsara Nritya', 'Behar Nritya', 'Chali Nritya', 'Sutradhara Nritya'],
            Chhau: ['Seraikella Chhau', 'Mayurbhanj Chhau', 'Purulia Chhau'],
        },
        hasOtherSpecialization: true,
    },
    Music: {
        label: 'Music',
        forms: [
            'Dhrupad',
            'Khyal (or Khayal)',
            'Tarana',
            'Semi-classical Thumri',
        ],
        hasOthers: true,
        specializations: {
            Dhrupad: ['Vocal', 'Instrumental', 'Pakhawaj'],
            'Khyal (or Khayal)': ['Vocal', 'Instrumental'],
        },
        hasOtherSpecialization: true,
    },
    Drama: {
        label: 'Drama',
        forms: [
            'Nataka',
            'Prakarana',
            'Bhana',
            'Prahasana',
            'Dima',
            'Vyayoga',
            'Samavakara',
            'Anka',
            'Ihamrga',
            'Veethi',
        ],
        hasOthers: true,
        hasOtherSpecialization: true,
    },
    'Folk and Tribal': {
        label: 'Folk and Tribal',
        forms: [],
        hasOthers: true,
        hasOtherSpecialization: true,
    },
    Puppetry: {
        label: 'Puppetry',
        forms: [
            'Hand puppets',
            'Glove puppets',
            'Finger puppets',
            'Stick puppets',
            'Sock puppets',
            'Shadow puppets',
            'Marionettes Rod',
            'Arm puppets',
            'Pavakoothu',
            'Yampuri',
            'Togalu Gombeyatta',
            'Bommalattam',
            'Gombeyaata',
            'Kundhei',
            'Kathputli',
            'Ravana Chhaya',
            'Putul Nautch',
        ],
        hasOthers: true,
        hasOtherSpecialization: true,
    },
    Painting: {
        label: 'Painting',
        forms: [],
        hasOthers: false,
        specializations: {
            _default: ['Miniature', 'Mural', 'Madhubani', 'Warli', 'Pattachitra', 'Tanjore', 'Kalighat', 'Phad', 'Gond'],
        },
        hasOtherSpecialization: true,
    },
    Others: {
        label: 'Others',
        forms: [],
        hasOthers: true,
        hasOtherSpecialization: true,
    },
};

/**
 * Get the available specializations for a given category and form.
 * Returns an empty array if none are defined.
 */
export function getSpecializations(category: string, form: string | null): string[] {
    if (!category) return [];
    const cat = (ART_CATEGORY_KEYS as readonly string[]).includes(category)
        ? ART_CATEGORIES[category as ArtCategoryKey]
        : null;
    if (!cat?.specializations) return [];
    if (form && cat.specializations[form]) return cat.specializations[form];
    if (cat.specializations['_default']) return cat.specializations['_default'];
    return [];
}
