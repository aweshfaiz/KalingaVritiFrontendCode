import React from 'react';

export default function LineageHeader() {
    return (
        <div className="flex items-center gap-3 mb-6">
            <h1 className="text-2xl font-bold text-[#8B1E1E] font-serif">Lineage</h1>
            <div className="h-6 w-[1px] bg-gray-300"></div>
            <div className="flex items-center gap-2">
                <span className="text-gray-900 font-semibold">Guru: Madhavi Das</span>
                <span className="px-2 py-0.5 bg-[#8B1E1E] text-white text-[10px] uppercase font-bold tracking-wider rounded-full">
                    GURU
                </span>
            </div>
        </div>
    );
}
