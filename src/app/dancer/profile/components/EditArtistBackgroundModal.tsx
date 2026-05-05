// src/app/dancer/profile/components/EditArtistBackgroundModal.tsx
'use client';

import React, { useState, useTransition, useMemo } from 'react';
import { X, Loader2, ChevronDown } from 'lucide-react';
import { updateArtisticBackground, upsertUserArtForm } from '@/lib/actions/profile';
import { useRouter } from 'next/navigation';
import {
    ART_CATEGORIES,
    ART_CATEGORY_KEYS,
    getSpecializations,
    type ArtCategoryKey,
} from '@/lib/constants/artForms';

interface ArtisticBackgroundData {
    guruName?: string | null;
    lineage?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    artCategory?: string | null;
    artForm?: string | null;
    specialization?: string | null;
    practiceStartDate?: string | null;
    practiceEndDate?: string | null;
}

interface EditArtistBackgroundModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: ArtisticBackgroundData;
}

function isValidCategory(val: string): val is ArtCategoryKey {
    return (ART_CATEGORY_KEYS as readonly string[]).includes(val);
}

/** Compute full years between two YYYY-MM-DD dates. */
function computeYears(start: string, end: string): number {
    const s = new Date(start);
    const e = new Date(end);
    let years = e.getFullYear() - s.getFullYear();
    const monthDiff = e.getMonth() - s.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && e.getDate() < s.getDate())) {
        years--;
    }
    return Math.max(0, years);
}

