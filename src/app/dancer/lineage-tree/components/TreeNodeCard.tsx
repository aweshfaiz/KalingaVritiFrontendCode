'use client';
import React from 'react';

interface TreeNodeProps {
    image: string;
    name: string;
    role: 'Guru' | 'Mentor' | 'Performer';
    roleColor?: string; // e.g. 'bg-[#8B1E1E]'
    timeline: string;
    description?: string;
    subDescription?: string;
    tags?: string[];
    isRoot?: boolean;
}

export default function TreeNodeCard({
    image,
    name,
    role,
    roleColor = 'bg-[#8B1E1E]',
    timeline,
    description,
    subDescription,
    tags = []
}: TreeNodeProps) {
    return (
        <div className="flex items-start gap-6 relative z-10 w-full max-w-2xl bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            {/* Avatar */}
            <div className="flex-shrink-0 relative">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-orange-100 shadow-sm">
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + name + '&background=random' }}
                    />
                </div>
            </div>

            {/* Content */}
            <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight">{name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase ${roleColor}`}>
                                {role}
                            </span>
                            {tags.map((tag, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-bold text-yellow-800 bg-[#FFD54F] uppercase">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{timeline}</span>
                </div>

                {description && (
                    <p className="text-sm text-gray-600 leading-relaxed mb-0.5">
                        {description}
                    </p>
                )}
                {subDescription && (
                    <p className="text-sm text-gray-500 leading-relaxed">
                        {subDescription}
                    </p>
                )}
            </div>
        </div>
    );
}
