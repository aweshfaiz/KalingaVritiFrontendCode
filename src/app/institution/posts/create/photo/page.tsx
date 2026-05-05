// src/app/Institution_Module/posts/create/photo/page.tsx
'use client';
import React from 'react';
import { X, Image as ImageIcon, Send } from 'lucide-react';
import Header from '../../../components/Header';
import { useRouter } from 'next/navigation';

export default function CreatePhotoPage() {
    const router = useRouter();

    return (
        <div className="pb-12">


            {/* Overlay/Modal Container - visually distinct per design */}
            <div className="px-8 -mt-8 relative z-0">
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 max-w-2xl mx-auto p-8 min-h-[500px] flex flex-col">

                    {/* Header */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Add Photo</h2>
                        <button
                            onClick={() => router.back()}
                            className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Input Area */}
                    <textarea
                        placeholder="What would you like to share?"
                        className="w-full resize-none outline-none text-sm text-gray-700 placeholder-gray-400 min-h-[100px] mb-6"
                    />

                    {/* Upload Area */}
                    <div className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer group mb-8">
                        <div className="bg-white p-4 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                            <ImageIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Click to upload photos</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button className="flex-1 bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white py-2.5 rounded-xl text-sm font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" />
                            Publish
                        </button>
                        <button
                            onClick={() => router.back()}
                            className="flex-1 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
