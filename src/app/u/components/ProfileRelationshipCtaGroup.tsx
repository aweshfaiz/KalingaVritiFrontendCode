'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Check,
    Clock,
    Copy,
    Edit3,
    Loader2,
    LogIn,
    Mail,
    MoreHorizontal,
    ShieldOff,
    UserCheck,
    UserPlus,
    UserX,
    X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ConnectionState } from '@/lib/actions/connections';
import { useRelationshipStatus } from '../hooks/useRelationshipStatus';
import DropdownMenu, { type DropdownMenuItem } from '@/app/components/DropdownMenu';

interface ProfileRelationshipCtaGroupProps {
    targetUserId: string;
    viewerUserId: string | null;
    initialConnectionState: ConnectionState;
    initialIsFollowing: boolean;
}

interface ActionConfig {
    id: string;
    label: string;
    icon: LucideIcon;
    onClick?: () => Promise<void> | void;
    href?: string;
    loading?: boolean;
    disabled?: boolean;
    className?: string;
}

const baseButtonClass =
    'inline-flex h-[38px] w-full sm:w-auto sm:min-w-[124px] items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E1E] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const primaryButtonClass = 'bg-[#6D0E0E] text-white hover:bg-[#7E1212] active:bg-[#560909]';
const secondaryButtonClass = 'border border-[#8B1E1E] bg-white text-[#6D0E0E] hover:bg-[#FDF2F2] active:bg-[#F8E4E4]';

export default function ProfileRelationshipCtaGroup({
    targetUserId,
    viewerUserId,
    initialConnectionState,
    initialIsFollowing,
}: ProfileRelationshipCtaGroupProps) {
    const pathname = usePathname();
    const [copied, setCopied] = useState(false);

    const signInHref = useMemo(() => {
        const redirectTo = pathname || `/u/${targetUserId}`;
        return `/auth/login?redirect=${encodeURIComponent(redirectTo)}`;
    }, [pathname, targetUserId]);

    const {
        relationshipStatus,
        isFollowing,
        loadingAction,
        isLoading,
        connect,
        withdraw,
        accept,
        decline,
        remove,
        toggleFollowing,
        message,
        block,
        unblock,
    } = useRelationshipStatus({
        targetUserId,
        viewerUserId,
        initialConnectionState,
        initialIsFollowing,
    });

    useEffect(() => {
        if (!copied) {
            return;
        }

        const timeoutId = window.setTimeout(() => setCopied(false), 1500);
        return () => window.clearTimeout(timeoutId);
    }, [copied]);

    const handleCopyProfileLink = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
        } catch (error) {
            console.error('[ProfileRelationshipCtaGroup.handleCopyProfileLink]', error);
        }
    }, []);

    const primaryAction = useMemo<ActionConfig>(() => {
        switch (relationshipStatus) {
            case 'not_logged_in':
                return {
                    id: 'sign-in-connect',
                    label: 'Sign in to Connect',
                    icon: LogIn,
                    href: signInHref,
                };
            case 'self':
                return {
                    id: 'edit-profile',
                    label: 'Edit Profile',
                    icon: Edit3,
                    href: '/dancer/settings',
                };
            case 'pending_sent':
                return {
                    id: 'request-pending',
                    label: 'Pending',
                    icon: Clock,
                    disabled: true,
                };
            case 'pending_received':
                return {
                    id: 'accept-connection',
                    label: 'Accept',
                    icon: UserCheck,
                    onClick: accept,
                    loading: loadingAction === 'accept',
                };
            case 'connected':
                return {
                    id: 'message',
                    label: 'Message',
                    icon: Mail,
                    onClick: message,
                    loading: loadingAction === 'message',
                };
            case 'blocked':
                return {
                    id: 'blocked',
                    label: 'Unavailable',
                    icon: UserX,
                    disabled: true,
                };
            case 'following':
            case 'logged_in_not_connected':
            default:
                return {
                    id: 'connect',
                    label: 'Connect',
                    icon: UserPlus,
                    onClick: connect,
                    loading: loadingAction === 'connect',
                };
        }
    }, [relationshipStatus, signInHref, accept, message, connect, loadingAction]);

    const secondaryActions = useMemo<DropdownMenuItem[]>(() => {
        const actions: DropdownMenuItem[] = [];

        if (relationshipStatus === 'pending_sent') {
            actions.push({
                id: 'withdraw',
                label: 'Withdraw',
                icon: X,
                onClick: withdraw,
                loading: loadingAction === 'withdraw',
            });
        }

        if (relationshipStatus === 'pending_received') {
            actions.push({
                id: 'decline',
                label: 'Decline',
                icon: X,
                onClick: decline,
                loading: loadingAction === 'decline',
            });
        }

        if (relationshipStatus === 'logged_in_not_connected' || relationshipStatus === 'following' || relationshipStatus === 'connected') {
            actions.push({
                id: 'follow',
                label: loadingAction === 'follow' ? 'Updating...' : (isFollowing ? 'Unfollow' : 'Follow'),
                icon: isFollowing ? UserCheck : UserPlus,
                onClick: toggleFollowing,
                loading: loadingAction === 'follow',
            });
        }

        actions.push({
            id: 'share',
            label: copied ? 'Link Copied' : 'Share',
            icon: copied ? Check : Copy,
            onClick: handleCopyProfileLink,
        });

        if (relationshipStatus === 'connected') {
            actions.push({
                id: 'remove-connection',
                label: 'Remove Connection',
                icon: UserX,
                onClick: remove,
                loading: loadingAction === 'remove',
                danger: true,
            });
        }

        if (relationshipStatus === 'blocked') {
            actions.push({
                id: 'unblock',
                label: 'Unblock',
                icon: UserCheck,
                onClick: unblock,
                loading: loadingAction === 'unblock',
                disabled: isLoading && loadingAction !== 'unblock',
            });
        }

        if (relationshipStatus !== 'self' && relationshipStatus !== 'blocked') {
            actions.push({
                id: 'block-report',
                label: 'Block / Report',
                icon: ShieldOff,
                onClick: async () => {
                    await block();
                    window.location.href = '/contact';
                },
                loading: loadingAction === 'block',
                disabled: isLoading && loadingAction !== 'block',
            });
        }

        return actions;
    }, [relationshipStatus, loadingAction, toggleFollowing, withdraw, decline, isFollowing, copied, handleCopyProfileLink, remove, block, unblock, isLoading]);

    const renderActionButton = useCallback((action: ActionConfig, variant: 'primary' | 'secondary') => {
        const Icon = action.loading ? Loader2 : action.icon;
        const disabled = Boolean(action.disabled || (isLoading && !action.loading));
        const className = [
            baseButtonClass,
            variant === 'primary' ? primaryButtonClass : secondaryButtonClass,
            action.className ?? '',
        ]
            .join(' ')
            .trim();

        if (action.href) {
            return (
                <Link key={action.id} href={action.href} className={className}>
                    <Icon className={`h-4 w-4 ${action.loading ? 'animate-spin' : ''}`} />
                    <span>{action.label}</span>
                </Link>
            );
        }

        return (
            <button
                key={action.id}
                type="button"
                onClick={() => {
                    if (action.onClick) {
                        void action.onClick();
                    }
                }}
                disabled={disabled}
                className={className}
            >
                <Icon className={`h-4 w-4 ${action.loading ? 'animate-spin' : ''}`} />
                <span>{action.label}</span>
            </button>
        );
    }, [isLoading]);

    return (
        <div className="flex w-full flex-wrap items-center justify-end gap-2">
            {renderActionButton(primaryAction, 'primary')}

            <DropdownMenu
                items={secondaryActions}
                triggerLabel="More"
                triggerIcon={MoreHorizontal}
                buttonClassName={`${baseButtonClass} ${secondaryButtonClass} sm:min-w-[98px]`}
                menuWidthClassName="w-[220px]"
                disabled={secondaryActions.length === 0}
            />
        </div>
    );
}
