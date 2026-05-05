// src/app/institution/posts/components/CreatePostPanel.tsx
'use client';
import React from 'react';
import { Image as ImageIcon, Video, FileText, Megaphone } from 'lucide-react';
import { useRouter } from 'next/navigation';

const actions = [
    { label: 'Photo', icon: ImageIcon, color: 'text-red-600', path: '/institution/posts/create/photo' },
    { label: 'Video', icon: Video, color: 'text-green-600', path: '/institution/posts/create/video' },
    { label: 'Update', icon: FileText, color: 'text-orange-500', path: '/institution/posts/create/update' },
    { label: 'Announcement', icon: Megaphone, color: 'text-[#8B1E1E]', path: '/institution/posts/create/announcement' },
];

export default function CreatePostPanel() {
    const router = useRouter();

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Create a Post</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {actions.map((action) => (
                    <button
                        key={action.label}
                        onClick={() => router.push(action.path)}
                        className="flex flex-col items-center justify-center py-6 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors gap-2"
                    >
                        <action.icon className={`w-6 h-6 ${action.color}`} />
                        <span className="text-xs font-medium text-gray-600">{action.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
