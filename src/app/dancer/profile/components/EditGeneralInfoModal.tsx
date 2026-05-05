// src/app/User_module/profile/components/EditGeneralInfoModal.tsx
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { updateAccountSettings } from '@/lib/actions/profile';
import type { PrivateProfileDTO } from '@/types/dtos';

interface EditGeneralInfoModalProps {
    isOpen: boolean;
    onClose: () => void;
    profile: PrivateProfileDTO;
}

export default function EditGeneralInfoModal({ isOpen, onClose, profile }: EditGeneralInfoModalProps) {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({
        designation: profile.designation ?? '',
        organizationName: profile.organizationName ?? '',
        workExperience: profile.workExperience ?? '',
        city: profile.city ?? '',
        state: profile.state ?? '',
        country: profile.country ?? '',
        location: profile.location ?? '',
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setFormData({
            designation: profile.designation ?? '',
            organizationName: profile.organizationName ?? '',
            workExperience: profile.workExperience ?? '',
            city: profile.city ?? '',
            state: profile.state ?? '',
            country: profile.country ?? '',
            location: profile.location ?? '',
        });
    }, [profile.designation, profile.organizationName, profile.workExperience, profile.city, profile.state, profile.country, profile.location]);

    const handleSave = async () => {
        setSaving(true);
        const result = await updateAccountSettings({
            displayName: profile.displayName,
            designation: formData.designation,
            location: [formData.city, formData.state, formData.country]
                .filter(Boolean)
                .join(', '),
            organizationName: formData.organizationName,
            workExperience: formData.workExperience,
            city: formData.city,
            state: formData.state,
            country: formData.country,
            phone: profile.phone ?? '',
        });
        setSaving(false);
        if (result.success) {
            onClose();
            window.location.reload();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="flex justify-between items-center p-6 pb-2">
                    <h2 className="text-xl font-bold text-[#4A0E0E]">Edit General Information</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5">

                    {/* Position */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Position / Designation <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.designation}
                            onChange={(e) => setFormData(prev => ({ ...prev, designation: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            placeholder="e.g. Senior Instructor"
                        />
                    </div>

                    {/* Organization */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Organization / Department Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.organizationName}
                            onChange={(e) => setFormData(prev => ({ ...prev, organizationName: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            placeholder="e.g. Odissi Dance Academy"
                        />
                    </div>

                    {/* Experience */}
                    <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[#4A0E0E]">
                            Work Experience <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={formData.workExperience}
                            onChange={(e) => setFormData(prev => ({ ...prev, workExperience: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            placeholder="e.g. 5 Years"
                        />
                    </div>

                    {/* Location Grid */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-[#4A0E0E]">
                                City <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-[#4A0E0E]">
                                State <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.state}
                                onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-[#4A0E0E]">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={formData.country}
                                onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition-all text-sm text-gray-700 placeholder-gray-400"
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 pt-2 flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="px-6 py-2.5 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-8 py-2.5 rounded-lg bg-[#C62828] text-white font-medium hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/20 text-sm disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </div>
        </div>
    );
}
