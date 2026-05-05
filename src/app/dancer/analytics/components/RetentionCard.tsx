'use client';
import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function RetentionCard() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-full">
            <div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">Engagement & Retention</h3>
                <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-4xl font-bold text-gray-900">92%</span>
                    <span className="text-sm text-gray-500 font-light">(Last 6 months)</span>
                </div>

                {/* Segmented Progress Bar */}
                <div className="flex w-full h-3 rounded-full overflow-hidden mb-3">
                    <div className="w-[35%] bg-[#6BAF8E]"></div> {/* Green */}
                    <div className="w-[25%] bg-[#FCEEB5]"></div> {/* Yellow */}
                    <div className="w-[15%] bg-[#FF8A65]"></div> {/* Orange */}
                    <div className="w-[25%] bg-[#E0E0E0]"></div> {/* Gray */}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-3 flex-wrap mb-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#6BAF8E]"></div>
                        <span className="text-[10px] text-gray-500">Active</span>
                    </div>
                    <div className="flex items-center gap-1.5 ">
                        <div className="w-2 h-2 rounded-full bg-[#FCEEB5]"></div>
                        <span className="text-[10px] text-gray-500">Occasional</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#FF8A65]"></div>
                        <span className="text-[10px] text-gray-500">Dropped</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-[#E0E0E0]"></div>
                        <span className="text-[10px] text-gray-500">Inactive</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                <span className="text-[10px] text-gray-500 font-medium">Return</span>
                <span className="text-[10px] font-bold text-gray-900">2%</span>
                <span className="text-[10px] text-gray-400">Inactive</span>
            </div>
        </div>
    );
}
