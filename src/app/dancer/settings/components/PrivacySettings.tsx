// src/app/User_module/settings/components/PrivacySettings.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Lock, Save, Users, Loader2 } from 'lucide-react';
import { getBlockedUsers } from '@/lib/api/client';
import { unblockUser } from '@/lib/actions/connections';
import Link from 'next/link';
import Image from 'next/image';
import { getInitials } from '@/lib/utils/profile';

export default function PrivacySettings() {
    const [blockedUsers, setBlockedUsers] = useState<{
        id: string;
        blocked_at: string;
        blocked_user: {
            id: string;
            display_name: string;
            avatar_url: string | null;
            bio: string | null;
        };
    }[]>([]);
    const [blockedLoading, setBlockedLoading] = useState(true);
    const [blockedError, setBlockedError] = useState<string | null>(null);
    const [unblockingId, setUnblockingId] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchBlockedUsers() {
            setBlockedLoading(true);
            setBlockedError(null);

            try {
                const result = await getBlockedUsers();
                if (!isMounted) return;

                if ('data' in result && result.data) {
                    setBlockedUsers(result.data);
                } else if ('error' in result && result.error) {
                    setBlockedError(typeof result.error === 'string' ? result.error : result.error.message ?? 'Failed to load blocked users');
                }
            } catch (error) {
                if (!isMounted) return;
                setBlockedError('Failed to load blocked users');
                console.error('[PrivacySettings] getBlockedUsers error', error);
            } finally {
                if (isMounted) setBlockedLoading(false);
            }
        }

        fetchBlockedUsers();

        return () => {
            isMounted = false;
        };
    }, []);

    const previewBlockedUsers = useMemo(() => blockedUsers.slice(0, 3), [blockedUsers]);

    const handleUnblock = async (userId: string) => {
        if (unblockingId) return;
        setUnblockingId(userId);

        try {
            const result = await unblockUser({ recipientId: userId });
            if (result.data?.success) {
                setBlockedUsers(prev => prev.filter(user => user.blocked_user.id !== userId));
            }
        } catch (error) {
            console.error('[PrivacySettings] unblockUser error', error);
        } finally {
            setUnblockingId(null);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900">Privacy & Visibility</h2>
                <p className="text-xs text-gray-500 mt-1">Control who can view your activity and portfolio.</p>
            </div>

            {/* Profile Visibility */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Profile Visibility</h3>

                <div className="space-y-4 mb-6">
                    <label className="flex items-start p-4 border border-gray-100 rounded-xl cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                        <input type="radio" name="visibility" className="mt-1" />
                        <div className="ml-4">
                            <div className="flex items-center gap-2 mb-1">
                                <Eye className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-bold text-gray-900">Public</span>
                            </div>
                            <p className="text-xs text-gray-500">Anyone can view your profile, portfolio, and activity. You&apos;ll appear in search results.</p>
                        </div>
                    </label>

                    <label className="flex items-start p-4 border border-[#C62828] bg-[#FFF5F5] rounded-xl cursor-pointer">
                        <input type="radio" name="visibility" className="mt-1" defaultChecked />
                        <div className="ml-4">
                            <div className="flex items-center gap-2 mb-1">
                                <Eye className="w-4 h-4 text-[#C62828]" />
                                <span className="text-sm font-bold text-[#4A0E0E]">Organisers & Institutions Only</span>
                            </div>
                            <p className="text-xs text-[#8B1E1E]">Only verified organisers and institutions can view your profile. Recommended for dancers.</p>
                        </div>
                    </label>

                    <label className="flex items-start p-4 border border-gray-100 rounded-xl cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                        <input type="radio" name="visibility" className="mt-1" />
                        <div className="ml-4">
                            <div className="flex items-center gap-2 mb-1">
                                <EyeOff className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-bold text-gray-900">Private</span>
                            </div>
                            <p className="text-xs text-gray-500">Your profile is hidden from everyone. You won&apos;t appear in searches or recommendations.</p>
                        </div>
                    </label>
                </div>

                <button className="flex items-center gap-2 px-6 py-2.5 bg-[#C62828] text-white text-xs font-bold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/10">
                    <Save className="w-3.5 h-3.5" /> Save Visibility Settings
                </button>
            </div>

            {/* Activity Visibility */}
            <div className="border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Activity Visibility</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                                <Eye className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Show my activity</h4>
                                <p className="text-xs text-gray-500">Let others see when you&apos;re active on the platform</p>
                            </div>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-red-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#C62828]"></div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                <Eye className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Allow others to view my portfolio</h4>
                                <p className="text-xs text-gray-500">Enable access to your videos, photos, and achievements</p>
                            </div>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-red-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#C62828]"></div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                                <Lock className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Allow organisers to message me</h4>
                                <p className="text-xs text-gray-500">Receive direct messages for opportunities and collaborations</p>
                            </div>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-red-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#C62828]"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Blocked Users */}
            <div className="mt-10 border-l-2 border-[#C62828] pl-4">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-sm font-bold text-gray-800">Blocked Users</h3>
                        <p className="text-xs text-gray-500 mt-1">Review and manage people you&apos;ve blocked.</p>
                    </div>
                    <Link
                        href="/dancer/settings/blocked-users"
                        className="text-xs font-bold text-[#C62828] hover:text-[#B71C1C]"
                    >
                        View full list
                    </Link>
                </div>

                {blockedLoading ? (
                    <div className="space-y-3">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white animate-pulse">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-100" />
                                    <div className="space-y-2">
                                        <div className="h-3 w-24 bg-gray-100 rounded" />
                                        <div className="h-2 w-40 bg-gray-50 rounded" />
                                    </div>
                                </div>
                                <div className="h-7 w-16 bg-gray-100 rounded" />
                            </div>
                        ))}
                    </div>
                ) : blockedError ? (
                    <div className="text-sm text-red-500">{blockedError}</div>
                ) : blockedUsers.length === 0 ? (
                    <div className="text-center py-6">
                        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mx-auto mb-2">
                            <Users className="w-6 h-6" />
                        </div>
                        <p className="text-xs text-gray-500">No blocked users yet</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {previewBlockedUsers.map((entry) => {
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
