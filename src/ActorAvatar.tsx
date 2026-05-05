/**
 * ActorAvatar Component
 * 
 * Clickable avatar that links to actor profile.
 * Handles user and org actors polymorphically.
 * 
 * @module components/ActorAvatar
 */

import Link from 'next/link';
import Image from 'next/image';
import { buildActorRoute, type Actor } from '@/lib/utils/routing';

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizeClasses: Record<Size, string> = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
};

const sizePixels: Record<Size, number> = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
};

interface ActorAvatarProps {
    actor?: Actor | null;
    size?: Size;
    className?: string;
    showLink?: boolean;
    prefetch?: boolean;
}

export function ActorAvatar({
    actor,
    size = 'md',
    className = '',
    showLink = true,
    prefetch = false,
}: ActorAvatarProps) {
    const route = buildActorRoute(actor);
    const sizeClass = sizeClasses[size];
    const pixels = sizePixels[size];

    const image = route?.image;
    const label = route?.label || 'Unknown';
    const initials = label.slice(0, 2).toUpperCase();

    const avatar = (
        <div
            className={`
        ${sizeClass}
        rounded-full overflow-hidden
        bg-gradient-to-br from-amber-100 to-amber-200
        flex items-center justify-center
        text-amber-800 font-medium
        ${className}
      `}
            aria-label={label}
        >
            {image ? (
                <Image
                    src={image}
                    alt={label}
                    width={pixels}
                    height={pixels}
                    className="w-full h-full object-cover"
                />
            ) : (
                <span>{initials}</span>
            )}
        </div>
    );

    if (!showLink || !route) {
        return avatar;
    }

    return (
        <Link
            href={route.href}
            prefetch={prefetch}
            className="block rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
            {avatar}
        </Link>
    );
}
