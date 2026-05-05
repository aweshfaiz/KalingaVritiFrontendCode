import React from 'react';

interface StatCardProps {
    value: string;
    label: string;
    sublabel?: string;
    trend?: 'up' | 'down' | 'neutral';
}

function StatCard({ value, label, sublabel, trend }: StatCardProps) {
    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
            <div className="flex items-baseline gap-1">
                <span className="text-4xl font-serif font-bold text-gray-900">{value}</span>
            </div>
            <div>
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wide leading-tight">{label}</p>
                {sublabel && (
                    <p className={`text-[10px] font-medium mt-1 ${trend === 'up' ? 'text-green-600' : 'text-gray-500'}`}>
                        {sublabel}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function StatsOverview() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard value="8" label="Total Disciples" />
            <StatCard value="6" label="Active Disciples" sublabel="+ 1 This Month" trend="up" />
            <StatCard value="1" label="Inactive / Archived" sublabel="+ 0 This Month" trend="neutral" />
            <StatCard value="2" label="Pending Requests" />
        </div>
    );
}
