"use client";

import { useState } from "react";
import PostSection from "./PostSection";
import { PostDTO } from "@/types/dtos";
import { Briefcase, Award, Grid, Calendar } from "lucide-react";

interface TabsSectionProps {
    posts: PostDTO[];
    userId: string; // Needed for fetching or filtering
}

const TABS = [
    { key: "post", label: "Posts", icon: Grid },
    { key: "workshop", label: "Workshops", icon: Briefcase }, // using Briefcase as placeholder
    { key: "event", label: "Events", icon: Calendar },
];

export default function TabsSection({ posts, userId }: TabsSectionProps) {
    const [mainTab, setMainTab] = useState("post");

    const renderSection = () => {
        switch (mainTab) {
            case "workshop":
                return (
                    <div className="py-10 text-center text-gray-500 bg-white rounded-xl border border-gray-100 border-dashed">
                        <p>No workshops listed.</p>
                    </div>
                );
            case "event":
                return (
                    <div className="py-10 text-center text-gray-500 bg-white rounded-xl border border-gray-100 border-dashed">
                        <p>No events listed.</p>
                    </div>
                );
            default:
                return <PostSection posts={posts} />;
        }
    };

    return (
        <div>
            {/* TABS HEADER - Similar to generaluserpublicview but integrated */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 sticky top-[72px] z-20">
                <div className="px-2 pt-2">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                        {TABS.map((tab) => {
                            const isActive = mainTab === tab.key;
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setMainTab(tab.key)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${isActive
                                        ? "bg-[#7a0f12] text-white shadow-md"
                                        : "text-gray-600 hover:bg-gray-50"
                                        }`}
                                >
                                    <Icon size={16} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="min-h-[300px]">
                {renderSection()}
            </div>
        </div>
    );
}
