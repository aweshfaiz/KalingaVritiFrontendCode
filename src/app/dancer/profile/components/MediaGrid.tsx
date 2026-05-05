// src/app/dancer/profile/components/MediaGrid.tsx
'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { Video, ImageIcon, Trash2, Plus, Eye, AlertCircle } from 'lucide-react';
import type { ProfileMediaItem } from '@/lib/data/profileMedia';
import { deletePost } from '@/lib/actions/posts';

interface MediaGridProps {
    videos: ProfileMediaItem[];
    photos: ProfileMediaItem[];
}

export default function MediaGrid({ videos: initialVideos, photos: initialPhotos }: MediaGridProps) {
    const [activeTab, setActiveTab] = useState<'videos' | 'photos'>('videos');
    const [videos, setVideos] = useState(initialVideos);
    const [photos, setPhotos] = useState(initialPhotos);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const items = activeTab === 'videos' ? videos : photos;

    const handleDelete = (id: string) => {
        if (!confirm('Are you sure you want to delete this item?')) return;

        setError(null);
        setDeletingId(id);

        // Snapshot for rollback
        const prevVideos = videos;
        const prevPhotos = photos;

        // Optimistic removal
        if (activeTab === 'videos') {
            setVideos(prev => prev.filter(v => v.id !== id));
        } else {
            setPhotos(prev => prev.filter(p => p.id !== id));
        }

        startTransition(async () => {
            try {
                const result = await deletePost({ postId: id });
                if (result?.error) {
                    // Rollback
                    setVideos(prevVideos);
                    setPhotos(prevPhotos);
                    setError('Failed to delete. Please try again.');
                }
            } catch {
                // Rollback on network error
                setVideos(prevVideos);
                setPhotos(prevPhotos);
                setError('Failed to delete. Please try again.');
            } finally {
                setDeletingId(null);
            }
        });
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                    <button
                        onClick={() => setActiveTab('videos')}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${activeTab === 'videos'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <Video className="w-3.5 h-3.5" />
                        Videos
                    </button>
                    <button
                        onClick={() => setActiveTab('photos')}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${activeTab === 'photos'
                                ? 'bg-white text-gray-900 shadow-sm'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <ImageIcon className="w-3.5 h-3.5" />
                        Photos
                    </button>
                </div>

                <Link
                    href={activeTab === 'videos' ? '/dancer/create/video' : '/dancer/create/photo'}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#8B1E1E] bg-[#FFF8F6] border border-[#F5E6E6] rounded-lg hover:bg-[#FCE4E4] transition-colors"
                >
                    <Plus className="w-3.5 h-3.5" />
                    Add {activeTab === 'videos' ? 'Video' : 'Photo'}
                </Link>
            </div>

            {/* Error Banner */}
            {error && (
                <div className="flex items-center gap-2 px-4 py-3 mb-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                    <button
                        onClick={() => setError(null)}
                        className="ml-auto text-red-400 hover:text-red-600 text-xs font-medium"
                    >
                        Dismiss
                    </button>
                </div>
            )}

            {/* Content */}
            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${activeTab === 'videos'
                            ? 'bg-purple-50 text-purple-500'
                            : 'bg-blue-50 text-blue-500'
                        }`}>
                        {activeTab === 'videos' ? (
                            <Video className="w-7 h-7" />
                        ) : (
                            <ImageIcon className="w-7 h-7" />
                        )}
                    </div>
                    <p className="text-sm text-gray-500 mb-4">
                        No {activeTab} uploaded yet
                    </p>
                    <Link
                        href={activeTab === 'videos' ? '/dancer/create/video' : '/dancer/create/photo'}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#8B1E1E] rounded-lg hover:bg-[#7A1A1A] transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Upload your first {activeTab === 'videos' ? 'video' : 'photo'}
                    </Link>
                </div>
            ) : (
                <div className="space-y-3">
                    {items.map(item => (
                        <div
                            key={item.id}
                            className={`flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors group ${deletingId === item.id ? 'opacity-50 pointer-events-none' : ''
                                }`}
                        >
                            {/* Thumbnail */}
                            <div className="w-20 h-14 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 relative">
                                {item.thumbnailUrl ? (
                                    <img
                                        src={item.thumbnailUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : item.mediaUrl ? (
                                    <img
                                        src={item.mediaUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        {item.type === 'video' ? (
                                            <Video className="w-5 h-5" />
                                        ) : (
                                            <ImageIcon className="w-5 h-5" />
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-gray-900 truncate">
                                    {item.title}
                                </h4>
                                <div className="flex items-center gap-3 mt-1">
                                    <span className="text-xs text-gray-400">{item.date}</span>
                                    {item.viewCount > 0 && (
                                        <span className="flex items-center gap-1 text-xs text-gray-400">
                                            <Eye className="w-3 h-3" />
                                            {item.viewCount.toLocaleString()}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <button
                                onClick={() => handleDelete(item.id)}
                                disabled={isPending}
                                className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                                title="Delete"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
