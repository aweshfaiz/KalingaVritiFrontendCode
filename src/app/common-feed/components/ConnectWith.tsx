// src/app/commonFeed/components/ConnectWith.tsx
import React from 'react';
import { UserPlus } from 'lucide-react';
import { getSuggestedProfiles } from '@/lib/data/profile';
import ConnectWithClient from './ConnectWithClient';

// Empty state
function EmptyProfiles() {
    return (
        <div className="text-center py-4">
            <p className="text-xs text-gray-400">No suggestions available</p>
        </div>
    );
}

export default async function ConnectWith() {
    const profiles = await getSuggestedProfiles(3);

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-gray-400" />
                Connect With
            </h3>

            {profiles.length === 0 ? (
                <EmptyProfiles />
            ) : (
                <ConnectWithClient profiles={profiles} />
            )}
        </div>
    );
}
