'use client';
import React from 'react';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { year: '2021', value: 25 },
    { year: '2022', value: 35 },
    { year: '2023', value: 50 },
    { year: '2024', value: 45 },
    { year: '2025', value: 60 },
];

export default function EngagementTrendChart() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 relative">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-bold text-gray-900">Engagement Frequency</h3>
                <div className="px-2 py-1 bg-white border border-gray-200 rounded text-[10px] text-gray-500 flex items-center gap-1 cursor-pointer">
                    Year ▾
                </div>
            </div>

            <div className="h-48 w-full relative">
                {/* Floating Avatar Overlay Simulation */}
                <div className="absolute left-[38%] top-[10%] z-10 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border-4 border-yellow-400 overflow-hidden shadow-lg relative">
                        {/* Placeholder Avatar */}
                        <div className="w-full h-full bg-yellow-100 flex items-center justify-center">
                            <span className="text-xl">👨</span>
                        </div>
                    </div>
                </div>

                {/* Tooltip Simulation */}
                <div className="absolute left-[5%] top-[50%] z-10 bg-white p-2 rounded-lg shadow-md border border-gray-100">
                    <p className="text-xl font-bold text-gray-900 leading-none">32</p>
                    <p className="text-[9px] text-gray-500 leading-tight">Total number<br />of Shishyas</p>
                </div>

                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <XAxis
                            dataKey="year"
                            axisLine={true}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#A1887F', fontWeight: 'bold' }} // Brownish text like in screenshot
                            dy={10}
                            stroke="#8D6E63"
                            strokeWidth={2}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            cursor={{ stroke: '#8B1E1E', strokeWidth: 1, strokeDasharray: '3 3' }}
                        />
                        <Line
                            type="linear"
                            dataKey="value"
                            stroke="#5D1515" // Dark Red/Brown
                            strokeWidth={1.5}
                            dot={{ r: 3, fill: '#5D1515', strokeWidth: 0 }}
                            activeDot={{ r: 5, fill: '#8B1E1E' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-2">
                <p className="text-[10px] text-green-600 font-bold">
                    +21 <span className="text-gray-500 font-medium">New Shishyas</span>
                </p>
            </div>
        </div>
    );
}
