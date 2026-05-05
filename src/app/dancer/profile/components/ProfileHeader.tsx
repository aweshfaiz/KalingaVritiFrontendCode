// src/app/dancer/profile/components/ProfileHeader.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BadgeCheck, PenLine, Share2, Check, Settings, X, Save, Loader2 } from 'lucide-react';
import { getInitials } from '@/lib/utils/profile';
import ProfileImageUploader from './ProfileImageUploader';
import BannerImageUploader from './BannerImageUploader';
import { updateBio } from '@/lib/actions/profile';

import { BaseProfileDTO } from '@/types/dtos';

interface ProfileHeaderProps {
    profile: BaseProfileDTO & { location?: string | null; coverUrl?: string | null };
    isOwner?: boolean;
    stats?: {
        followers: number;
        following: number;
        connections: number;
        profileScore: number;
        profileViews?: number;
    };
}

export default function ProfileHeader({
    profile,
    isOwner = true,
    stats = { followers: 0, following: 0, connections: 0, profileScore: 0, profileViews: 0 }
}: ProfileHeaderProps) {
    const [showShareSuccess, setShowShareSuccess] = useState(false);
    const [isEditingBio, setIsEditingBio] = useState(false);
    const [bio, setBio] = useState(profile.bio || '');
    const [isSavingBio, setIsSavingBio] = useState(false);
    const [avatarUrl, setAvatarUrl] = useState(profile.avatarUrl);
    const [coverUrl, setCoverUrl] = useState(profile.coverUrl || null);

    const handleShare = async () => {
        const slug = profile.displayName.toLowerCase().replace(/\s+/g, '-');
        const profileUrl = `${window.location.origin}/u/${slug}`;

        if (navigator.share) {
            await navigator.share({
                title: `${profile.displayName} - ${profile.designation || 'Odissi Dancer'}`,
                text: `Check out this amazing ${profile.designation || 'Odissi Dancer'} on Kalinga Vriti!`,
                url: profileUrl,
            });
        } else {
            await navigator.clipboard.writeText(profileUrl);
            setShowShareSuccess(true);
            setTimeout(() => setShowShareSuccess(false), 2000);
        }
    };

    const handleSaveBio = async () => {
        setIsSavingBio(true);
        try {
            const result = await updateBio(bio);
            if (result.success) {
                setIsEditingBio(false);
            } else {
                console.error('Failed to save bio:', result.error);
            }
        } catch (error) {
            console.error('Error saving bio:', error);
        } finally {
            setIsSavingBio(false);
        }
    };

    const formatFollowers = (count: number): string => {
        if (count >= 1000) {
            return `${(count / 1000).toFixed(1)}k`;
        }
        return count.toString();
    };

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6">
            {/* Banner Section */}
            <div className="w-full relative aspect-[4/1]">
                <div className="absolute inset-0 bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E]">
                    {coverUrl ? (
                        <Image
                            src={coverUrl}
                            alt="Profile Banner"
                            fill
                            className="object-cover"
                            priority
                        />
                    ) : (
                        <div className="absolute inset-0 opacity-30 bg-[url('/api/placeholder/1200/400')] bg-cover bg-center mix-blend-overlay"></div>
                    )}
                </div>

                {/* Minimal stats - single subtle bar */}
                <Link
                    href="/dancer/my-network"
                    className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-4 text-xs hover:bg-white transition-colors"
                >
                    <span className="flex items-center gap-1">
                        <span className="font-bold text-gray-900">{formatFollowers(stats.followers)}</span>
                        <span className="text-gray-500">followers</span>
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="flex items-center gap-1">
                        <span className="font-bold text-gray-900">{formatFollowers(stats.following)}</span>
                        <span className="text-gray-500">following</span>
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="flex items-center gap-1">
                        <span className="font-bold text-gray-900">{formatFollowers(stats.connections)}</span>
                        <span className="text-gray-500">connections</span>
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="flex items-center gap-1">
                        <span className="font-bold text-gray-900">{formatFollowers(stats.profileViews ?? 0)}</span>
                        <span className="text-gray-500">profile views</span>
                    </span>
                </Link>

                {/* Banner Edit Button */}
                {isOwner && (
                    <BannerImageUploader
                        currentUrl={coverUrl}
                        onUploadComplete={(url) => setCoverUrl(url)}
                    />
                )}
            </div>

            {/* Profile Info Section */}
            <div className="px-6 md:px-8 pb-8 relative">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Avatar - Portrait Style */}
                    <div className="-mt-16 md:-mt-20 flex-shrink-0 relative z-10 w-32 mx-auto md:mx-0">
                        <div className="w-32 h-44 rounded-2xl border-4 border-white shadow-lg overflow-hidden relative bg-white group">
                            {avatarUrl ? (
                                <Image
                                    src={avatarUrl}
                                    alt={profile.displayName}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-800 text-3xl font-bold">
                                    {getInitials(profile.displayName)}
                                </div>
                            )}

                            {/* Upload Overlay */}
                            {isOwner && (
                                <ProfileImageUploader
                                    currentUrl={avatarUrl}
                                    displayName={profile.displayName}
                                    onUploadComplete={(url) => setAvatarUrl(url)}
                                    onCancel={() => { }}
                                />
                            )}
                        </div>
                    </div>

                    {/* Content & Actions */}
                    <div className="flex-1 pt-2 md:pt-4">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div>
                                <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                                    <h1 className="text-2xl font-bold text-gray-900 text-center md:text-left">{profile.displayName}</h1>
                                    {profile.isVerified && (
                                        <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-50" />
                                    )}
                                </div>
                                {profile.location && (
                                    <p className="text-sm text-gray-500 text-center md:text-left mb-4">{profile.location}</p>
                                )}
                            </div>

                            {/* Actions - minimal icons */}
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={handleShare}
                                    className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                                    title="Share profile"
                                >
                                    {showShareSuccess ? (
                                        <Check className="w-4 h-4 text-green-500" />
                                    ) : (
                                        <Share2 className="w-4 h-4" />
                                    )}
                                </button>

                                {isOwner && (
                                    <>
                                        {!isEditingBio && (
                                            <button
                                                onClick={() => setIsEditingBio(true)}
                                                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                                                title="Edit bio"
                                            >
                                                <PenLine className="w-4 h-4" />
                                            </button>
                                        )}
                                        <Link
                                            href="/dancer/settings"
                                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
                                            title="Settings"
                                        >
                                            <Settings className="w-4 h-4" />
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Bio Section */}
                        <div className="mt-6 md:max-w-3xl">
                            {isEditingBio ? (
                                <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <h3 className="text-xs font-semibold text-gray-500 uppercase">Edit Bio</h3>
                                    <textarea
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-200 outline-none resize-none"
                                        rows={3}
                                        maxLength={500}
                                        placeholder="Tell us about your dance journey..."
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => {
                                                setIsEditingBio(false);
                                                setBio(profile.bio || '');
                                            }}
                                            className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 flex items-center gap-1"
                                            disabled={isSavingBio}
                                        >
                                            <X className="w-3 h-3" /> Cancel
                                        </button>
                                        <button
                                            onClick={handleSaveBio}
                                            className="px-3 py-1.5 text-xs font-medium text-white bg-[#8B1E1E] hover:bg-[#7A1A1A] rounded-lg flex items-center gap-1"
                                            disabled={isSavingBio}
                                        >
                                            {isSavingBio ? (
                                                <Loader2 className="w-3 h-3 animate-spin" />
                                            ) : (
                                                <Save className="w-3 h-3" />
                                            )}
                                            Save Bio
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                bio ? (
                                    <p className="text-sm text-gray-600 leading-relaxed italic relative group">
                                        &quot;{bio}&quot;
                                    </p>
                                ) : (
                                    isOwner && (
                                        <button
                                            onClick={() => setIsEditingBio(true)}
                                            className="text-sm text-gray-400 italic hover:text-gray-600 flex items-center gap-2"
                                        >
                                            <PenLine className="w-4 h-4" />
                                            Add a bio...
                                        </button>
                                    )
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
