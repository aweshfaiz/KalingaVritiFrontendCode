// src/app/dancer/profile/components/ExperienceTimeline.tsx
'use client';

import React, { useState } from 'react';
import { Sparkles, Plus, Pencil, Trash2, Calendar, AlertCircle, MapPin } from 'lucide-react';
import EditExperienceModal from './EditExperienceModal';
import type { ExperienceDTO } from '@/lib/data/profileDetails';
import { addExperience, updateExperience, deleteExperience } from '@/lib/actions/profileDetails';

interface ExperienceTimelineProps {
    initialExperiences: ExperienceDTO[];
}

// Rotating accent colors for timeline nodes
const ACCENT_PALETTE = [
    { dot: 'from-rose-400 to-red-500', ring: 'ring-rose-100', badge: 'text-rose-700 bg-rose-50 border-rose-100' },
    { dot: 'from-violet-400 to-purple-500', ring: 'ring-violet-100', badge: 'text-violet-700 bg-violet-50 border-violet-100' },
    { dot: 'from-sky-400 to-blue-500', ring: 'ring-sky-100', badge: 'text-sky-700 bg-sky-50 border-sky-100' },
    { dot: 'from-emerald-400 to-green-500', ring: 'ring-emerald-100', badge: 'text-emerald-700 bg-emerald-50 border-emerald-100' },
    { dot: 'from-amber-400 to-orange-500', ring: 'ring-amber-100', badge: 'text-amber-700 bg-amber-50 border-amber-100' },
];

export default function ExperienceTimeline({ initialExperiences }: ExperienceTimelineProps) {
    const [experiences, setExperiences] = useState(initialExperiences);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState<ExperienceDTO | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const handleSave = async (data: { title: string; role: string; year: string; description: string }) => {
        setError(null);

        if (editingEntry) {
            const result = await updateExperience({ id: editingEntry.id, ...data });
            if (result?.error) throw new Error(result.error.message);
            setExperiences(prev =>
                prev.map(e => e.id === editingEntry.id ? { ...e, ...data } : e)
            );
        } else {
            const result = await addExperience(data);
            if (result?.error) throw new Error(result.error.message);
            const newEntry: ExperienceDTO = {
                id: result?.data?.id ?? crypto.randomUUID(),
                ...data,
                createdAt: new Date().toISOString(),
            };
            setExperiences(prev => [newEntry, ...prev]);
        }
    };

    const handleDelete = async (id: string) => {
        setError(null);
        setDeletingId(id);
        const prev = experiences;
        setExperiences(e => e.filter(item => item.id !== id));
        try {
            const result = await deleteExperience({ id });
            if (result?.error) {
                setExperiences(prev);
                setError('Failed to delete. Please try again.');
            }
        } catch {
            setExperiences(prev);
            setError('Failed to delete. Please try again.');
        } finally {
            setDeletingId(null);
        }
    };

    const handleEdit = (entry: ExperienceDTO) => {
        setEditingEntry(entry);
        setIsModalOpen(true);
    };

    const handleOpenAdd = () => {
        setEditingEntry(null);
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setEditingEntry(null);
        setIsModalOpen(false);
    };

    return (
        <>
            <div className="relative overflow-hidden rounded-3xl mb-6">
                {/* Decorative background */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/30" />
                <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-indigo-100/40 to-transparent rounded-full -translate-y-1/2 -translate-x-1/2" />
                <div className="absolute bottom-0 right-0 w-36 h-36 bg-gradient-to-tl from-purple-100/40 to-transparent rounded-full translate-y-1/3 translate-x-1/3" />

                <div className="relative border border-indigo-100/70 rounded-3xl p-6 backdrop-blur-sm">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200/50">
                                <Sparkles className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">
                                    Experience
                                </h3>
                                <p className="text-[11px] text-gray-400 mt-0.5">
                                    {experiences.length} {experiences.length === 1 ? 'experience' : 'experiences'}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleOpenAdd}
                            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-700 bg-white/80 border border-indigo-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 hover:shadow-sm transition-all duration-200"
                        >
                            <Plus className="w-3.5 h-3.5" />
                            Add
                        </button>
                    </div>

                    {/* Error Banner */}
                    {error && (
                        <div className="flex items-center gap-2 px-4 py-3 mb-5 text-sm text-red-700 bg-red-50/90 border border-red-100 rounded-xl backdrop-blur-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            <span className="flex-1 text-xs">{error}</span>
                            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 text-xs font-semibold">
                                Dismiss
                            </button>
                        </div>
                    )}

                    {experiences.length === 0 ? (
                        /* Premium Empty State */
                        <div className="flex flex-col items-center justify-center py-14 text-center">
                            <div className="relative mb-5">
                                <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
                                    <MapPin className="w-8 h-8 text-indigo-500" />
                                </div>
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                                    <Plus className="w-3 h-3 text-white" strokeWidth={3} />
                                </div>
                            </div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1.5">Tell Your Story</h4>
                            <p className="text-xs text-gray-400 max-w-[240px] mb-5 leading-relaxed">
                                Document your performances, workshops, guru-shishya lineage, and collaborations.
                            </p>
                            <button
                                onClick={handleOpenAdd}
                                className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/50"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Add your first experience
                            </button>
                        </div>
                    ) : (
                        /* Premium Timeline */
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-200 via-purple-200 to-indigo-100 rounded-full" />

                            <div className="space-y-4">
                                {experiences.map((exp, index) => {
                                    const accent = ACCENT_PALETTE[index % ACCENT_PALETTE.length];
                                    return (
                                        <div
                                            key={exp.id}
                                            className={`relative group pl-12 ${deletingId === exp.id ? 'opacity-40 scale-[0.98] pointer-events-none' : ''}`}
                                            style={{ animationDelay: `${index * 60}ms` }}
                                        >
                                            {/* Timeline dot */}
                                            <div className="absolute left-[11px] top-4">
                                                <div className={`w-[18px] h-[18px] bg-gradient-to-br ${accent.dot} rounded-full ring-4 ${accent.ring} shadow-sm`} />
                                            </div>

                                            {/* Card */}
                                            <div className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-2xl p-4 hover:bg-white hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-50/40 transition-all duration-300">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2.5 flex-wrap">
                                                            <h4 className="text-[13px] font-semibold text-gray-900 leading-snug">
                                                                {exp.title}
                                                            </h4>
                                                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold border rounded-md ${accent.badge}`}>
                                                                <Calendar className="w-2.5 h-2.5" />
                                                                {exp.year}
                                                            </span>
                                                        </div>

                                                        <p className="text-xs font-medium text-indigo-600/80 mt-1">
                                                            {exp.role}
                                                        </p>

                                                        {exp.description && (
                                                            <p className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-2">
                                                                {exp.description}
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0">
                                                        <button
                                                            onClick={() => handleEdit(exp)}
                                                            className="p-1.5 text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                            title="Edit"
                                                        >
                                                            <Pencil className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(exp.id)}
                                                            className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <EditExperienceModal
                isOpen={isModalOpen}
                onClose={handleClose}
                onSave={handleSave}
                initialData={editingEntry}
            />
        </>
    );
}
