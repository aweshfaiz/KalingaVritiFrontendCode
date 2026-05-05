// src/app/User_module/opportunities/components/RecommendedSection.tsx
import React from 'react';
import { ArrowRight, UserPlus } from 'lucide-react';

const recommendations = [
    {
        id: 1,
        title: "Regional Odissi Championship",
        organizer: "Kalakshetra Foundation",
        image: "/api/placeholder/400/250",
    },
    {
        id: 2,
        title: "Advanced Pallavi Workshop",
        organizer: "Nrityagram",
        image: "/api/placeholder/400/250",
    },
    {
        id: 3,
        title: "International Dance Residency",
        organizer: "Attakkalari Centre",
        image: "/api/placeholder/400/250",
    },
    {
        id: 4,
        title: "Guru-Shishya Learning Program",
        organizer: "Srjan Dance Academy",
        image: "/api/placeholder/400/250",
    }
];

export default function RecommendedSection() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">Recommended for You</h3>
                    <p className="text-xs text-gray-500 mt-1">Based on your style, experience, and network.</p>
                </div>
                <button className="text-xs font-bold text-[#C62828] flex items-center gap-1 hover:underline">
                    View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {recommendations.map((item) => (
                    <div key={item.id} className="group border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-all">
                        <div className="h-32 overflow-hidden">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-4">
                            <h4 className="text-sm font-bold text-gray-900 mb-1 truncate">{item.title}</h4>
                            <p className="text-xs text-gray-500 mb-4 truncate">{item.organizer}</p>

                            <button className="w-full py-1.5 border border-[#C62828] text-[#C62828] text-xs font-semibold rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5">
                                <UserPlus className="w-3.5 h-3.5" /> Connect
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
