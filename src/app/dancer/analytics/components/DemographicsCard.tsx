'use client';
import React from 'react';
import { MapPin } from 'lucide-react';

export default function DemographicsCard() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Long-term & Next-gen Shishyas</h3>

            <div className="mb-6">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">5</span>
                    <span className="text-sm text-gray-600">Training for <strong className="text-gray-900">3+</strong> Years</span>
                </div>
                <p className="text-[10px] text-green-600 font-bold mt-1">+ 2 <span className="text-gray-400 font-medium">This Year</span></p>
            </div>

            <div className="pt-4 border-t border-gray-50">
                <h4 className="text-xs font-bold text-gray-700 mb-3">Most Shishyas Based On Location</h4>
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-gray-900" />
                            <span className="text-[10px] text-gray-500 font-medium">Pune, Mumbai</span>
                        </div>
                        <div className="flex items-center gap-2 w-24">
                            <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gray-900 w-[70%]"></div>
                            </div>
                            <span className="text-[10px] font-bold text-gray-900">7 students</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 text-gray-900" />
                            <span className="text-[10px] text-gray-500 font-medium">Jaipur</span>
                        </div>
                        <div className="flex items-center gap-2 w-24">
                            <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gray-900 w-[70%]"></div>
                            </div>
                            <span className="text-[10px] font-bold text-gray-900">7 students</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
