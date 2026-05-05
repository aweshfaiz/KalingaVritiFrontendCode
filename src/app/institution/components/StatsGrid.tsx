// src/app/Institution_Module/components/StatsGrid.tsx
import React from 'react';
import { Eye, Users, MessageSquare, GraduationCap, TrendingUp } from 'lucide-react';

const stats = [
    {
        label: 'Page Views',
        value: '5,240',
        icon: Eye,
        change: '+15%',
        color: 'text-red-500',
        iconColor: 'text-red-500',
        iconBg: 'bg-red-50'
    },
    {
        label: 'Followers',
        value: '1,380',
        icon: Users,
        change: '+225',
        color: 'text-green-500',
        iconColor: 'text-green-600',
        iconBg: 'bg-green-50'
    },
    {
        label: 'Enquiries',
        value: '42',
        icon: MessageSquare,
        change: '+12',
        color: 'text-green-500',
        iconColor: 'text-orange-400',
        iconBg: 'bg-orange-50'
    },
    {
        label: 'Active Courses',
        value: '6',
        icon: GraduationCap,
        change: null,
        color: '',
        iconColor: 'text-[#8B1E1E]',
        iconBg: 'bg-red-50'
    },
];

export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-2 rounded-lg ${stat.iconBg}`}>
                            <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                        </div>
                        {stat.change && (
                            <div className={`flex items-center text-xs font-semibold ${stat.color}`}>
                                <TrendingUp className="w-3 h-3 mr-1" />
                                {stat.change}
                            </div>
                        )}
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
