// src/app/commonFeed/components/SuggestedInstitutionsClient.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Loader2, Check } from 'lucide-react';
import { OrganizationDTO } from '@/types/dtos';

interface SuggestedInstitutionsClientProps {
    organizations: OrganizationDTO[];
}

type FollowState = 'idle' | 'pending' | 'following' | 'error';

// Placeholder follow action - TODO: Implement when follows table exists
const followOrgAction = async (_orgId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
};

export default function SuggestedInstitutionsClient({ organizations }: SuggestedInstitutionsClientProps) {
    const [followStates, setFollowStates] = useState<Record<string, FollowState>>({});
    const [error, setError] = useState<string | null>(null);

    const handleFollow = async (orgId: string) => {
        setFollowStates(prev => ({ ...prev, [orgId]: 'pending' }));
        setError(null);

        try {
            const result = await followOrgAction(orgId);
            if (result) {
                setFollowStates(prev => ({ ...prev, [orgId]: 'following' }));
            }
        } catch (err) {
            console.error('[SuggestedInstitutionsClient.handleFollow]', err);
            setFollowStates(prev => ({ ...prev, [orgId]: 'error' }));
            setError('Failed to follow');
        }
    };

    const getState = (id: string): FollowState => followStates[id] || 'idle';

    // Get initials from org name
    const getInitials = (name: string): string => {
        return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    };

    // Map org type to display label
    const getTypeLabel = (type: OrganizationDTO['type']): string => {
        switch (type) {
            case 'institution': return 'Institution';
            case 'Event organiser': return 'Event Organiser';
            case 'NGO': return 'NGO';
            case 'production house': return 'Production House';
            default: return 'Organization';
        }
    };

    return (
        <>
            {error && (
                <div className="mb-3 p-2 bg-red-50 text-red-600 text-xs rounded-lg">{error}</div>
            )}

            <div className="space-y-4">
                {organizations.map(org => {
                    const state = getState(org.id);

                    return (
                        <div key={org.id} className="flex items-center justify-between">
                            <Link href={`/o/${org.slug}`} className="flex items-center gap-3 hover:opacity-80">
                                <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-red-100 to-amber-100 flex items-center justify-center">
                                    {org.logoUrl ? (
                                        <Image
                                            src={org.logoUrl}
                                            alt={org.name}
                                            width={40}
                                            height={40}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-red-800 font-bold text-xs">{getInitials(org.name)}</span>
                                    )}
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900 line-clamp-1">{org.name}</h4>
                                    <p className="text-[10px] text-gray-500">{getTypeLabel(org.type)}</p>
                                    {org.location && (
                                        <p className="text-[10px] text-gray-400">{org.location}</p>
                                    )}
                                </div>
                            </Link>

                            <button
                                onClick={() => handleFollow(org.id)}
                                disabled={state === 'pending' || state === 'following'}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors disabled:cursor-not-allowed ${state === 'following'
                                    ? 'bg-green-50 text-green-700 border border-green-200'
                                    : state === 'error'
                                        ? 'bg-red-50 text-red-600 border border-red-200'
                                        : 'border border-[#8B1E1E] text-[#8B1E1E] hover:bg-red-50'
                                    }`}
                            >
                                {state === 'pending' ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : state === 'following' ? (
                                    <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Following</span>
                                ) : state === 'error' ? (
                                    'Retry'
                                ) : (
                                    'Follow'
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
