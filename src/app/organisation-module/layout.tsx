// src/app/Institution_Module/layout.tsx
import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

export default function InstitutionLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen font-sans">
            {/* Part 1 & 2: Header with Banner + White Profile Section */}
            <Header />

            {/* Part 3: Light Beige Body Area */}
            <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
                <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
                    {/* Sidebar - Hidden on mobile */}
                    <Sidebar />

                    {/* Page content - Full width on mobile */}
                    <main className="flex-1 min-w-0">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
