// src/app/User_module/my-network/components/SuggestedConnections.tsx
import React from 'react';
import { Sparkles, UserPlus } from 'lucide-react';

const suggestions = [
    { id: 1, name: 'Divya Menon', role: 'Odissi', desc: 'Same dance style', sub: '18 mutual connections' },
    { id: 2, name: 'Karthik Bose', role: 'Odissi, Bharatanatyam', desc: 'Based in Mumbai', sub: '12 mutual connections' },
    { id: 3, name: 'Shruti Kapoor', role: 'Odissi', desc: 'Trained under Guru Meera Patel', sub: '15 mutual connections' },
    { id: 4, name: 'Rohan Das', role: 'Odissi, Contemporary', desc: 'Choreographer in your city', sub: '7 mutual connections' },
    { id: 5, name: 'Ananya Reddy', role: 'Odissi', desc: 'Similar experience level', sub: '9 mutual connections' },
    { id: 6, name: 'Sameer Joshi', role: 'Odissi, Kathak', desc: 'Frequent collaborator', sub: '25 mutual connections' },
];

export default function SuggestedConnections() {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-4 h-4 text-[#8B1E1E]" />
                <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide">Suggested Connections</h3>
                <span className="text-xs text-gray-400 ml-auto font-normal normal-case">Artists you may know</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suggestions.map((person) => (
                    <div key={person.id} className="border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow bg-white flex flex-col items-center text-center gap-3">
                        <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden shrink-0 border-2 border-white shadow-sm mb-1">
                            <img src={`/api/placeholder/100/100`} alt={person.name} className="w-full h-full object-cover" />
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-gray-900">{person.name}</h4>
                            <p className="text-xs text-gray-600 mt-0.5">{person.role}</p>
                        </div>

                        <div className="space-y-0.5">
                            <p className="text-[10px] text-[#C62828] font-medium">• {person.desc}</p>
                            <p className="text-[9px] text-gray-400">{person.sub}</p>
                        </div>

                        <button className="w-full mt-2 flex items-center justify-center gap-1.5 py-2 bg-[#C62828] text-white text-xs font-semibold rounded-lg hover:bg-[#B71C1C] transition-colors">
                            <UserPlus className="w-3.5 h-3.5" /> Collab
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <button className="px-6 py-2 border border-[#8B1E1E] text-[#8B1E1E] text-xs font-semibold rounded-lg hover:bg-red-50 transition-colors">
                    View More Suggestions
                </button>
            </div>
        </div>
    );
}
