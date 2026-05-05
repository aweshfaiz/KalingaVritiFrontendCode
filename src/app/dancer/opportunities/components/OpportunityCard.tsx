// src/app/User_module/opportunities/components/OpportunityCard.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Heart, ArrowRight, Medal, User, Loader2 } from 'lucide-react';

// TODO: Convert to Server Action
const bookmarkOpportunity = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
};

interface OpportunityCardProps {
    id?: string;
    type: 'Performance' | 'Workshop' | 'Audition' | 'Collaboration';
    title: string;
    organizer: string;
    organizerSlug?: string;
    date: string;
    time: string;
    location: string;
    description: string;
    level: string;
    skills: string[];
    tag: string;
    price?: string;
    image: string;
}

const typeMap = {
    'Performance': { color: 'text-purple-600 bg-purple-50 border-purple-100', icon: Medal },
    'Workshop': { color: 'text-blue-600 bg-blue-50 border-blue-100', icon: User },
    'Audition': { color: 'text-orange-600 bg-orange-50 border-orange-100', icon: Medal },
    'Collaboration': { color: 'text-green-600 bg-green-50 border-green-100', icon: User },
};

export default function OpportunityCard(props: OpportunityCardProps) {
    const { id = '1', type, title, organizer, organizerSlug = 'nrityagram', date, time, location, description, level, skills, tag, price, image } = props;
    const typeStyle = typeMap[type] || typeMap['Performance'];

    const [isSaved, setIsSaved] = useState(false);
    const [saveLoading, setSaveLoading] = useState(false);

    const handleSave = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (saveLoading) return;

        setSaveLoading(true);
        try {
            const result = await bookmarkOpportunity(id);
            if (result) {
                setIsSaved(!isSaved);
            }
        } catch (err) {
            console.error('[OpportunityCard.handleSave]', err);
        } finally {
            setSaveLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-red-100 transition-all group h-full flex flex-col">
            {/* Image Section */}
            <div className="h-48 relative overflow-hidden">
                <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide bg-white/90 backdrop-blur-sm ${typeStyle.color.split(' ')[0]}`}>
                        {type}
                    </span>
                </div>

                <button
                    onClick={handleSave}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors ${isSaved
                        ? 'bg-[#C62828] text-white'
                        : 'bg-white/20 text-white hover:bg-white hover:text-[#C62828]'
                        }`}
                >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                {price && (
                    <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#C62828] text-white text-[10px] font-bold rounded-full shadow-sm">
                        {price}
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className="p-5 flex-1 flex flex-col">
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight group-hover:text-[#C62828] transition-colors">{title}</h3>
                    <Link href={`/o/${organizerSlug}`} className="text-xs text-gray-500 font-medium hover:text-[#C62828] hover:underline">
                        {organizer}
                    </Link>
                </div>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <span>{time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{location}</span>
                    </div>
                </div>

                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                    {description}
                </p>

                {/* Tags */}
                <div className="bg-gray-50 rounded-xl p-3 mb-4 mt-auto">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-1 h-3 bg-[#C62828] rounded-full"></div>
                        <span className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Requirements</span>
                    </div>
                    <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-gray-500">Experience Level</span>
                            <span className="font-semibold text-gray-900">{level}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-gray-500">Skills Required</span>
                            <div className="flex gap-1">
                                {skills.map((skill, i) => (
                                    <span key={i} className="px-1.5 py-0.5 bg-white border border-gray-200 rounded text-[9px] text-gray-600">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <Link
                    href={`/opportunities/${id}`}
                    className="w-full py-2.5 bg-[#C62828] text-white text-xs font-bold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/10 flex items-center justify-center gap-2 group/btn"
                >
                    View Details <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </Link>
            </div>
        </div>
    );
}
