// src/app/Institution_Module/posts/components/AnnouncementsSection.tsx
import React from 'react';
import { MessageSquare, Share2, ChevronRight, Bookmark, Megaphone } from 'lucide-react'; // Using Megaphone for announcement icon

export default function AnnouncementsSection() {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-6 pl-2">
                <h3 className="text-lg font-semibold text-gray-800">Announcements</h3>
                <button className="text-xs text-red-600 font-medium flex items-center hover:underline">
                    View More <ChevronRight className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="space-y-4">
                {[1, 2].map((i) => (
                    <div key={i} className="flex gap-4 p-4 bg-[#FDF8F5] rounded-xl border-l-4 border-[#C62828]">
                        <div className="mt-1">
                            <Megaphone className="w-4 h-4 text-[#C62828]" />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-800 font-medium mb-2">
                                Registration open for Summer Intensive Program (May-June 2025). Early bird discount till Feb 28.
                            </p>
                            <p className="text-xs text-gray-400 mb-3">5 days ago</p>

                            <div className="flex items-center gap-6 text-gray-400 text-[11px]">
                                <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                                    {/* Using heart inline SVG to match style if needed, or lucide Heart */}
                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                                    224
                                </span>

                                <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer ml-auto">
                                    <MessageSquare className="w-3.5 h-3.5" /> 11
                                </span>
                                <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                                    <Share2 className="w-3.5 h-3.5" /> 39
                                </span>
                                <span className="flex items-center gap-1 hover:text-gray-800 cursor-pointer">
                                    <Bookmark className="w-3.5 h-3.5" />
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
