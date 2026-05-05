// src/app/User_module/dashboard/components/AudienceInsights.tsx
'use client';
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import DashboardCard from './DashboardCard';

const data = [
    { name: 'Students', value: 45, color: '#4A0E0E' }, // Dark Maroon
    { name: 'Performers', value: 35, color: '#EAB308' }, // Yellow/Gold
    { name: 'Organizers', value: 20, color: '#166534' }, // Green
];

interface AudienceInsightsProps {
    staggerIndex?: number;
    className?: string;
}

export default function AudienceInsights({ staggerIndex = 0, className = '' }: AudienceInsightsProps) {
    return (
        <DashboardCard title="Audience Insights" className={`mb-6 ${className}`} staggerIndex={staggerIndex}>


            <div className="grid grid-cols-2 gap-4">
                {/* Top Location */}
                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500 mb-1">Top Location</p>
                    <p className="text-sm font-bold text-gray-900">Odisha, India</p>
                </div>

                {/* Audience Split Text */}
                <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-xs text-gray-500 mb-2">Audience Split</p>
                    <div className="space-y-1">
                        {data.map((entry) => (
                            <div key={entry.name} className="flex justify-between text-[10px]">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
                                    {entry.name}
                                </span>
                                <span className="font-semibold">{entry.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pie Chart Visual */}
            <div className="w-full mt-6 relative">
                <ResponsiveContainer width="100%" height={160} minWidth={0}>
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={45}
                            outerRadius={65}
                            paddingAngle={0}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                {/* Center text if needed, or legend below */}
                <div className="flex justify-center gap-3 mt-[-10px]">
                    {data.map((entry) => (
                        <div key={entry.name} className="flex items-center gap-1 text-[9px] text-gray-500">
                            <span className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: entry.color }}></span>
                            {entry.name}
                        </div>
                    ))}
                </div>
            </div>
        </DashboardCard>
    );
}