export default function EditArtistBackgroundModal({
    isOpen,
    onClose,
    initialData,
}: EditArtistBackgroundModalProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);

    // Classic background fields (without danceForm and yearsOfExperience)
    const [formData, setFormData] = useState({
        guruName: initialData?.guruName || '',
        lineage: initialData?.lineage || '',
        city: initialData?.city || '',
        state: initialData?.state || '',
        country: initialData?.country || '',
    });

    // --- Art form state ---
    const initCategory = initialData?.artCategory || '';
    const initArtForm = initialData?.artForm || '';
    const initSpec = initialData?.specialization || '';

    const categoryDef = isValidCategory(initCategory) ? ART_CATEGORIES[initCategory] : null;
    const isPredefined = categoryDef?.forms.includes(initArtForm) ?? false;
    const isCustomFormInit = initArtForm && !isPredefined;

    const [selectedCategory, setSelectedCategory] = useState(initCategory);
    const [selectedForm, setSelectedForm] = useState(
        isPredefined ? initArtForm : isCustomFormInit ? 'Others' : ''
    );
    const [customForm, setCustomForm] = useState(isCustomFormInit ? initArtForm : '');

    // --- Specialization state ---
    const initSpecs = getSpecializations(initCategory, initArtForm);
    const isSpecPredefined = initSpecs.includes(initSpec);
    const isCustomSpecInit = initSpec && !isSpecPredefined;

    const [selectedSpec, setSelectedSpec] = useState(
        isSpecPredefined ? initSpec : isCustomSpecInit ? 'Others' : ''
    );
    const [customSpec, setCustomSpec] = useState(isCustomSpecInit ? initSpec : '');

    // --- Practice dates ---
    const [practiceStartDate, setPracticeStartDate] = useState(initialData?.practiceStartDate || '');
    const [practiceEndDate, setPracticeEndDate] = useState(initialData?.practiceEndDate || '');

    const computedYears = useMemo(() => {
        if (!practiceStartDate) return null;
        const end = practiceEndDate || new Date().toISOString().slice(0, 10);
        return computeYears(practiceStartDate, end);
    }, [practiceStartDate, practiceEndDate]);

    if (!isOpen) return null;

    // Derived state
    const activeCategoryDef = isValidCategory(selectedCategory) ? ART_CATEGORIES[selectedCategory] : null;
    const hasPredefinedForms = (activeCategoryDef?.forms.length ?? 0) > 0;
    const hasOthers = activeCategoryDef?.hasOthers ?? false;
    const isFreeTextOnly = activeCategoryDef && activeCategoryDef.forms.length === 0 && activeCategoryDef.hasOthers;
    const showFormFreeText = selectedForm === 'Others' || isFreeTextOnly;
    const noSubForm = activeCategoryDef && activeCategoryDef.forms.length === 0 && !activeCategoryDef.hasOthers;

    const effectiveForm = showFormFreeText ? customForm : selectedForm;
    const availableSpecs = getSpecializations(selectedCategory, effectiveForm || null);
    const hasSpecs = availableSpecs.length > 0;
    const hasOtherSpec = activeCategoryDef?.hasOtherSpecialization ?? false;

    // Lineage/Guru only for Dance
    const isDance = selectedCategory === 'Dance';

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        setSelectedForm('');
        setCustomForm('');
        setSelectedSpec('');
        setCustomSpec('');
    };

    const handleFormChange = (value: string) => {
        setSelectedForm(value);
        if (value !== 'Others') setCustomForm('');
        setSelectedSpec('');
        setCustomSpec('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        let finalArtForm: string | undefined;
        if (selectedCategory) {
            if (noSubForm) {
                finalArtForm = undefined;
            } else if (showFormFreeText) {
                finalArtForm = customForm.trim() || undefined;
            } else if (selectedForm && selectedForm !== 'Others') {
                finalArtForm = selectedForm;
            }
        }

        let finalSpec: string | undefined;
        if (selectedCategory) {
            if ((hasSpecs && selectedSpec === 'Others') || (!hasSpecs && hasOtherSpec)) {
                finalSpec = customSpec.trim() || undefined;
            } else if (selectedSpec && selectedSpec !== 'Others') {
                finalSpec = selectedSpec;
            }
        }

        startTransition(async () => {
            // Save artistic background (guru/lineage/location)
            const bgResult = await updateArtisticBackground({
                guruName: isDance ? (formData.guruName || undefined) : undefined,
                lineage: isDance ? (formData.lineage || undefined) : undefined,
                yearsOfExperience: computedYears ?? undefined,
                city: formData.city || undefined,
                state: formData.state || undefined,
                country: formData.country || undefined,
            });

            if (!bgResult.success) {
                setError(bgResult.error || 'Failed to save');
                return;
            }

            if (selectedCategory) {
                const artResult = await upsertUserArtForm({
                    artCategory: selectedCategory,
                    artForm: finalArtForm,
                    specialization: finalSpec,
                    practiceStartDate: practiceStartDate || undefined,
                    practiceEndDate: practiceEndDate || undefined,
                });

                if (!artResult.success) {
                    setError(artResult.error || 'Failed to save art form');
                    return;
                }
            }

            router.refresh();
            onClose();
        });
    };

    const selectClasses =
        'w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 appearance-none bg-white cursor-pointer';
    const inputClasses =
        'w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-6 pb-2 shrink-0">
                    <h2 className="text-xl font-bold text-[#4A0E0E]">Edit Artistic Background</h2>
                    <button
                        onClick={onClose}
                        disabled={isPending}
                        className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="flex flex-col overflow-hidden flex-1">
                    <div className="p-6 space-y-5 overflow-y-auto flex-1">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
                        )}

                        {/* ============ Art Form & Specialization ============ */}
                        <div className="space-y-4 p-4 bg-[#FFF8F6] rounded-xl border border-[#F5E6E6]">
                            <h3 className="text-sm font-semibold text-[#8B1E1E] uppercase tracking-wide">
                                Art Form &amp; Specialization
                            </h3>

                            {/* Art Category */}
                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-[#4A0E0E]">
                                    Art Category
                                </label>
                                <div className="relative">
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => handleCategoryChange(e.target.value)}
                                        className={selectClasses}
                                    >
                                        <option value="">Select a category</option>
                                        {ART_CATEGORY_KEYS.map((key) => (
                                            <option key={key} value={key}>
                                                {ART_CATEGORIES[key].label}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Art Form — predefined dropdown */}
                            {selectedCategory && hasPredefinedForms && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Art Form
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={selectedForm}
                                            onChange={(e) => handleFormChange(e.target.value)}
                                            className={selectClasses}
                                        >
                                            <option value="">Select a form</option>
                                            {activeCategoryDef!.forms.map((form) => (
                                                <option key={form} value={form}>
                                                    {form}
                                                </option>
                                            ))}
                                            {hasOthers && <option value="Others">Others</option>}
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            )}

                            {/* Art Form — free text */}
                            {selectedCategory && showFormFreeText && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Specify Art Form
                                    </label>
                                    <input
                                        type="text"
                                        value={customForm}
                                        onChange={(e) => setCustomForm(e.target.value)}
                                        placeholder="Enter your art form"
                                        className={inputClasses}
                                    />
                                </div>
                            )}

                            {/* No sub-form info */}
                            {selectedCategory && noSubForm && !hasSpecs && (
                                <p className="text-xs text-gray-500 italic">
                                    No sub-forms for {activeCategoryDef?.label}. Your selection will be
                                    saved as &ldquo;{activeCategoryDef?.label}&rdquo;.
                                </p>
                            )}

                            {/* Specialization — predefined dropdown */}
                            {selectedCategory && hasSpecs && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Specialization
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={selectedSpec}
                                            onChange={(e) => {
                                                setSelectedSpec(e.target.value);
                                                if (e.target.value !== 'Others') setCustomSpec('');
                                            }}
                                            className={selectClasses}
                                        >
                                            <option value="">Select a specialization</option>
                                            {availableSpecs.map((spec) => (
                                                <option key={spec} value={spec}>
                                                    {spec}
                                                </option>
                                            ))}
                                            {hasOtherSpec && <option value="Others">Others</option>}
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                    </div>
                                </div>
                            )}

                            {/* Specialization — free text (no predefined specs + hasOtherSpec) */}
                            {selectedCategory && !hasSpecs && hasOtherSpec && (effectiveForm || noSubForm) && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Specialization
                                    </label>
                                    <input
                                        type="text"
                                        value={customSpec}
                                        onChange={(e) => setCustomSpec(e.target.value)}
                                        placeholder="Enter your specialization"
                                        className={inputClasses}
                                    />
                                </div>
                            )}

                            {/* Specialization — free text when "Others" from dropdown */}
                            {selectedCategory && hasSpecs && selectedSpec === 'Others' && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Specify Specialization
                                    </label>
                                    <input
                                        type="text"
                                        value={customSpec}
                                        onChange={(e) => setCustomSpec(e.target.value)}
                                        placeholder="Enter your specialization"
                                        className={inputClasses}
                                    />
                                </div>
                            )}
                        </div>

                        {/* ============ Practice Duration ============ */}
                        <div className="space-y-4 p-4 bg-[#F8F9FA] rounded-xl border border-gray-200">
                            <h3 className="text-sm font-semibold text-[#4A0E0E] uppercase tracking-wide">
                                Practice Duration
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        value={practiceStartDate}
                                        onChange={(e) => setPracticeStartDate(e.target.value)}
                                        max={practiceEndDate || new Date().toISOString().slice(0, 10)}
                                        className={inputClasses}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">
                                        End Date <span className="text-xs text-gray-400 font-normal">(leave blank for present)</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={practiceEndDate}
                                        onChange={(e) => setPracticeEndDate(e.target.value)}
                                        min={practiceStartDate}
                                        max={new Date().toISOString().slice(0, 10)}
                                        className={inputClasses}
                                    />
                                </div>
                            </div>
                            {computedYears !== null && (
                                <p className="text-xs text-gray-600">
                                    <span className="font-semibold text-[#8B1E1E]">{computedYears}</span>{' '}
                                    year{computedYears !== 1 ? 's' : ''} of experience
                                    {!practiceEndDate && ' (ongoing)'}
                                </p>
                            )}
                        </div>

                        {/* ============ Guru & Lineage (Dance only) ============ */}
                        {isDance && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-top-1 duration-200">
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">Guru Name</label>
                                    <input
                                        type="text"
                                        name="guruName"
                                        value={formData.guruName}
                                        onChange={handleChange}
                                        placeholder="Name of your guru/teacher"
                                        className={inputClasses}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-sm font-semibold text-[#4A0E0E]">Lineage</label>
                                    <input
                                        type="text"
                                        name="lineage"
                                        value={formData.lineage}
                                        onChange={handleChange}
                                        placeholder="e.g., Kelucharan Mohapatra Parampara"
                                        className={inputClasses}
                                    />
                                </div>
                            </div>
                        )}

                        {/* ============ Location ============ */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-[#4A0E0E]">City</label>
                                <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className={inputClasses} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-[#4A0E0E]">State</label>
                                <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" className={inputClasses} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-[#4A0E0E]">Country</label>
                                <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="Country" className={inputClasses} />
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 pt-2 flex justify-end gap-3 shrink-0 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isPending}
                            className="px-6 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isPending}
                            className="px-8 py-2.5 rounded-lg bg-[#C62828] text-white font-medium hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/20 text-sm disabled:opacity-50 flex items-center gap-2"
                        >
                            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                            {isPending ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
