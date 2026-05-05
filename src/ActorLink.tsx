/**
 * ActorLink Component
 * 
 * Safely renders a link to an actor (user or org).
 * Falls back to non-clickable element for invalid actors.
 * 
 * @module components/ActorLink
 */

import Link from 'next/link';
import { buildActorRoute, type Actor } from '@/lib/utils/routing';

interface ActorLinkProps {
    actor?: Actor | null;
    children: React.ReactNode;
    className?: string;
    prefetch?: boolean;
}

export function ActorLink({
    actor,
    children,
    className = '',
    prefetch = false,
}: ActorLinkProps) {
    const route = buildActorRoute(actor);

    if (!route) {
        return (
            <span
                className={className}
                tabIndex={0}
                aria-label="Unknown user"
            >
                {children}
            </span>
        );
    }

    return (
        <Link
            href={route.href}
            className={className}
            prefetch={prefetch}
        >
            {children}
        </Link>
    );
}
