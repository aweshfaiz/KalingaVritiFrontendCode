'use client';
import React from 'react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { RefreshCw } from 'lucide-react';

const data = [
    { year: '2012', disciples: 2 },
    { year: '2013', disciples: 4 },
    { year: '2016', disciples: 10 },
    { year: '2021', disciples: 15 },
    { year: '2024', disciples: 20 },
];

export default function GrowthChart() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-gray-900">Lineage Growth Over Time</h3>
                <button className="text-gray-400 hover:text-gray-600">
                    <RefreshCw className="w-4 h-4" />
                </button>
            </div>
            <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorDisciples" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8B1E1E" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#8B1E1E" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            itemStyle={{ color: '#8B1E1E', fontWeight: 'bold' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="disciples"
                            stroke="#8B1E1E"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorDisciples)"
                        />
                        <XAxis
                            dataKey="year"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: '#6B7280' }}
                            dy={10}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-between px-2 mt-2">
                {data.map((d) => (
                    <div key={d.year} className="text-center">
                        <p className="text-[10px] text-gray-400">{d.disciples}<br />Disciples</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
