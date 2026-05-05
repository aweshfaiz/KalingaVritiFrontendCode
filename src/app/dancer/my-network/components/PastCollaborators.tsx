// src/app/User_module/my-network/components/PastCollaborators.tsx
import React from 'react';
import { History, RefreshCw } from 'lucide-react';

const collaborators = [
    {
        id: 1,
        name: 'Kavita Iyer',
        role: 'Guest Artist',
        date: 'March 2024',
        event: 'Advanced Odissi Workshop',
        image: '/api/placeholder/400/200'
    },
    {
        id: 2,
        name: 'Sanjay Mishra',
        role: 'Violinist',
        date: 'December 2023',
        event: 'National Odissi Festival',
        image: '/api/placeholder/400/200'
    },
    {
        id: 3,
        name: 'Radha Krishnan',
        role: 'Choreographer',
        date: 'August 2024',
        event: 'Pallavi Fusion Choreography',
        image: '/api/placeholder/400/200'
    },
    {
        id: 4,
        name: 'Meera Patel',
        role: 'Guru',
        date: 'April 2024',
        event: 'Traditional Odissi Repertoire',
        image: '/api/placeholder/400/200'
    }
];

export default function PastCollaborators() {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="mb-6">
                <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide">Collaborators You Worked With</h3>
                <p className="text-xs text-gray-500 mt-1">Artists from your past projects.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {collaborators.map((collab) => (
                    <div key={collab.id} className="group">
                        <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                            <img src={collab.image} alt={collab.event} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute top-2 right-2 bg-white/90 text-[9px] font-bold px-2 py-0.5 rounded text-[#8B1E1E] uppercase tracking-wide">
                                {collab.role}
                            </div>
                        </div>

                        <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0 border border-white shadow-sm">
                                <img src={`/api/placeholder/100/100`} alt={collab.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900">{collab.name}</h4>
                                <p className="text-[9px] text-gray-500">{collab.date}</p>
                            </div>
                        </div>

                        <p className="text-[10px] text-gray-600 font-medium mb-3 line-clamp-1">{collab.event}</p>

                        <button className="w-full flex items-center justify-center gap-1.5 py-1.5 border border-[#8B1E1E]/30 text-[#8B1E1E] text-[10px] font-semibold rounded hover:bg-red-50 transition-colors">
                            <RefreshCw className="w-3 h-3" /> Re-collab
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
