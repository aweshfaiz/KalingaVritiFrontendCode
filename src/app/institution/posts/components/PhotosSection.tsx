// src/app/Institution_Module/posts/components/PhotosSection.tsx
import React from 'react';
import { Heart, MessageCircle, Share2, ChevronRight } from 'lucide-react';

export default function PhotosSection() {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Photos</h3>
                <button className="text-xs text-red-600 font-medium flex items-center hover:underline">
                    View More <ChevronRight className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="group">
                        <div className="bg-gray-200 aspect-square rounded-lg mb-3"></div>
                        <div className="flex items-center justify-between px-1 text-gray-400 text-[10px]">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                                    <Heart className="w-3 h-3" /> 248
                                </span>
                                <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                                    <MessageCircle className="w-3 h-3" /> 32
                                </span>
                            </div>
                            <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                                <Share2 className="w-3 h-3" /> 25
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
