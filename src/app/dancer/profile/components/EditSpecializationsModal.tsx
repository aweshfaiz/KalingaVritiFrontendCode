// src/app/dancer/profile/components/EditSpecializationsModal.tsx
'use client';

import React, { useState, useTransition } from 'react';
import { X, Plus, Loader2 } from 'lucide-react';
import { updateSpecializations } from '@/lib/actions/profile';
import { useRouter } from 'next/navigation';

const SUGGESTED_SPECIALIZATIONS = [
    'Classical Odissi',
    'Abhinaya (Expression)',
    'Pallavi',
    'Mangaalacharan',
    'Contemporary Fusion',
    'Choreography',
    'Stage Performance',
    'Teaching Demonstration',
    'Artistic Direction',
    'Nritta (Pure Dance)',
    'Mokshya',
    'Bandish Nritya',
    'Folk Dance',
    'Bharatanatyam',
];

interface EditSpecializationsModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialSpecializations?: string[];
}

export default function EditSpecializationsModal({
    isOpen,
    onClose,
    initialSpecializations = []
}: EditSpecializationsModalProps) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [error, setError] = useState<string | null>(null);
    const [specializations, setSpecializations] = useState<string[]>(initialSpecializations);
    const [newSpec, setNewSpec] = useState('');

    if (!isOpen) return null;

    const handleAddSpec = () => {
        const trimmed = newSpec.trim();
        if (trimmed && !specializations.includes(trimmed) && specializations.length < 20) {
            setSpecializations([...specializations, trimmed]);
            setNewSpec('');
        }
    };

    const handleRemoveSpec = (spec: string) => {
        setSpecializations(specializations.filter(s => s !== spec));
    };

    const handleSuggestedClick = (spec: string) => {
        if (!specializations.includes(spec) && specializations.length < 20) {
            setSpecializations([...specializations, spec]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        startTransition(async () => {
            const result = await updateSpecializations(specializations);

            if (result.success) {
                router.refresh();
                onClose();
            } else {
                setError(result.error || 'Failed to save');
            }
        });
    };

    const availableSuggestions = SUGGESTED_SPECIALIZATIONS.filter(
        s => !specializations.includes(s)
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center p-6 pb-2 flex-shrink-0">
                    <h2 className="text-xl font-bold text-[#4A0E0E]">Edit Specializations</h2>
                    <button
                        onClick={onClose}
                        disabled={isPending}
                        className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
                    <div className="p-6 space-y-5 overflow-y-auto flex-1">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                                {error}
                            </div>
                        )}

                        {/* Current Specializations */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-[#4A0E0E]">
                                Your Specializations ({specializations.length}/20)
                            </label>
                            <div className="flex flex-wrap gap-2 min-h-[48px] p-3 bg-gray-50 rounded-lg border border-gray-200">
                                {specializations.length === 0 ? (
                                    <span className="text-gray-400 text-sm">No specializations added yet</span>
                                ) : (
                                    specializations.map(spec => (
                                        <span
                                            key={spec}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#FFF8F6] text-[#8B1E1E] border border-[#F5E6E6] rounded-lg text-xs font-medium"
                                        >
                                            {spec}
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveSpec(spec)}
                                                className="ml-1 hover:text-red-700"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Add Custom */}
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-[#4A0E0E]">
                                Add Custom Specialization
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={newSpec}
                                    onChange={(e) => setNewSpec(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSpec())}
                                    placeholder="Type and press Enter"
                                    maxLength={50}
                                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={handleAddSpec}
                                    disabled={!newSpec.trim() || specializations.length >= 20}
                                    className="px-4 py-2.5 bg-[#8B1E1E] text-white rounded-lg hover:bg-[#6B1818] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Suggestions */}
                        {availableSuggestions.length > 0 && (
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-gray-500">
                                    Suggestions
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {availableSuggestions.slice(0, 8).map(spec => (
                                        <button
                                            key={spec}
                                            type="button"
                                            onClick={() => handleSuggestedClick(spec)}
                                            className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors flex items-center gap-1"
                                        >
                                            <Plus className="w-3 h-3" />
                                            {spec}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="p-6 pt-2 flex justify-end gap-3 flex-shrink-0 border-t border-gray-100">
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
