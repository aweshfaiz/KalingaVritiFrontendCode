// src/app/commonFeed/components/CreatePostWidget.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Video, Image, PenTool, Plus, X } from 'lucide-react';

export default function CreatePostWidget() {
    const router = useRouter();
    const [showModal, setShowModal] = useState(false);

    const handleInputClick = () => {
        setShowModal(true);
    };

    return (
        <>
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
                <button
                    onClick={() => setShowModal(true)}
                    className="w-10 h-10 bg-[#4A0E0E] rounded-full flex items-center justify-center text-white shrink-0 hover:bg-[#6D1E1E] transition-colors"
                >
                    <Plus className="w-6 h-6" />
                </button>

                <input
                    type="text"
                    placeholder="Share your thought, performance, practice or moments..."
                    className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:ring-0 cursor-pointer"
                    onClick={handleInputClick}
                    readOnly
                />

                <div className="hidden sm:flex items-center gap-1 md:gap-2">
                    <Link
                        href="/dancer/create/video"
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg flex items-center gap-1 text-[10px] font-medium"
                        title="Video"
                    >
                        <Video className="w-4 h-4 text-red-500" />
                        <span className="hidden lg:inline">Video</span>
                    </Link>
                    <Link
                        href="/dancer/create/photo"
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg flex items-center gap-1 text-[10px] font-medium"
                        title="Photo"
                    >
                        <Image className="w-4 h-4 text-green-500" />
                        <span className="hidden lg:inline">Photo</span>
                    </Link>
                    <Link
                        href="/dancer/create/thought"
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg flex items-center gap-1 text-[10px] font-medium"
                        title="Thought"
                    >
                        <PenTool className="w-4 h-4 text-orange-500" />
                        <span className="hidden lg:inline">Thought</span>
                    </Link>
                </div>
            </div>

            {/* Create Post Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-gray-900">Create Post</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            <Link
                                href="/dancer/create/photo"
                                onClick={() => setShowModal(false)}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                    <Image className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Photo</h3>
                                    <p className="text-xs text-gray-500">Share images from your practice or performance</p>
                                </div>
                            </Link>

                            <Link
                                href="/dancer/create/video"
                                onClick={() => setShowModal(false)}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                    <Video className="w-6 h-6 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Video</h3>
                                    <p className="text-xs text-gray-500">Upload a video of your dance or tutorial</p>
                                </div>
                            </Link>

                            <Link
                                href="/dancer/create/thought"
                                onClick={() => setShowModal(false)}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                    <PenTool className="w-6 h-6 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Thought</h3>
                                    <p className="text-xs text-gray-500">Share your reflections or updates</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
