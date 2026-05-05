// src/app/User_module/dashboard/components/InteractionOverview.tsx
'use client';
import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Heart, MessageCircle, Share2 } from 'lucide-react';
import DashboardCard from './DashboardCard';

const barData = [
    { type: 'Video', interactions: 450 },
    { type: 'Image', interactions: 320 },
    { type: 'Post', interactions: 180 },
];

interface InteractionOverviewProps {
    staggerIndex?: number;
    className?: string;
}

export default function InteractionOverview({ staggerIndex = 0, className = '' }: InteractionOverviewProps) {
    return (
        <DashboardCard title="Interaction Overview" className={`mb-6 ${className}`} staggerIndex={staggerIndex}>

            {/* Big Numbers Row */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                        <Heart className="w-3.5 h-3.5" /> Reactions
                    </div>
                    <p className="text-xl font-bold text-gray-900">640</p>
                </div>
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                        <MessageCircle className="w-3.5 h-3.5" /> Comments
                    </div>
                    <p className="text-xl font-bold text-gray-900">420</p>
                </div>
                <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                        <Share2 className="w-3.5 h-3.5" /> Shares
                    </div>
                    <p className="text-xl font-bold text-gray-900">204</p>
                </div>
            </div>

            {/* Bar Chart */}
            <div className="w-full">
                <p className="text-[10px] text-gray-400 mb-2">Interactions by Content Type</p>
                <ResponsiveContainer width="100%" height={140} minWidth={0}>
                    <BarChart data={barData} barCategoryGap="20%">
                        <XAxis
                            dataKey="type"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#9CA3AF' }}
                            dy={10}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="interactions" fill="#4A0E0E" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </DashboardCard>
    );
}
