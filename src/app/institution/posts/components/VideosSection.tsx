// src/app/Institution_Module/posts/components/VideosSection.tsx
import React from 'react';
import { Heart, MessageCircle, Share2, ChevronRight, Play } from 'lucide-react';

export default function VideosSection() {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Videos</h3>
                <button className="text-xs text-red-600 font-medium flex items-center hover:underline">
                    View More <ChevronRight className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="group cursor-pointer">
                        {/* Video Thumbnail with Play Button */}
                        <div className="bg-gray-400 aspect-[4/3] rounded-lg mb-3 relative flex items-center justify-center overflow-hidden">
                            <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <Play className="w-4 h-4 text-red-600 fill-current ml-0.5" />
                                </div>
                            </div>
                            {/* Timestamp overlay */}
                            <span className="absolute bottom-2 left-2 text-[10px] text-white bg-black/40 px-1 rounded">04:30</span>
                        </div>



                        {/* Actions */}
                        <div className="flex items-center justify-between px-1 text-gray-400 text-[10px]">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1 hover:text-red-500">
                                    <Heart className="w-3 h-3" /> 232
                                </span>
                                <span className="flex items-center gap-1 hover:text-blue-500">
                                    <MessageCircle className="w-3 h-3" /> 42
                                </span>
                            </div>
                            <span className="flex items-center gap-1 hover:text-gray-600">
                                <Share2 className="w-3 h-3" /> 30
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
