'use client';
import React from 'react';
import { Heart, MessageSquare, CornerUpRight, Clock } from 'lucide-react';

const activities = [
    { id: 1, user: 'Annapurna Rao', action: 'Joined onye disciple', time: '1 d ago', stats: { likes: 32, comments: 13, shares: 1 } },
    { id: 2, user: 'Priya Sharma', action: 'Uploaded new performance photos', time: '2 d ago', stats: { likes: 26, comments: 23, shares: 0 } }, // corrected from screenshot typ"Upiaided..."
    { id: 3, user: 'Krishna Bhat', action: 'Asked a doubt question', time: '2 d ago', stats: { likes: 14, comments: 23, shares: 0 } },
];

function ActivityItem({ user, action, time, stats }: { user: string, action: string, time: string, stats: any }) {
    return (
        <div className="bg-[#FFFBF7] p-4 rounded-xl mb-3 border border-orange-50">
            <div className="flex items-start gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#8B1E1E]">{user}</span>
                        <span className="text-[9px] text-gray-400">{time}</span>
                    </div>
                    <p className="text-[10px] text-gray-600 font-medium">{action}</p>
                </div>
            </div>

            <div className="flex items-center gap-4 pl-11">
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                    <Heart className="w-3 h-3 text-[#C62828]" fill="#C62828" /> {stats.likes}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                    <MessageSquare className="w-3 h-3" /> {stats.comments}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-gray-500">
                    <CornerUpRight className="w-3 h-3" /> {stats.shares}
                </div>
            </div>
        </div>
    );
}

export default function ActivityFeed() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-1">
                {activities.map((act) => (
                    <ActivityItem key={act.id} {...act} />
                ))}
            </div>
        </div>
    );
}
