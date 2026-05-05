'use client';

import React, { useState, useTransition } from 'react';
import { UserPlus, UserMinus, Loader2 } from 'lucide-react';
import { toggleFollow } from '@/lib/actions/follows';

interface FollowButtonProps {
    targetUserId: string;
    initialIsFollowing: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'outline';
    className?: string;
}

/**
 * Follow/Unfollow button component.
 * Uses optimistic updates for responsive UX.
 */
export default function FollowButton({
    targetUserId,
    initialIsFollowing,
    size = 'md',
    variant = 'default',
    className = '',
}: FollowButtonProps) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [isPending, startTransition] = useTransition();

    const handleClick = () => {
        // Optimistic update
        const previousState = isFollowing;
        setIsFollowing(!isFollowing);

        startTransition(async () => {
            const result = await toggleFollow(targetUserId);

            if (!result.success) {
                // Revert on failure
                setIsFollowing(previousState);
                console.error('[FollowButton]', result.error);
            } else if (result.isFollowing !== undefined) {
                // Sync with server state
                setIsFollowing(result.isFollowing);
            }
        });
    };

    const sizeClasses = {
        sm: 'px-3 py-1 text-xs',
        md: 'px-4 py-1.5 text-sm',
        lg: 'px-5 py-2 text-base',
    };

    const baseClasses = sizeClasses[size] + ' font-medium rounded-lg transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 h-[34px]';

    const variantClasses = {
        default: isFollowing
            ? 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600 border border-gray-200'
            : 'bg-[#8B1E1E] text-white hover:bg-[#6D0E0E]',
        outline: isFollowing
            ? 'border border-gray-300 text-gray-700 hover:border-red-300 hover:text-red-600 bg-white'
            : 'border border-[#8B1E1E] text-[#8B1E1E] hover:bg-red-50 bg-white',
    };

    return (
        <button
            onClick={handleClick}
            disabled={isPending}
            className={`${baseClasses} ${variantClasses[variant]} ${className}`}
            aria-label={isFollowing ? 'Unfollow user' : 'Follow user'}
        >
            {isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
            ) : isFollowing ? (
                <UserMinus className="w-4 h-4" />
            ) : (
                <UserPlus className="w-4 h-4" />
            )}
            {isFollowing ? 'Following' : 'Follow'}
        </button>
    );
}
