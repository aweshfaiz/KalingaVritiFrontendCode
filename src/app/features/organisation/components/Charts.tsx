// src/app/Institution_Module/components/Charts.tsx
import React from 'react';

// Using simple SVG visualization for pixel-perfect match without heavy chart library setup for this static demo
// In production, use Recharts or Chart.js

export default function Charts() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Page Views Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <h3 className="text-sm font-semibold text-gray-700 mb-6">Page Views (Last 30 Days)</h3>
                <div className="h-64 relative">
                    {/* Chart grid lines */}
                    <div className="absolute inset-0 flex flex-col justify-between text-xs text-gray-400">
                        {[600, 450, 300, 150, 0].map(val => (
                            <div key={val} className="w-full border-b border-dashed border-gray-100 last:border-0 flex items-center">
                                <span className="w-8 -mt-2">{val}</span>
                            </div>
                        ))}
                    </div>

                    {/* Line Path */}
                    <svg className="absolute inset-0 w-full h-full pt-2 pl-10 pb-6" viewBox="0 0 400 200" preserveAspectRatio="none">
                        <path d="M0,150 L60,130 L120,100 L180,80 L240,60 L300,40 L360,30"
                            fill="none"
                            stroke="#C62828"
                            strokeWidth="3" />
                        {[
                            { x: 0, y: 150 }, { x: 60, y: 130 }, { x: 120, y: 100 }, { x: 180, y: 80 },
                            { x: 240, y: 60 }, { x: 300, y: 40 }, { x: 360, y: 30 }
                        ].map((p, i) => (
                            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#C62828" stroke="white" strokeWidth="2" />
                        ))}
                    </svg>

                    {/* X Axis Labels */}
                    <div className="absolute bottom-0 left-10 right-0 flex justify-between text-[10px] text-gray-400">
                        <span>Dec 20</span>
                        <span>Dec 25</span>
                        <span>Dec 30</span>
                        <span>Jan 5</span>
                        <span>Jan 10</span>
                        <span>Jan 15</span>
                        <span>Jan 20</span>
                    </div>
                </div>
            </div>

            {/* Post Engagement Chart */}
            <div className="bg-white p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <h3 className="text-sm font-semibold text-gray-700 mb-6">Post Engagement</h3>
                <div className="h-64 relative flex items-end justify-between pl-8 pb-6 gap-4">
                    {/* Y Axis */}
                    <div className="absolute left-0 top-0 bottom-6 w-8 flex flex-col justify-between text-xs text-gray-400">
                        <span>120</span>
                        <span>90</span>
                        <span>60</span>
                        <span>30</span>
                        <span>0</span>
                    </div>

                    {/* Bars Group 1 */}
                    <div className="flex-1 flex items-end justify-center gap-1 h-full">
                        <div className="w-3 bg-[#C62828] h-[40%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#1F8B4D] h-[15%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#D4A017] h-[10%] rounded-t-sm"></div>
                    </div>
                    {/* Bars Group 2 */}
                    <div className="flex-1 flex items-end justify-center gap-1 h-full">
                        <div className="w-3 bg-[#C62828] h-[60%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#1F8B4D] h-[20%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#D4A017] h-[15%] rounded-t-sm"></div>
                    </div>
                    {/* Bars Group 3 */}
                    <div className="flex-1 flex items-end justify-center gap-1 h-full">
                        <div className="w-3 bg-[#C62828] h-[75%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#1F8B4D] h-[25%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#D4A017] h-[18%] rounded-t-sm"></div>
                    </div>
                    {/* Bars Group 4 */}
                    <div className="flex-1 flex items-end justify-center gap-1 h-full">
                        <div className="w-3 bg-[#C62828] h-[85%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#1F8B4D] h-[35%] rounded-t-sm"></div>
                        <div className="w-3 bg-[#D4A017] h-[25%] rounded-t-sm"></div>
                    </div>
                </div>

                {/* Legend */}
                <div className="flex justify-center gap-6 mt-2 text-xs font-medium text-gray-600">
                    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#1F8B4D]"></span> comments</div>
                    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#C62828]"></span> likes</div>
                    <div className="flex items-center gap-1"><span className="w-2 h-2 bg-[#D4A017]"></span> shares</div>
                </div>
            </div>
        </div>
    );
}
