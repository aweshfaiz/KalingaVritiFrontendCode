// src/app/Institution_Module/components/AudienceChart.tsx
import React from 'react';

export default function AudienceChart() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] h-full">
            <h3 className="text-sm font-semibold text-gray-700 mb-6">Audience Type</h3>

            <div className="flex flex-col items-center justify-center">
                {/* Doughnut Chart SVG */}
                <div className="relative w-48 h-48 mb-8">
                    <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                        {/* Red Segment (Students 45%) */}
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="#C62828" strokeWidth="20"
                            strokeDasharray="113 251" strokeDashoffset="0" />

                        {/* Green Segment (Parents 30%) */}
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1F8B4D" strokeWidth="20"
                            strokeDasharray="75 251" strokeDashoffset="-113" />

                        {/* Yellow Segment (Enthusiasts 25%) */}
                        <circle cx="50" cy="50" r="40" fill="transparent" stroke="#D4A017" strokeWidth="20"
                            strokeDasharray="63 251" strokeDashoffset="-188" />
                    </svg>
                    {/* Center hole handled by stroke/fill transparent above */}
                </div>

                {/* Legend */}
                <div className="w-full space-y-3 px-4">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-[#C62828]"></span>
                        <span className="text-xs text-gray-600">Students (45%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-[#1F8B4D]"></span>
                        <span className="text-xs text-gray-600">Parents (30%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded bg-[#D4A017]"></span>
                        <span className="text-xs text-gray-600">Dance Enthusiasts (25%)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
