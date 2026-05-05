"use client";

import { Award, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export interface AchievementItem {
    id: string;
    title: string;
    organizedBy: string;
    year: string;
    description?: string;
    certificateUrl?: string;
}

interface AchievementListProps {
    achievements: AchievementItem[];
}

export default function AchievementList({ achievements }: AchievementListProps) {
    if (!achievements || achievements.length === 0) return null;

    return (
        <div className="bg-[#f4f1ec] rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#8B1E1E]" />
                Achievements & Awards
            </h2>

            <div className="space-y-4 sm:space-y-6">
                {achievements.map((award) => (
                    <div
                        key={award.id}
                        className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start gap-4 shadow-sm hover:shadow-md transition-shadow"
                    >
                        {/* Left Section */}
                        <div className="flex gap-4 flex-1 min-w-0">
                            {/* Icon */}
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white shadow-md flex-shrink-0">
                                <Award size={20} />
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-gray-800 font-semibold text-base sm:text-lg break-words">
                                    {award.title}
                                </h3>

                                <p className="text-sm text-gray-500 mt-1 break-words">
                                    {award.organizedBy} • {award.year}
                                </p>

                                {award.description && (
                                    <p className="text-sm text-gray-600 mt-2 leading-relaxed break-words">
                                        {award.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Right Section */}
                        {award.certificateUrl && (
                            <a
                                href={award.certificateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-[#8B1E1E] font-medium hover:underline whitespace-nowrap flex items-center gap-1 self-start sm:self-center ml-14 sm:ml-0"
                            >
                                View Certificate <ExternalLink size={14} />
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
