// src/app/User_module/dashboard/components/ContentHealth.tsx
import React from 'react';
import { CheckCircle, Lightbulb } from 'lucide-react';
import DashboardCard from './DashboardCard';

interface ContentHealthProps {
    staggerIndex?: number;
    className?: string;
}

export default function ContentHealth({ staggerIndex = 0, className = '' }: ContentHealthProps) {
    return (
        <DashboardCard title="Content Health" className={`mb-6 ${className}`} staggerIndex={staggerIndex}>

            <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                        <p className="text-xs text-gray-500">Posting Frequency</p>
                    </div>
                    <div className="flex items-center text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle className="w-3.5 h-3.5 mr-1" /> Good
                    </div>
                </div>

                <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <div>
                        <p className="text-xs text-gray-500">Last Post</p>
                    </div>
                    <p className="text-xs font-medium text-gray-900">2 days ago</p>
                </div>

                <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 flex gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
                    <div>
                        <p className="text-[10px] text-amber-800 font-semibold mb-0.5">System Suggestion</p>
                        <p className="text-[10px] text-amber-700 leading-relaxed">
                            Posting 2-3 times a week improves audience engagement.
                        </p>
                    </div>
                </div>
            </div>
        </DashboardCard>
    );
}
