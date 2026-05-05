// src/app/dancer/my-network/components/PendingRequests.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check, X, Loader2 } from 'lucide-react';
import { getPendingRequests } from '@/lib/api/client';
import { acceptConnection, declineConnection } from '@/lib/actions/connections';

interface ConnectionRequest {
    id: string;
    requester: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
    created_at: string;
}

export default function PendingRequests() {
    const [requests, setRequests] = useState<ConnectionRequest[]>([]);
    const [loading, setLoading] = useState<{ id: string; action: 'accept' | 'decline' } | null>(null);
    const [initialLoading, setInitialLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRequests() {
            const result = await getPendingRequests();
            if (result.data) {
                setRequests(result.data);
            } else if (result.error) {
                console.error('[PendingRequests] Failed to fetch:', result.error);
                setError(result.error.message);
            }
            setInitialLoading(false);
        }
        fetchRequests();
    }, []);

    const handleAccept = async (connectionId: string) => {
        setLoading({ id: connectionId, action: 'accept' });
        setError(null);

        const result = await acceptConnection({ connectionId });

        if (result.data) {
            setRequests(prev => prev.filter(r => r.id !== connectionId));
        } else if (result.error) {
            setError(result.error.message || 'Failed to accept connection');
        }

        setLoading(null);
    };

    const handleDecline = async (connectionId: string) => {
        setLoading({ id: connectionId, action: 'decline' });
        setError(null);

        const result = await declineConnection({ connectionId });

        if (result.data) {
            setRequests(prev => prev.filter(r => r.id !== connectionId));
        } else if (result.error) {
            setError(result.error.message || 'Failed to decline connection');
        }

        setLoading(null);
    };

    const renderSkeleton = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="p-3 border border-gray-100 rounded-xl bg-white animate-pulse">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100" />
                        <div className="flex-1 space-y-2">
                            <div className="h-2 w-20 bg-gray-100 rounded" />
                            <div className="h-2 w-16 bg-gray-50 rounded" />
                        </div>
                    </div>
                    <div className="h-7 bg-gray-50 rounded" />
                </div>
            ))}
        </div>
    );

    if (initialLoading) {
        return (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
                {renderSkeleton()}
            </div>
        );
    }

    if (requests.length === 0) {
        return (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
                <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide mb-1">Pending Requests</h3>
                <p className="text-sm text-gray-500">No pending connection requests.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <h3 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide mb-1">Pending Requests</h3>
            <p className="text-xs text-gray-500 mb-6">{requests.length} artists want to connect with you.</p>

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg">{error}</div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {requests.map((req) => (
                    <div key={req.id} className="p-3 border border-gray-100 rounded-xl hover:shadow-md transition-shadow bg-white">
                        <Link href={`/u/${req.requester.id}`} className="flex items-center gap-3 mb-3 hover:opacity-80">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 overflow-hidden shrink-0 flex items-center justify-center text-amber-800 font-bold text-xs">
                                {req.requester.avatar_url ? (
                                    <Image
                                        src={req.requester.avatar_url}
                                        alt={req.requester.display_name}
                                        width={40}
                                        height={40}
                                        className="w-full h-full object-cover"
                                        unoptimized
                                    />
                                ) : (
                                    req.requester.display_name?.split(' ').map(n => n[0]).join('') || '?'
                                )}
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-gray-900 truncate">{req.requester.display_name}</h4>
                                <p className="text-[10px] text-gray-600 truncate">{req.requester.bio || 'Dancer'}</p>
                            </div>
                        </Link>

                        <div className="flex gap-2">
                            <button
                                onClick={() => handleAccept(req.id)}
                                disabled={loading?.id === req.id}
                                className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-[#C62828] text-white text-[10px] font-semibold rounded hover:bg-[#B71C1C] transition-colors disabled:opacity-50"
                            >
                                {loading?.id === req.id && loading.action === 'accept' ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                    <><Check className="w-3 h-3" /> Approve</>
                                )}
                            </button>
                            <button
                                onClick={() => handleDecline(req.id)}
                                disabled={loading?.id === req.id}
                                className="px-2 py-1.5 border border-gray-200 text-gray-500 rounded hover:bg-gray-50 transition-colors disabled:opacity-50"
                            >
                                {loading?.id === req.id && loading.action === 'decline' ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                    <X className="w-3 h-3" />
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
