'use client';
import React from 'react';

const requests = [
    { id: 1, name: 'Aparna Rao', time: '1 d ago', avatar: 'AR' },
    { id: 2, name: 'Aparna Rao', time: '1 d ago', avatar: 'AR' }, // Duplicate in screenshot?
    { id: 3, name: 'Aparna Rao', time: '1 d ago', avatar: 'AR' }, // Seems repetitive in screenshot
];

function RequestItem({ name, time, avatar }: { name: string, time: string, avatar: string }) {
    return (
        <div className="bg-orange-50/50 p-3 rounded-xl mb-3 border border-orange-100/50">
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
                        {avatar}
                    </div>
                    <span className="text-xs font-bold text-gray-900">{name}</span>
                </div>
                <span className="text-[10px] text-gray-400">{time}</span>
            </div>
            <div className="flex gap-2">
                <button className="flex-1 bg-[#F5D0CD] text-[#8B1E1E] text-[10px] font-bold py-1 rounded-full hover:bg-[#EBC7C7]">
                    Accept
                </button>
                <button className="flex-1 bg-gray-200 text-gray-600 text-[10px] font-bold py-1 rounded-full hover:bg-gray-300">
                    Decline
                </button>
                <button className="flex-1 bg-[#FCEEB5] text-[#8B5E1E] text-[10px] font-bold py-1 rounded-full hover:bg-[#F9E493]">
                    View Profile
                </button>
            </div>
        </div>
    );
}

export default function RequestsList() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">Requests</h3>
            <div className="space-y-1">
                {requests.map((req) => (
                    <RequestItem key={req.id} {...req} />
                ))}
            </div>
        </div>
    );
}
