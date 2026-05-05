"use client";

import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

export interface ExperienceItem {
    id: string;
    year: string;
    title: string;
    role: string;
    description?: string;
}

interface ExperienceListProps {
    experiences: ExperienceItem[];
}

export default function ExperienceList({ experiences }: ExperienceListProps) {
    if (!experiences || experiences.length === 0) return null;

    return (
        <div className="bg-[#f3efe9] rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm mb-6">

            <h2 className="text-lg font-semibold text-gray-800 mb-8 sm:mb-12 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#8B1E1E]" />
                Experience Timeline
            </h2>

            <div className="relative">

                {/* Vertical Line */}
                <div className="absolute left-[80px] top-0 bottom-0 w-[2px] bg-gray-300" />

                <div className="space-y-10 sm:space-y-14">
                    {experiences.map((item) => (
                        <div key={item.id} className="relative pl-[100px]">

                            {/* Dot */}
                            <div className="absolute left-[71px] top-2 w-5 h-5 
                              bg-[#8B1E1E] rounded-full 
                              border-4 border-[#f3efe9] 
                              shadow-md z-10" />

                            {/* Year */}
                            <div className="absolute left-0 top-1 text-sm text-gray-600 font-bold w-[70px] text-right pr-4">
                                {item.year}
                            </div>

                            {/* Card */}
                            <div className="bg-[#f6f3ee] rounded-xl border border-gray-200 
                              p-5 shadow-sm hover:shadow-md transition">

                                <h3 className="text-gray-800 font-semibold text-base">
                                    {item.title}
                                </h3>

                                <span className="inline-block mt-3 mb-3 px-3 py-1 
                                 text-xs font-medium text-white 
                                 bg-[#8B1E1E] rounded-full">
                                    {item.role}
                                </span>

                                {item.description && (
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {item.description}
                                    </p>
                                )}
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
