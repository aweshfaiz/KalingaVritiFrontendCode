// src/app/Institution_Module/components/Header.tsx
import React from 'react';
import { Share2, PenLine, Globe, Eye } from 'lucide-react';

export default function Header() {
    return (
        <header className="relative">
            {/* Part 1: Dark Maroon Gradient Banner */}
            <div className="h-32 sm:h-40 md:h-48 w-full bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E]"></div>

            {/* Part 2: White Profile Info Section */}
            <div className="bg-white pb-4 sm:pb-6">
                <div className="px-4 sm:px-6 md:px-8 relative">
                    {/* Profile Circle - Overlapping */}
                    <div className="absolute -top-12 sm:-top-14 md:-top-16 left-4 sm:left-6 md:left-8">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border-4 border-white bg-[#4A0E0E] shadow-lg"></div>
                    </div>

                    {/* Action Buttons - Right aligned */}
                    <div className="flex justify-end pt-3 sm:pt-4 gap-2 sm:gap-3 flex-wrap">
                        <button className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                            <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>Share</span>
                        </button>
                        <button className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                            <Eye className="w-4 h-4" />
                            <span>View as Public</span>
                        </button>
                        <button className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                            <PenLine className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>Edit Page</span>
                        </button>
                    </div>

                    {/* Profile Info */}
                    <div className="pt-10 sm:pt-12 md:pt-14 pb-2">
                        <h1 className="text-lg sm:text-xl font-bold text-gray-900">Institute/Academy Name</h1>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">Short Description</p>
                        <div className="flex items-center space-x-1 text-xs sm:text-sm text-red-600 mt-1.5 sm:mt-2 font-medium">
                            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span>www.nrityautsav.org</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
