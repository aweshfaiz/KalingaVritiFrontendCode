// src/app/User_module/dashboard/components/ProfileViews.tsx
import React from 'react';
import { ChevronDown } from 'lucide-react';
import DashboardCard from './DashboardCard';

const viewers = [
    { id: 1, name: 'Ananya Mishra', role: 'Event Organizer, Bhubaneswar, Odisha', time: '2 days ago', initials: 'AM', color: 'bg-[#C62828]' }, // Red
    { id: 2, name: 'Sanyuha Dash', role: 'Performer, Cuttack, Odisha', time: '4 days ago', initials: 'SD', color: 'bg-[#C62828]' },
    { id: 3, name: 'Alek Mishra', role: 'Institute, Bhubaneswar, Odisha', time: '1 week ago', initials: 'AM', color: 'bg-[#C62828]' },
];

interface ProfileViewsProps {
    staggerIndex?: number;
    className?: string;
}

export default function ProfileViews({ staggerIndex = 0, className = '' }: ProfileViewsProps) {
    return (
        <DashboardCard className={`mb-6 ${className}`} staggerIndex={staggerIndex}>
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-sm font-semibold text-gray-800">Know who viewed your profile</h3>
                    <div className="flex items-center mt-1 text-xs text-green-600 font-medium">
                        <span className="text-gray-900 font-bold mr-1">27</span> profile views
                        <span className="bg-green-100 px-1.5 py-0.5 rounded ml-2">+12%</span>
                    </div>
                </div>
                <button className="flex items-center text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">
                    Last 30 Days <ChevronDown className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="space-y-4">
                {viewers.map((viewer) => (
                    <div key={viewer.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 ${viewer.color} rounded-full flex items-center justify-center text-white text-xs font-medium`}>
                                {viewer.initials}
                            </div>
                            <div>
                                <h4 className="text-sm font-medium text-gray-900 leading-tight">{viewer.name}</h4>
                                <p className="text-[10px] text-gray-500">{viewer.role}</p>
                            </div>
                        </div>
                        <span className="text-[10px] text-gray-400">{viewer.time}</span>
                    </div>
                ))}
            </div>
        </DashboardCard>
    );
}
