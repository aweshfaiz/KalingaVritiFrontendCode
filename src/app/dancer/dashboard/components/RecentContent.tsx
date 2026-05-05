// src/app/User_module/dashboard/components/RecentContent.tsx
import React from 'react';
import Link from 'next/link';
import { Video as VideoIcon, Image as ImageIcon, FileText, Eye, ArrowRight } from 'lucide-react';
import DashboardCard from './DashboardCard';

const content = [
    { id: '1', type: 'Video', icon: VideoIcon, title: 'Abhinaya Workshop Highlights', reach: '4,200', engagement: '320', color: 'text-red-500', bg: 'bg-red-50' },
    { id: '2', type: 'Image', icon: ImageIcon, title: 'Guru Purnima Celebration', reach: '3,180', engagement: '214', color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: '3', type: 'Post', icon: FileText, title: 'Admissions Open - 2026', reach: '2,500', engagement: '180', color: 'text-blue-500', bg: 'bg-blue-50' },
];

interface RecentContentProps {
    staggerIndex?: number;
}

export default function RecentContent({ staggerIndex = 0 }: RecentContentProps) {
    return (
        <DashboardCard
            title="Recent Content"
            staggerIndex={staggerIndex}
            className="mb-6"
            action={
                <Link href="/dancer/profile" className="flex items-center text-xs text-red-600 font-medium hover:underline">
                    View all <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
            }
        >
            <div className="space-y-6">
                {content.map((item) => (
                    <Link
                        key={item.id}
                        href={`/posts/${item.id}`}
                        className="flex items-start justify-between group hover:bg-gray-50 -mx-2 px-2 py-2 rounded-lg transition-colors"
                    >
                        <div className="flex gap-4">
                            <div className={`w-10 h-10 ${item.bg} rounded-lg flex items-center justify-center shrink-0`}>
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-0.5">
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${item.bg} ${item.color} font-medium`}>{item.type}</span>
                                    <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1">
                                    Reach: {item.reach} | Engagement: {item.engagement}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <span className="p-1.5 text-gray-400 group-hover:text-gray-600">
                                <Eye className="w-3.5 h-3.5" />
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </DashboardCard>
    );
}
