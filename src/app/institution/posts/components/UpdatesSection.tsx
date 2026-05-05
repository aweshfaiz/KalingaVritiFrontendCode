// src/app/Institution_Module/posts/components/UpdatesSection.tsx
import React from 'react';
import { Heart, MessageCircle, Share2, ChevronRight, Bookmark } from 'lucide-react';

export default function UpdatesSection() {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Updates</h3>
                <button className="text-xs text-red-600 font-medium flex items-center hover:underline">
                    View More <ChevronRight className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">
                            New batch for Advanced Odissi starting February 1st! Limited seats available. Register now.
                        </h4>
                        <p className="text-xs text-gray-400 mb-3">2 days ago</p>

                        <div className="flex items-center gap-6 text-gray-400 text-[11px]">
                            <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                                <Heart className="w-3.5 h-3.5" /> 312
                            </span>
                            <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                                <MessageCircle className="w-3.5 h-3.5" /> 58
                            </span>
                            <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                                <Share2 className="w-3.5 h-3.5" /> 42
                            </span>
                            <span className="flex items-center gap-1 hover:text-gray-800 cursor-pointer ml-auto">
                                <Bookmark className="w-3.5 h-3.5" />
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
