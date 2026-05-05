// src/app/commonFeed/components/ProfileCard.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getCurrentUserProfile, getInitials } from '@/lib/data/profile';
import { getUserStats } from '@/lib/data/userStats';
import { calculateProfileStrength } from '@/lib/utils/profileStrength';

export default async function ProfileCard() {
    // Fetch profile server-side
    const profile = await getCurrentUserProfile();

    // If not authenticated, show minimal card
    if (!profile) {
        return (
            <div className="bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E] rounded-3xl p-6 text-center text-white relative overflow-hidden shadow-lg">
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full mb-3 flex items-center justify-center">
                        <span className="text-2xl">👤</span>
                    </div>
                    <h3 className="text-lg font-bold">Welcome</h3>
                    <p className="text-xs text-white/80 mb-6">Sign in to continue</p>
                    <Link
                        href="/auth/login"
                        className="bg-white text-[#8B1E1E] text-xs font-semibold px-6 py-2 rounded-full hover:bg-gray-50 transition-colors w-full block text-center"
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        );
    }

    const initials = getInitials(profile.displayName);
    const strength = calculateProfileStrength(profile);
    const userStats = await getUserStats(profile.id);

    return (
        <div className="bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E] rounded-3xl p-6 text-center text-white relative overflow-hidden shadow-lg">
            <div className="relative z-10 flex flex-col items-center">
                <Link href="/dancer/profile" className="block">
                    <div className="w-20 h-20 bg-white rounded-full mb-3 border-4 border-white/20 hover:border-white/40 transition-colors overflow-hidden flex items-center justify-center">
                        {profile.avatarUrl ? (
                            <Image
                                src={profile.avatarUrl}
                                alt={profile.displayName}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-2xl font-bold text-[#8B1E1E]">{initials}</span>
                        )}
                    </div>
                </Link>
                <Link href="/dancer/profile" className="hover:underline">
                    <h3 className="text-lg font-bold">{profile.displayName}</h3>
                </Link>
                <p className="text-xs text-white/80 mb-6">{profile.designation || 'Odissi Dancer'}</p>

                <div className="w-full bg-black/20 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div
                        className="bg-[#FFD700] h-full rounded-full transition-all duration-300"
                        style={{ width: `${strength.percentage}%` }}
                    />
                </div>
                <div className="flex justify-between w-full text-[10px] text-white/70 mb-6">
                    <span>Profile Strength</span>
                    <span>{strength.percentage}%</span>
                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-white/80 mb-4">
                    <span className="font-semibold text-white">{userStats.profileViewsCount}</span>
                    <span>profile views</span>
                </div>

                <Link
                    href="/dancer/profile"
                    className="bg-white text-[#8B1E1E] text-xs font-semibold px-6 py-2 rounded-full hover:bg-gray-50 transition-colors w-full block text-center"
                >
                    {strength.percentage < 100 ? 'Complete Profile' : 'View Profile'}
                </Link>
            </div>
        </div>
    );
}
