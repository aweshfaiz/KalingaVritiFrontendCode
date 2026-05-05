"use client";

import Image from "next/image";
import {
    Bell,
    MapPin,
    Users,
} from "lucide-react";

interface ProfileHeaderProps {
    name: string;
    designation: string;
    location?: string;
    followersCount?: number;
    followingCount?: number;
    connectionsCount?: number;
    coverUrl?: string;
    avatarUrl?: string;
    isOwner?: boolean;
    actions?: React.ReactNode;
}

export default function ProfileHeader({
    name,
    designation,
    location,
    followersCount = 0,
    followingCount = 0,
    connectionsCount = 0,
    coverUrl,
    avatarUrl,
    isOwner = false,
    actions,
}: ProfileHeaderProps) {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-visible shadow-sm mb-6">

            {/* COVER IMAGE */}
            <div className="relative w-full aspect-[4/1] bg-gray-900 rounded-t-2xl overflow-hidden">
                {coverUrl ? (
                    <Image
                        src={coverUrl}
                        alt="Cover"
                        fill
                        className="object-cover opacity-90 media-protect"
                        priority
                        draggable={false}
                        onContextMenu={(event) => event.preventDefault()}
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-r from-[#2a0000] via-[#5b0a0a] to-[#7a0f12]" />
                )}
            </div>

            {/* BODY */}
            <div className="px-5 md:px-8 pb-5">
                <div className="flex gap-5 items-start">

                    {/* AVATAR */}
                    <div className="-mt-12 md:-mt-16 flex-shrink-0 relative z-10">
                        <div className="relative w-28 h-36 md:w-36 md:h-48 rounded-xl overflow-hidden border-[4px] border-white shadow-lg bg-white">
                            {avatarUrl ? (
                                <Image
                                    src={avatarUrl}
                                    alt="Avatar"
                                    fill
                                    className="object-cover media-protect"
                                    draggable={false}
                                    onContextMenu={(event) => event.preventDefault()}
                                />
                            ) : (
                                <div className="h-full w-full flex items-center justify-center bg-gray-100 text-gray-400 text-4xl font-bold">
                                    {name.charAt(0)}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* ALL TEXT + ACTIONS — stacked vertically, full remaining width */}
                    <div className="flex-1 min-w-0 pt-3">

                        {/* ROW 1: Name + Bell (far right) */}
                        <div className="flex items-start justify-between gap-4">
                            <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-snug">
                                {name}
                            </h1>
                            <button
                                className="text-gray-400 hover:text-gray-600 transition-colors shrink-0 mt-0.5"
                                title="Enable notifications"
                            >
                                <Bell size={22} />
                            </button>
                        </div>

                        {/* ROW 2: Designation */}
                        <p className="text-gray-600 text-sm md:text-base mt-1 truncate">
                            {designation}
                        </p>

                        {/* ROW 3: Location · Connections — single line */}
                        <div className="flex items-center gap-1.5 text-gray-500 text-xs md:text-sm mt-2">
                            {location && (
                                <>
                                    <MapPin size={14} className="text-gray-400 shrink-0" />
                                    <span className="truncate max-w-[180px]">{location}</span>
                                    <span className="text-gray-300 mx-1">·</span>
                                </>
                            )}
                            <Users size={14} className="text-gray-400 shrink-0" />
                            <span className="whitespace-nowrap">
                                {followersCount.toLocaleString()} follower{followersCount !== 1 ? 's' : ''}
                            </span>
                            <span className="text-gray-300 mx-1">·</span>
                            <span className="whitespace-nowrap">
                                {followingCount.toLocaleString()} following
                            </span>
                            <span className="text-gray-300 mx-1">·</span>
                            <span className="whitespace-nowrap">
                                {connectionsCount.toLocaleString()} connection{connectionsCount !== 1 ? 's' : ''}
                            </span>
                        </div>

                        {/* ROW 4: Action Buttons — right-aligned */}
                        <div className="flex items-center gap-2 mt-4 justify-end flex-wrap">
                            {actions}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

