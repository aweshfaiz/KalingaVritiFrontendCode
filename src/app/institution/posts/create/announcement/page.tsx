// src/app/Institution_Module/posts/create/announcement/page.tsx
'use client';
import React from 'react';
import { X, Send } from 'lucide-react';
import Header from '../../../components/Header';
import { useRouter } from 'next/navigation';

export default function CreateAnnouncementPage() {
    const router = useRouter();

    return (
        <div className="pb-12">


            <div className="px-8 -mt-8 relative z-0">
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 max-w-2xl mx-auto p-8 min-h-[400px] flex flex-col">

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold text-gray-900">Create Announcement</h2>
                        <button
                            onClick={() => router.back()}
                            className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <textarea
                        placeholder="What would you like to share?"
                        className="w-full resize-none outline-none text-sm text-gray-700 placeholder-gray-400 flex-1 mb-8"
                    />

                    <div className="flex gap-3 mt-auto">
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
