"use client";

import { useState } from "react";

interface AboutSectionProps {
    bio: string | null | undefined;
}

export default function AboutSection({ bio }: AboutSectionProps) {
    const [expanded, setExpanded] = useState(false);

    if (!bio) return null;

    const shortText = bio.length > 250 ? bio.slice(0, 250) + "..." : bio;
    const isLong = bio.length > 250;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 text-lg">About</h3>

            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
                {expanded ? bio : shortText}
            </p>

            {isLong && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-[#7a0f12] text-sm mt-3 font-medium hover:underline"
                >
                    {expanded ? "Read less" : "Read more"}
                </button>
            )}
        </div>
    );
}
