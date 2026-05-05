// src/app/dancer/profile/components/AchievementsList.tsx
'use client';

import React, { useState } from 'react';
import { Trophy, Plus, Pencil, Trash2, Calendar, Building2, FileText, AlertCircle, ExternalLink, X, Award } from 'lucide-react';
import EditAchievementModal from './EditAchievementModal';
import type { AchievementDTO } from '@/lib/data/profileDetails';
import { addAchievement, updateAchievement, deleteAchievement } from '@/lib/actions/profileDetails';

interface AchievementsListProps {
    initialAchievements: AchievementDTO[];
}

export default function AchievementsList({ initialAchievements }: AchievementsListProps) {
    const [achievements, setAchievements] = useState(initialAchievements);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState<AchievementDTO | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [viewingCertificate, setViewingCertificate] = useState<string | null>(null);

    const handleSave = async (data: { title: string; organizedBy: string; year: string; description: string; certificateUrl: string | null }) => {
        setError(null);

        if (editingEntry) {
            const result = await updateAchievement({ id: editingEntry.id, ...data });
            if (result?.error) throw new Error(result.error.message);
            setAchievements(prev =>
                prev.map(a => a.id === editingEntry.id ? { ...a, ...data } : a)
            );
        } else {
            const result = await addAchievement(data);
            if (result?.error) throw new Error(result.error.message);
            const newEntry: AchievementDTO = {
                id: result?.data?.id ?? crypto.randomUUID(),
                ...data,
                createdAt: new Date().toISOString(),
            };
            setAchievements(prev => [newEntry, ...prev]);
        }
    };

    const handleDelete = async (id: string) => {
        setError(null);
        setDeletingId(id);
        const prev = achievements;
        setAchievements(a => a.filter(item => item.id !== id));
        try {
            const result = await deleteAchievement({ id });
            if (result?.error) {
                setAchievements(prev);
                setError('Failed to delete. Please try again.');
            }
        } catch {
            setAchievements(prev);
            setError('Failed to delete. Please try again.');
        } finally {
            setDeletingId(null);
        }
    };

    const handleEdit = (entry: AchievementDTO) => {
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
                {/* Decorative gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40" />
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-amber-100/60 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-orange-100/40 to-transparent rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative border border-amber-100/80 rounded-3xl p-6 backdrop-blur-sm">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-200/50">
                                <Trophy className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
                            </div>
                            <div>
                                <h3 className="text-[15px] font-bold text-gray-900 tracking-tight">
                                    Achievements & Awards
                                </h3>
                                <p className="text-[11px] text-gray-400 mt-0.5">
                                    {achievements.length} {achievements.length === 1 ? 'achievement' : 'achievements'}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleOpenAdd}
                            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-700 bg-white/80 border border-amber-200 rounded-xl hover:bg-amber-50 hover:border-amber-300 hover:shadow-sm transition-all duration-200"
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

                    {achievements.length === 0 ? (
                        /* Premium Empty State */
                        <div className="flex flex-col items-center justify-center py-14 text-center">
                            <div className="relative mb-5">
                                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center">
                                    <Award className="w-8 h-8 text-amber-500" />
                                </div>
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                    <Plus className="w-3 h-3 text-white" strokeWidth={3} />
                                </div>
                            </div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1.5">Showcase Your Journey</h4>
                            <p className="text-xs text-gray-400 max-w-[240px] mb-5 leading-relaxed">
                                Add awards, recognitions, and milestones that define your artistic career.
                            </p>
                            <button
                                onClick={handleOpenAdd}
                                className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-200/50 hover:shadow-amber-300/50"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Add your first achievement
                            </button>
                        </div>
                    ) : (
                        /* Achievement Cards */
                        <div className="space-y-3">
                            {achievements.map((achievement, index) => (
                                <div
                                    key={achievement.id}
                                    className={`group relative bg-white/70 backdrop-blur-sm border border-amber-100/60 rounded-2xl p-4 hover:bg-white hover:border-amber-200 hover:shadow-md hover:shadow-amber-100/30 transition-all duration-300 ${deletingId === achievement.id ? 'opacity-40 scale-[0.98] pointer-events-none' : ''
                                        }`}
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <div className="flex items-start gap-3.5">
                                        {/* Icon with rank indicator */}
                                        <div className="relative flex-shrink-0">
                                            <div className="w-11 h-11 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl flex items-center justify-center group-hover:from-amber-100 group-hover:to-orange-100 transition-colors duration-300">
                                                <Trophy className="w-5 h-5 text-amber-600" />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <h4 className="text-[13px] font-semibold text-gray-900 leading-snug">
                                                    {achievement.title}
                                                </h4>
                                                {/* Year badge */}
                                                <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-md">
                                                    <Calendar className="w-2.5 h-2.5" />
                                                    {achievement.year}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-1.5 mt-1">
                                                <Building2 className="w-3 h-3 text-gray-300" />
                                                <span className="text-xs text-gray-500">{achievement.organizedBy}</span>
                                            </div>

                                            {achievement.description && (
                                                <p className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-2">
                                                    {achievement.description}
                                                </p>
                                            )}

                                            {/* Certificate + Actions row */}
                                            <div className="flex items-center justify-between mt-3">
                                                <div className="flex items-center gap-2">
                                                    {achievement.certificateUrl && (
                                                        <button
                                                            onClick={() => setViewingCertificate(achievement.certificateUrl)}
                                                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-red-600 bg-red-50/80 border border-red-100 rounded-lg hover:bg-red-100 hover:border-red-200 transition-all"
                                                        >
                                                            <FileText className="w-3 h-3" />
                                                            View Certificate
                                                            <ExternalLink className="w-2.5 h-2.5" />
                                                        </button>
                                                    )}
                                                </div>

                                                {/* Edit/Delete actions */}
                                                <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-200">
                                                    <button
                                                        onClick={() => handleEdit(achievement)}
                                                        className="p-1.5 text-gray-300 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Pencil className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(achievement.id)}
                                                        className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Certificate Viewer Modal */}
            {viewingCertificate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                <FileText className="w-5 h-5 text-red-500" />
                                <h3 className="text-sm font-semibold text-gray-900">Certificate Preview</h3>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href={viewingCertificate}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    Open in new tab
                                </a>
                                <button
                                    onClick={() => setViewingCertificate(null)}
                                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 min-h-0 bg-gray-50">
                            <iframe
                                src={viewingCertificate}
                                className="w-full h-[70vh] border-0"
                                title="Certificate preview"
                            />
                        </div>
                    </div>
                </div>
            )}

            <EditAchievementModal
                isOpen={isModalOpen}
                onClose={handleClose}
                onSave={handleSave}
                initialData={editingEntry}
            />
        </>
    );
}
