// src/app/commonFeed/components/ConnectWithClient.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Loader2, Check } from 'lucide-react';
import { sendConnectionRequest } from '@/lib/actions/connections';
import { SuggestedProfile, getInitials } from '@/lib/utils/profile';

interface ConnectWithClientProps {
    profiles: SuggestedProfile[];
}

type ConnectionState = 'idle' | 'pending' | 'sent' | 'error';

export default function ConnectWithClient({ profiles }: ConnectWithClientProps) {
    const [connectionStates, setConnectionStates] = useState<Record<string, ConnectionState>>({});
    const [error, setError] = useState<string | null>(null);

    const handleConnect = async (userId: string) => {
        setConnectionStates(prev => ({ ...prev, [userId]: 'pending' }));
        setError(null);

        const result = await sendConnectionRequest({ recipientId: userId });

        if (result.data) {
            setConnectionStates(prev => ({ ...prev, [userId]: 'sent' }));
        } else if (result.error) {
            setConnectionStates(prev => ({ ...prev, [userId]: 'error' }));
            setError(result.error.message || 'Failed to send request');
        }
    };

    const getState = (id: string): ConnectionState => connectionStates[id] || 'idle';

    // Infer role from bio
    const inferRole = (bio: string | null): string => {
        if (!bio) return 'Member';
        const bioLower = bio.toLowerCase();
        if (bioLower.includes('guru') || bioLower.includes('teacher')) return 'Guru';
        if (bioLower.includes('organizer')) return 'Event Organizer';
        if (bioLower.includes('dancer') || bioLower.includes('odissi')) return 'Odissi Dancer';
        return 'Member';
    };

    return (
        <>
            {error && (
                <div className="mb-3 p-2 bg-red-50 text-red-600 text-xs rounded-lg">{error}</div>
            )}

            <div className="space-y-4">
                {profiles.map(profile => {
                    const state = getState(profile.id);
                    const initials = getInitials(profile.displayName);
                    const role = inferRole(profile.bio);

                    return (
                        <div key={profile.id} className="flex items-center justify-between">
                            <Link href={`/u/${profile.id}`} className="flex items-center gap-3 hover:opacity-80">
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                                    {profile.avatarUrl ? (
                                        <Image
                                            src={profile.avatarUrl}
                                            alt={profile.displayName}
                                            width={40}
                                            height={40}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-amber-800 font-bold text-xs">{initials}</span>
                                    )}
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">{profile.displayName}</h4>
                                    <p className="text-[10px] text-gray-500">{role}</p>
                                    {profile.location && (
                                        <p className="text-[10px] text-gray-400">{profile.location}</p>
                                    )}
                                </div>
                            </Link>

                            <button
                                onClick={() => handleConnect(profile.id)}
                                disabled={state === 'pending' || state === 'sent'}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors disabled:cursor-not-allowed ${state === 'sent'
                                    ? 'bg-green-50 text-green-700 border border-green-200'
                                    : state === 'error'
                                        ? 'bg-red-50 text-red-600 border border-red-200'
                                        : 'bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white hover:from-[#6D0E0E]'
                                    }`}
                            >
                                {state === 'pending' ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : state === 'sent' ? (
                                    <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Sent</span>
                                ) : state === 'error' ? (
                                    'Retry'
                                ) : (
                                    'Connect'
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
