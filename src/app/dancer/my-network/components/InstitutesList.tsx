// src/app/User_module/my-network/components/InstitutesList.tsx
import React from 'react';
import { Building2, MapPin, UserPlus, Check } from 'lucide-react';

const institutes = [
    {
        id: 1,
        name: 'Nrityagram Dance Ensemble',
        location: 'Bangalore, Karnataka',
        type: 'Odissi, Contemporary',
        readers: '2.4k followers',
        image: '/api/placeholder/400/200',
        following: true
    },
    {
        id: 2,
        name: 'Kalakshetra Foundation',
        location: 'Chennai, Tamil Nadu',
        type: 'Bharatanatyam, Odissi',
        readers: '5.1k followers',
        image: '/api/placeholder/400/200',
        following: false
    },
    {
        id: 3,
        name: 'Odissi Research Centre',
        location: 'Bhubaneswar, Odisha',
        type: 'Odissi',
        readers: '3.2k followers',
        image: '/api/placeholder/400/200',
        following: false
    },
    {
        id: 4,
        name: 'Sangeet Natak Akademi',
        location: 'New Delhi, NCR',
        type: 'All Classical Forms',
        readers: '8.1k followers',
        image: '/api/placeholder/400/200',
        following: false
    },
    {
        id: 5,
        name: 'Srijan Dance Academy',
        location: 'Bhubaneswar, Odisha',
        type: 'Odissi',
        readers: '1.9k followers',
        image: '/api/placeholder/400/200',
        following: false
    },
    {
        id: 6,
        name: 'Triveni Kala Sangam',
        location: 'New Delhi, NCR',
        type: 'Odissi, Kathak, Bharatanatyam',
        readers: '4.5k followers',
        image: '/api/placeholder/400/200',
        following: false
    }
];

export default function InstitutesList() {
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="mb-6">
                <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide">Institutes & Academies</h3>
                <p className="text-xs text-gray-500 mt-1">Premier Odissi institutions and academies.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {institutes.map((inst) => (
                    <div key={inst.id} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow group bg-white">
                        <div className="h-28 bg-gray-100 relative">
                            <img src={inst.image} alt={inst.name} className="w-full h-full object-cover" />
                            <div className="absolute top-2 left-2 bg-black/60 text-white text-[9px] px-2 py-0.5 rounded-full backdrop-blur-sm">
                                {inst.readers}
                            </div>
                        </div>

                        <div className="p-4 pt-10 relative">
                            {/* Logo/Avatar overlap */}
                            <div className="absolute -top-6 left-4 w-12 h-12 rounded-lg bg-white p-1 shadow-sm border border-gray-100">
                                <div className="w-full h-full bg-gray-50 rounded flex items-center justify-center text-gray-300">
                                    <Building2 className="w-6 h-6" />
                                </div>
                            </div>

                            <h4 className="text-sm font-bold text-gray-900 mb-1">{inst.name}</h4>

                            <div className="space-y-1 mb-4">
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                                    <MapPin className="w-3 h-3" /> {inst.location}
                                </div>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                                    <div className="w-3 h-3 rounded-full border border-gray-300 flex items-center justify-center text-[6px]">i</div>
                                    {inst.type}
                                </div>
                            </div>

                            {inst.following ? (
                                <button className="w-full py-2 bg-gray-50 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-1.5">
                                    <Check className="w-3.5 h-3.5" /> Following
                                </button>
                            ) : (
                                <button className="w-full py-2 bg-[#C62828] text-white text-xs font-semibold rounded-lg hover:bg-[#B71C1C] transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-red-900/10">
                                    <UserPlus className="w-3.5 h-3.5" /> Follow
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <button className="px-6 py-2 border border-[#8B1E1E] text-[#8B1E1E] text-xs font-semibold rounded-lg hover:bg-red-50 transition-colors">
                    Explore More Institutes
                </button>
            </div>
        </div>
    );
}
