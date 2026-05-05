// src/app/User_module/dashboard/components/StatsCards.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import DashboardCard from './DashboardCard';
import { DASHBOARD_TOKENS } from '../dashboard-design-tokens';

const stats = [
    { label: 'Reach', value: '12,480', change: '+18%', changeType: 'positive', subtext: 'vs last 30 days', href: '/dancer/analytics' },
    { label: 'Engagement', value: '1,264', subtext: 'Interactions', href: '/dancer/analytics' },
    { label: 'Followers', value: '3,560', change: '+120', changeType: 'positive', subtext: 'New this month', href: '/dancer/my-network' },
    { label: 'Upcoming Events', value: '3', subtext: 'Next 7 days', href: '/dancer/opportunities' },
];

export default function StatsCards() {
    const getChangeColor = (type?: string) => {
        if (type === 'positive') return 'text-emerald-600 bg-emerald-50';
        if (type === 'negative') return 'text-red-600 bg-red-50';
        return 'text-gray-500 bg-gray-50';
    };

    const getChangeIcon = (type?: string) => {
        if (type === 'positive') return <ArrowUpRight className="w-3 h-3" />;
        if (type === 'negative') return <ArrowDownRight className="w-3 h-3" />;
        return <Minus className="w-3 h-3" />;
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <Link key={index} href={stat.href} className="block group">
                    <DashboardCard
                        staggerIndex={index}
                        variant="default"
                        className="h-full border-t-4 border-t-rose-600/0 hover:border-t-rose-600 transition-colors"
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    >
                        <div className="flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-gray-500 text-sm font-medium tracking-wide">
                                    {stat.label}
                                </h3>
                                {stat.change && (
                                    <span className={`
                                        flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
                                        ${getChangeColor(stat.changeType)}
                                    `}>
                                        {getChangeIcon(stat.changeType)}
                                        {stat.change}
                                    </span>
                                )}
                            </div>

                            <div>
                                <div className="text-3xl font-bold text-gray-900 tracking-tight mb-1">
                                    {stat.value}
                                </div>
                                {stat.subtext && (
                                    <div className="text-gray-400 text-xs font-medium">
                                        {stat.subtext}
                                    </div>
                                )}
                            </div>
                        </div>
                    </DashboardCard>
                </Link>
            ))}
        </div>
    );
}
