// src/app/dancer/profile/components/InfoSection.tsx
'use client';
import React, { useState } from 'react';
import { PenLine, MapPin } from 'lucide-react';
import EditGeneralInfoModal from './EditGeneralInfoModal';
import EditArtistBackgroundModal from './EditArtistBackgroundModal';
import EditSpecializationsModal from './EditSpecializationsModal';

import type { PrivateProfileDTO } from '@/types/dtos';

interface InfoSectionProps {
    profile: PrivateProfileDTO;
}

export default function InfoSection({ profile }: InfoSectionProps) {
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isArtistModalOpen, setIsArtistModalOpen] = useState(false);
    const [isSpecializationsModalOpen, setIsSpecializationsModalOpen] = useState(false);

    // Compute years of experience from practice dates
    const yearsDisplay = (() => {
        const start = profile.practiceStartDate;
        if (!start) return profile.yearsOfExperience
            ? `${profile.yearsOfExperience} Year${profile.yearsOfExperience !== 1 ? 's' : ''}`
            : null;
        const end = profile.practiceEndDate || new Date().toISOString().slice(0, 10);
        const s = new Date(start);
        const e = new Date(end);
        let years = e.getFullYear() - s.getFullYear();
        const md = e.getMonth() - s.getMonth();
        if (md < 0 || (md === 0 && e.getDate() < s.getDate())) years--;
        years = Math.max(0, years);
        const suffix = !profile.practiceEndDate ? ' (ongoing)' : '';
        return `${years} Year${years !== 1 ? 's' : ''}${suffix}`;
    })();

    // Format location for artistic background
    const artisticLocation = [profile.city, profile.state, profile.country]
        .filter(Boolean)
        .join(', ');

    return (
        <>
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">

                {/* General Information */}
                <div className="mb-8 relative group">
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="absolute top-0 right-0 p-1.5 text-gray-400 hover:text-[#8B1E1E] transition-colors"
                    >
                        <PenLine className="w-4 h-4" />
                    </button>
                    <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide mb-4 border-l-4 border-[#8B1E1E] pl-2">General Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Position / Designation</p>
                            <p className="text-sm font-medium text-gray-900">{profile.designation || '—'}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Organization / Department</p>
                            <p className="text-sm font-medium text-gray-900">{profile.organizationName || '—'}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Work Experience</p>
                            <p className="text-sm font-medium text-gray-900">{profile.workExperience || '—'}</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Location</p>
                            <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                                <MapPin className="w-3.5 h-3.5 text-gray-400" /> {[profile.city, profile.state, profile.country].filter(Boolean).join(', ') || profile.location || '—'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Artistic Background */}
                <div className="mb-8 relative group">
                    <button
                        onClick={() => setIsArtistModalOpen(true)}
                        className="absolute top-0 right-0 p-1.5 text-gray-400 hover:text-[#8B1E1E] transition-colors"
                    >
                        <PenLine className="w-4 h-4" />
                    </button>
                    <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide mb-4 border-l-4 border-[#8B1E1E] pl-2">Artistic Background <span className="text-gray-400 normal-case text-xs ml-2 font-normal">(Visible only to Connected Users)</span></h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Art Form</p>
                            <p className="text-sm font-medium text-gray-900">
                                {profile.artCategory
                                    ? [profile.artCategory, profile.artForm].filter(Boolean).join(' — ')
                                    : '—'}
                            </p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Specialization</p>
                            <p className="text-sm font-medium text-gray-900">{profile.specialization || '—'}</p>
                        </div>
                        {profile.artCategory === 'Dance' && (
                            <>
                                <div>
                                    <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Guru</p>
                                    <p className="text-sm font-medium text-gray-900">{profile.guruName || '—'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Lineage</p>
                                    <p className="text-sm font-medium text-gray-900">{profile.lineage || '—'}</p>
                                </div>
                            </>
                        )}
                        <div>
                            <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Experience</p>
                            <p className="text-sm font-medium text-gray-900">{yearsDisplay || '—'}</p>
                        </div>
                    </div>

                    {/* Training Location */}
                    <div className="mt-4">
                        <p className="text-[10px] uppercase text-gray-400 font-semibold mb-1">Location</p>
                        <p className="text-sm font-medium text-gray-900">{artisticLocation || '—'}</p>
                    </div>
                </div>

                {/* Specializations */}
                <div className="relative group">
                    <button
                        onClick={() => setIsSpecializationsModalOpen(true)}
                        className="absolute top-0 right-0 p-1.5 text-gray-400 hover:text-[#8B1E1E] transition-colors"
                    >
                        <PenLine className="w-4 h-4" />
                    </button>
                    <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide mb-4 border-l-4 border-[#8B1E1E] pl-2">Specializations</h3>

                    <div className="flex flex-wrap gap-2">
                        {profile.specializations && profile.specializations.length > 0 ? (
                            profile.specializations.map((tag) => (
                                <span key={tag} className="px-3 py-1.5 bg-[#FFF8F6] text-[#8B1E1E] border border-[#F5E6E6] rounded-lg text-xs font-medium hover:bg-[#FCE4E4] transition-colors cursor-default">
                                    {tag}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-gray-400">No specializations added yet</p>
                        )}
                    </div>
                </div>

            </div>

            <EditGeneralInfoModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                profile={profile}
            />
            <EditArtistBackgroundModal
                isOpen={isArtistModalOpen}
                onClose={() => setIsArtistModalOpen(false)}
                initialData={{
                    guruName: profile.guruName,
                    lineage: profile.lineage,
                    city: profile.city,
                    state: profile.state,
                    country: profile.country,
                    artCategory: profile.artCategory,
                    artForm: profile.artForm,
                    specialization: profile.specialization,
                    practiceStartDate: profile.practiceStartDate,
                    practiceEndDate: profile.practiceEndDate,
                }}
            />
            <EditSpecializationsModal
                isOpen={isSpecializationsModalOpen}
                onClose={() => setIsSpecializationsModalOpen(false)}
                initialSpecializations={profile.specializations || []}
            />
        </>
    );
}
