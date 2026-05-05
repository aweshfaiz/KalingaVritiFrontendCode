// src/app/Institution_Module/components/Highlights.tsx
import React from 'react';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

export default function Highlights() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] h-full">
            <h3 className="text-sm font-semibold text-gray-700 mb-6">Highlights</h3>

            <div className="space-y-4">
                {/* Top Post */}
                <div className="bg-[#FDF8F5] p-4 rounded-xl">
                    <p className="text-xs text-gray-500 mb-2">Top Post This Month</p>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">
                        New batch for Advanced Odissi starting Feb 1st!
                    </h4>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1 text-red-500">
                            <Heart className="w-3 h-3 fill-current" />
                            <span>312</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            <span>58</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Share2 className="w-3 h-3" />
                            <span>42</span>
                        </div>
                    </div>
                </div>

                {/* Most Viewed Course */}
                <div className="bg-[#FDF8F5] p-4 rounded-xl">
                    <p className="text-xs text-gray-500 mb-2">Most Viewed Course</p>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">
                        Beginner Odissi (6 Months)
                    </h4>
                    <p className="text-xs text-gray-500">1,240 views this month</p>
                </div>
            </div>
        </div>
    );
}
