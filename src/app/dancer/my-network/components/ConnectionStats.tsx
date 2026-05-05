// src/app/User_module/my-network/components/ConnectionStats.tsx
import React from 'react';
import { Users, UserPlus, Send, Search } from 'lucide-react';
import { getUserStats } from '@/lib/data/userStats';
import { getBadgeCounts } from '@/lib/actions/badge-counts';
import { getCurrentUserProfile } from '@/lib/data/profile';

export default async function ConnectionStats() {
    const profile = await getCurrentUserProfile();
    const [userStats, badgeCounts] = await Promise.all([
        profile ? getUserStats(profile.id) : Promise.resolve({
            followersCount: 0,
            followingCount: 0,
            connectionsCount: 0,
            postsCount: 0,
            profileViewsCount: 0,
        }),
        getBadgeCounts(),
    ]);

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-gray-900 font-bold text-lg">My Network</h3>
                    <p className="text-xs text-gray-500 mt-1">Build meaningful connections with dancers, gurus, institutions & collaborators.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white text-xs font-semibold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/10">
                        <Send className="w-3.5 h-3.5" /> Invite Artist
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white text-[#C62828] border border-[#C62828]/20 text-xs font-semibold rounded-lg hover:bg-red-50 transition-colors">
                        <Search className="w-3.5 h-3.5" /> Find Artists
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div>
                        <h4 className="text-2xl font-bold text-[#4A0E0E]">{userStats.connectionsCount}</h4>
                        <p className="text-[10px] uppercase text-gray-500 font-semibold mt-1">Total Connections</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8B1E1E] shadow-sm">
                        <Users className="w-4 h-4" />
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div>
                        <h4 className="text-2xl font-bold text-[#4A0E0E]">{badgeCounts.pendingConnections}</h4>
                        <p className="text-[10px] uppercase text-gray-500 font-semibold mt-1">Pending Requests</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8B1E1E] shadow-sm">
                        <UserPlus className="w-4 h-4" />
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div>
                        <h4 className="text-2xl font-bold text-[#4A0E0E]">{userStats.followersCount}</h4>
                        <p className="text-[10px] uppercase text-gray-500 font-semibold mt-1">Followers</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8B1E1E] shadow-sm">
                        <Users className="w-4 h-4" />
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                    <div>
                        <h4 className="text-2xl font-bold text-[#4A0E0E]">{userStats.followingCount}</h4>
                        <p className="text-[10px] uppercase text-gray-500 font-semibold mt-1">Following</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#8B1E1E] shadow-sm">
                        <Users className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </div>
    );
}
