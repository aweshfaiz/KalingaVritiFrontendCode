'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2, Search, Users } from 'lucide-react';
import { getBlockedUsers } from '@/lib/api/client';
import { unblockUser } from '@/lib/actions/connections';
import Image from 'next/image';
import { getInitials } from '@/lib/utils/profile';

interface BlockedUserEntry {
    id: string;
    blocked_at: string;
    blocked_user: {
        id: string;
        display_name: string;
        avatar_url: string | null;
        bio: string | null;
    };
}

export default function BlockedUsersPage() {
    const [blockedUsers, setBlockedUsers] = useState<BlockedUserEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [unblockingId, setUnblockingId] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchBlockedUsers() {
            setLoading(true);
            setError(null);

            try {
                const result = await getBlockedUsers();
                if (!isMounted) return;

                if ('data' in result && result.data) {
                    setBlockedUsers(result.data);
                } else if ('error' in result && result.error) {
                    setError(typeof result.error === 'string' ? result.error : result.error.message ?? 'Failed to load blocked users');
                }
            } catch (err) {
                if (!isMounted) return;
                setError('Failed to load blocked users');
                console.error('[BlockedUsersPage] getBlockedUsers error', err);
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchBlockedUsers();

        return () => {
            isMounted = false;
        };
    }, []);

    const filteredBlockedUsers = blockedUsers.filter((entry) =>
        entry.blocked_user.display_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleUnblock = async (userId: string) => {
        if (unblockingId) return;
        setUnblockingId(userId);

        try {
            const result = await unblockUser({ recipientId: userId });
            if (result.data?.success) {
                setBlockedUsers((prev) => prev.filter((entry) => entry.blocked_user.id !== userId));
            }
        } catch (err) {
            console.error('[BlockedUsersPage] unblockUser error', err);
        } finally {
            setUnblockingId(null);
        }
    };

    return (
        <div className="max-w-[1600px] mx-auto p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/dancer/settings"
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <div>
                            <h2 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide">
                                Blocked Users
                            </h2>
                            {!loading && (
                                <p className="text-xs text-gray-500 mt-1">
                                    {blockedUsers.length} {blockedUsers.length === 1 ? 'person' : 'people'} blocked
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Search blocked users..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-xs w-full sm:w-64 focus:outline-none focus:border-[#8B1E1E] focus:ring-1 focus:ring-[#8B1E1E]"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    </div>
                </div>

                {loading && (
                    <div className="space-y-3">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white animate-pulse">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-100" />
                                    <div className="space-y-2">
                                        <div className="h-3 w-28 bg-gray-100 rounded" />
                                        <div className="h-2 w-40 bg-gray-50 rounded" />
                                    </div>
                                </div>
                                <div className="h-7 w-16 bg-gray-100 rounded" />
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="text-center py-8">
                        <p className="text-red-500 text-sm mb-2">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="text-xs text-[#8B1E1E] underline"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && blockedUsers.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No blocked users</p>
                        <p className="text-xs text-gray-400 mt-1">You haven&apos;t blocked anyone yet.</p>
                    </div>
                )}

                {!loading && !error && blockedUsers.length > 0 && filteredBlockedUsers.length === 0 && (
                    <div className="text-center py-12">
                        <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No blocked users match &quot;{searchQuery}&quot;</p>
                        <button
                            onClick={() => setSearchQuery('')}
                            className="text-xs text-[#8B1E1E] underline mt-2"
                        >
                            Clear search
                        </button>
                    </div>
                )}

                {!loading && !error && filteredBlockedUsers.length > 0 && (
                    <div className="space-y-3">
                        {filteredBlockedUsers.map((entry) => {
                            const name = entry.blocked_user.display_name;
                            const bio = entry.blocked_user.bio?.trim() || 'No bio added yet.';

                            return (
                                <div
                                    key={entry.id}
                                    className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full overflow-hidden bg-[#FFF5F5] flex items-center justify-center text-[#C62828] text-xs font-bold">
                                            {entry.blocked_user.avatar_url ? (
                                                <Image
                                                    src={entry.blocked_user.avatar_url}
                                                    alt={name}
                                                    width={40}
                                                    height={40}
                                                    className="w-full h-full object-cover"
                                                    unoptimized
                                                />
                                            ) : (
                                                getInitials(name)
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="text-sm font-bold text-gray-900 truncate">{name}</h4>
                                            <p className="text-xs text-gray-500 truncate">{bio}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleUnblock(entry.blocked_user.id)}
                                        disabled={unblockingId === entry.blocked_user.id}
                                        className="px-3 py-1.5 text-xs font-bold text-[#4A0E0E] bg-[#FFF5F5] border border-[#F3CACA] rounded-lg hover:bg-[#FFE9E9] transition-colors disabled:opacity-60"
                                    >
                                        {unblockingId === entry.blocked_user.id ? (
                                            <span className="flex items-center gap-2">
                                                <Loader2 className="w-3 h-3 animate-spin" /> Unblocking
                                            </span>
                                        ) : (
                                            'Unblock'
                                        )}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
