import React from 'react';
import { Radio } from 'lucide-react';

export default function BroadcastWidget() {
    return (
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <Radio className="w-4 h-4 text-gray-600" />
                </div>
                <span className="font-semibold text-gray-900 text-sm">Lineage Broadcast</span>
            </div>
            <button className="px-4 py-1.5 bg-[#8B1E1E] text-white text-xs font-bold rounded-full hover:bg-[#6d1818] transition-colors">
                TRY
            </button>
        </div>
    );
}
