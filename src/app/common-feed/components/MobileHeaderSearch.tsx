'use client';

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import SearchBar from './SearchBar';

interface MobileHeaderSearchProps {
    searchAction: (query: string) => Promise<{ users: any[]; totalCount: number }>;
    currentUserId?: string;
}

export default function MobileHeaderSearch({ searchAction, currentUserId }: MobileHeaderSearchProps) {
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

    return (
        <>
            {/* Mobile Search Toggle Button */}
            <button
                onClick={() => setIsMobileSearchOpen(true)}
                className="sm:hidden p-2 text-gray-600 hover:text-[#8B1E1E] transition-colors"
                aria-label="Open search"
            >
                <Search className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Mobile Search Overlay */}
            {isMobileSearchOpen && (
                <div className="fixed inset-0 bg-white z-[60] flex flex-col sm:hidden animate-in fade-in slide-in-from-top duration-200">
                    <div className="flex items-center gap-2 p-4 border-b border-gray-100">
                        <div className="flex-1">
                            <SearchBar searchAction={searchAction} currentUserId={currentUserId} />
                        </div>
                        <button
                            onClick={() => setIsMobileSearchOpen(false)}
                            className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                            aria-label="Close search"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                    {/* The SearchBar's results dropdown will appear below the input as it's part of the component */}
                </div>
            )}
        </>
    );
}
