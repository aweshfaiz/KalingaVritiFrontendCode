'use client';
import React from 'react';

const data = [
    { day: 'Sun', value: 30 },
    { day: 'Mon', value: 45 },
    { day: 'Tue', value: 80 }, // Highlighted in screenshot
    { day: 'Wed', value: 40 },
    { day: 'Thu', value: 35 },
    { day: 'Fri', value: 50 },
    { day: 'Sat', value: 55 },
];

export default function EngagementFrequency() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-gray-900">Engagement Frequency</h3>
                <span className="text-[10px] text-gray-400">Week ▾</span>
            </div>
            <div className="flex items-end justify-between h-24 gap-2">
                {data.map((d) => (
                    <div key={d.day} className="flex flex-col items-center gap-2 w-full">
                        <div className="relative w-full flex justify-center h-20 items-end">
                            <div
                                className={`w-3 rounded-t-full transition-all duration-300 ${d.day === 'Tue' ? 'bg-[#5D1515] h-16' : 'bg-[#EBC7C7] h-6'}`}
                                style={{ height: `${d.value}%` }}
                            ></div>
                        </div>
                        <span className="text-[10px] text-gray-500 font-medium">{d.day}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
