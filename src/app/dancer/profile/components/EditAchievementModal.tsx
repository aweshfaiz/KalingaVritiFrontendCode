// src/app/dancer/profile/components/EditAchievementModal.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import type { AchievementDTO } from '@/lib/data/profileDetails';

interface EditAchievementModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { title: string; organizedBy: string; year: string; description: string; certificateUrl: string | null }) => Promise<void>;
    initialData?: AchievementDTO | null;
}

const MAX_DESCRIPTION_LENGTH = 300;

export default function EditAchievementModal({
    isOpen,
    onClose,
    onSave,
    initialData = null,
}: EditAchievementModalProps) {
    const [title, setTitle] = useState('');
    const [organizedBy, setOrganizedBy] = useState('');
    const [year, setYear] = useState('');
    const [description, setDescription] = useState('');
    const [certificateUrl, setCertificateUrl] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saveError, setSaveError] = useState<string | null>(null);

    // Sync form state when initialData changes (edit mode)
    useEffect(() => {
        if (isOpen) {
            setTitle(initialData?.title ?? '');
            setOrganizedBy(initialData?.organizedBy ?? '');
            setYear(initialData?.year ?? '');
            setDescription(initialData?.description ?? '');
            setCertificateUrl(initialData?.certificateUrl ?? '');
            setErrors({});
            setSaveError(null);
        }
    }, [isOpen, initialData]);

    if (!isOpen) return null;

    const validate = (): boolean => {
        const next: Record<string, string> = {};
        if (!title.trim()) next.title = 'Title is required';
        if (!organizedBy.trim()) next.organizedBy = 'Organization is required';
        if (!year.trim()) next.year = 'Year is required';
        else if (!/^\d{4}$/.test(year.trim())) next.year = 'Enter a valid 4-digit year';
        
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;

        setIsSaving(true);
        setSaveError(null);

        try {
            await onSave({
                title: title.trim(),
                organizedBy: organizedBy.trim(),
                year: year.trim(),
                description: description.trim(),
                certificateUrl: certificateUrl.trim() || null,
            });
            onClose();
        } catch {
            setSaveError('Failed to save. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-6 pb-2 sticky top-0 bg-white z-10 border-b border-gray-50">
                    <h2 className="text-xl font-bold text-[#4A0E0E]">
                        {initialData ? 'Edit Achievement' : 'Add Achievement'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5">
                    {saveError && (
                        <div className="px-4 py-3 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl">
                            {saveError}
                        </div>
                    )}

                    {/* Title */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Achievement Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-lg border ${errors.title ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#8B1E1E] focus:ring-[#8B1E1E]/10'} focus:ring-2 outline-none transition-all text-sm text-gray-700 placeholder-gray-400`}
                            placeholder="e.g., National Odissi Award"
                        />
                        {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}
                    </div>

                    {/* Organized By */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Organized By / Institution <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={organizedBy}
                            onChange={e => setOrganizedBy(e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-lg border ${errors.organizedBy ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#8B1E1E] focus:ring-[#8B1E1E]/10'} focus:ring-2 outline-none transition-all text-sm text-gray-700 placeholder-gray-400`}
                            placeholder="e.g., Sangeet Natak Akademi"
                        />
                        {errors.organizedBy && <p className="text-xs text-red-500">{errors.organizedBy}</p>}
                    </div>

                    {/* Year */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Year <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={year}
                            onChange={e => setYear(e.target.value)}
                            className={`w-full px-4 py-2.5 rounded-lg border ${errors.year ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-[#8B1E1E] focus:ring-[#8B1E1E]/10'} focus:ring-2 outline-none transition-all text-sm text-gray-700 placeholder-gray-400`}
                            placeholder="2024"
                            maxLength={4}
                        />
                        {errors.year && <p className="text-xs text-red-500">{errors.year}</p>}
                    </div>

                    {/* Certificate URL */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Certificate Link (Optional)
                        </label>
                        <input
                            type="url"
                            value={certificateUrl}
                            onChange={e => setCertificateUrl(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            placeholder="https://..."
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Description
                        </label>
                        <div className="relative">
                            <textarea
                                value={description}
                                onChange={e => {
                                    if (e.target.value.length <= MAX_DESCRIPTION_LENGTH) {
                                        setDescription(e.target.value);
                                    }
                                }}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400 resize-none h-24"
                                placeholder="Describe the achievement..."
                            />
                            <span className="absolute bottom-2 right-2 text-[10px] text-gray-400">
                                {description.length}/{MAX_DESCRIPTION_LENGTH}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 pt-2 flex justify-end gap-3 bg-white sticky bottom-0 z-10">
                    <button
                        onClick={onClose}
                        disabled={isSaving}
                        className="px-6 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-8 py-2.5 rounded-lg bg-[#C62828] text-white font-medium hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/20 text-sm flex items-center gap-2 disabled:opacity-50"
                    >
                        {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                        {initialData ? 'Update' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
}