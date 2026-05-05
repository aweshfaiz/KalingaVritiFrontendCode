"use client";

import { useState } from "react";
import Link from "next/link";
import PostPreviewGrid from "./PostPreviewGrid";
import { PostDTO } from "@/types/dtos";

interface PostSectionProps {
    posts: PostDTO[];
}

export default function PostSection({ posts }: PostSectionProps) {
    const [subTab, setSubTab] = useState<"photos" | "videos" | "thoughts">("photos");

    // In a real app, you would filter posts based on type here
    // For now, let's just simulate filtering or show all if simpler
    const filteredPosts = posts.filter(p => {
        if (subTab === 'photos') return p.type === 'photo';
        if (subTab === 'videos') return p.type === 'video';
        if (subTab === 'thoughts') return p.type === 'thought';
        return true;
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6">
            {/* HEADER ROW */}
            <div className="flex justify-between items-center mb-4">
                {/* SUB TABS */}
                <div className="flex gap-2">
                    {(["photos", "videos", "thoughts"] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setSubTab(tab)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${subTab === tab
                                ? "bg-[#7a0f12] text-white shadow-sm"
                                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* VIEW MORE BUTTON */}
                {/* <Link
          href={`#`}
          className="text-xs font-medium text-[#7a0f12] hover:underline"
        >
          View More →
        </Link> */}
            </div>

            {/* GRID PREVIEW */}
            <PostPreviewGrid posts={filteredPosts} type={subTab} />
        </div>
    );
}
