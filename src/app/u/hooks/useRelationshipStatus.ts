'use client';

import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    acceptConnection,
    blockUser,
    declineConnection,
    removeConnection,
    sendConnectionRequest,
    unblockUser,
    withdrawRequest,
    type ConnectionState,
} from '@/lib/actions/connections';
import { followAction, unfollowAction } from '@/lib/actions/follows';
import { toggleFollow } from '@/lib/actions/follows';
import { getOrCreateConversation } from '@/lib/actions/messaging';

export type RelationshipStatus =
    | 'not_logged_in'
    | 'self'
    | 'logged_in_not_connected'
    | 'pending_sent'
    | 'pending_received'
    | 'connected'
    | 'following'
    | 'blocked';

export type RelationshipAction =
    | 'connect'
    | 'withdraw'
    | 'accept'
    | 'decline'
    | 'remove'
    | 'follow'
    | 'message'
    | 'block'
    | 'unblock';

interface UseRelationshipStatusParams {
    targetUserId: string;
    viewerUserId: string | null;
    initialConnectionState: ConnectionState;
    initialIsFollowing: boolean;
}

interface ActionErrorLike {
    error?: { message?: string };
}

interface PendingConnectionState {
    status: 'pending';
    direction: 'sent' | 'received';
    connectionId: string;
}

interface AcceptedConnectionState {
    status: 'accepted';
    connectionId: string;
}

function isPendingConnectionState(state: ConnectionState): state is PendingConnectionState {
    const pendingLike = state as { direction?: unknown; connectionId?: unknown };
    return (
        state.status === 'pending' &&
        (pendingLike.direction === 'sent' || pendingLike.direction === 'received') &&
        typeof pendingLike.connectionId === 'string'
    );
}

function isAcceptedConnectionState(state: ConnectionState): state is AcceptedConnectionState {
    const acceptedLike = state as { connectionId?: unknown };
    return state.status === 'accepted' && typeof acceptedLike.connectionId === 'string';
}

function getActionError(result: unknown): string | null {
    if (!result || typeof result !== 'object') {
        return null;
    }

    const candidate = result as ActionErrorLike;
    if (!candidate.error) {
        return null;
    }

    return candidate.error.message ?? 'Request failed';
}

export function useRelationshipStatus({
    targetUserId,
    viewerUserId,
    initialConnectionState,
    initialIsFollowing,
}: UseRelationshipStatusParams) {
    const router = useRouter();

    const [connectionState, setConnectionState] = useState<ConnectionState>(initialConnectionState);
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [loadingAction, setLoadingAction] = useState<RelationshipAction | null>(null);

    const relationshipStatus = useMemo<RelationshipStatus>(() => {
        if (!viewerUserId) {
            return 'not_logged_in';
        }

        if (viewerUserId === targetUserId || connectionState.status === 'self') {
            return 'self';
        }

        if (connectionState.status === 'blocked') {
            return 'blocked';
        }

        if (isAcceptedConnectionState(connectionState)) {
            return 'connected';
        }

        if (isPendingConnectionState(connectionState)) {
            return connectionState.direction === 'sent' ? 'pending_sent' : 'pending_received';
        }

        if (isFollowing) {
            return 'following';
        }

        return 'logged_in_not_connected';
    }, [viewerUserId, targetUserId, connectionState, isFollowing]);

    const connect = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        const previousConnection = connectionState;
        const previousFollow = isFollowing;
        setLoadingAction('connect');
        setConnectionState({ status: 'pending', direction: 'sent', connectionId: 'optimistic' });
        setIsFollowing(true);

        try {
            const result = await sendConnectionRequest({ recipientId: targetUserId });
            const errorMessage = getActionError(result);

            if (errorMessage) {
                throw new Error(errorMessage);
            }

            if (result.data?.state) {
                setConnectionState(result.data.state);
            }

            const followResult = await followAction(targetUserId);
            if (!followResult.success) {
                setIsFollowing(previousFollow);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            setIsFollowing(previousFollow);
            console.error('[useRelationshipStatus.connect]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState, isFollowing]);

    const withdraw = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        const previousConnection = connectionState;
        setLoadingAction('withdraw');
        setConnectionState({ status: null });

        try {
            const result = await withdrawRequest({ recipientId: targetUserId });
            const errorMessage = getActionError(result);

            if (errorMessage) {
                throw new Error(errorMessage);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            console.error('[useRelationshipStatus.withdraw]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState]);

    const accept = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        if (!isPendingConnectionState(connectionState) || connectionState.direction !== 'received') {
            return;
        }

        const pendingConnectionId = connectionState.connectionId;
        const previousConnection = connectionState;
        const previousFollow = isFollowing;
        setLoadingAction('accept');
        setConnectionState({ status: 'accepted', connectionId: pendingConnectionId });
        setIsFollowing(true);

        try {
            const result = await acceptConnection({ connectionId: pendingConnectionId });
            const errorMessage = getActionError(result);

            if (errorMessage) {
                throw new Error(errorMessage);
            }

            const followResult = await followAction(targetUserId);
            if (!followResult.success) {
                setIsFollowing(previousFollow);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            setIsFollowing(previousFollow);
            console.error('[useRelationshipStatus.accept]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState, isFollowing]);

    const decline = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        if (!isPendingConnectionState(connectionState) || connectionState.direction !== 'received') {
            return;
        }

        const pendingConnectionId = connectionState.connectionId;
        const previousConnection = connectionState;
        setLoadingAction('decline');
        setConnectionState({ status: null });

        try {
            const result = await declineConnection({ connectionId: pendingConnectionId });
            const errorMessage = getActionError(result);

            if (errorMessage) {
                throw new Error(errorMessage);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            console.error('[useRelationshipStatus.decline]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState]);

    const remove = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        if (!isAcceptedConnectionState(connectionState)) {
            return;
        }

        const acceptedConnectionId = connectionState.connectionId;
        const previousConnection = connectionState;
        const previousFollow = isFollowing;
        setLoadingAction('remove');
        setConnectionState({ status: null });
        setIsFollowing(false);

        try {
            const result = await removeConnection({ connectionId: acceptedConnectionId });
            const errorMessage = getActionError(result);

            if (errorMessage) {
                throw new Error(errorMessage);
            }

            const unfollowResult = await unfollowAction(targetUserId);
            if (!unfollowResult.success) {
                setIsFollowing(previousFollow);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            setIsFollowing(previousFollow);
            console.error('[useRelationshipStatus.remove]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState, isFollowing]);

    const toggleFollowing = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        const previousFollow = isFollowing;
        setLoadingAction('follow');
        setIsFollowing(!previousFollow);

        try {
            const result = await toggleFollow(targetUserId);
            if (!result.success) {
                throw new Error(result.error ?? 'Unable to update follow state');
            }

            if (typeof result.isFollowing === 'boolean') {
                setIsFollowing(result.isFollowing);
            }
        } catch (error) {
            setIsFollowing(previousFollow);
            console.error('[useRelationshipStatus.toggleFollowing]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, isFollowing]);

    const message = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        setLoadingAction('message');

        try {
            const result = await getOrCreateConversation(targetUserId);
            if (!result.success || !result.data?.conversationId) {
                throw new Error(result.error?.message ?? 'Unable to open conversation');
            }

            router.push(`/dancer/messages/${result.data.conversationId}`);
        } catch (error) {
            console.error('[useRelationshipStatus.message]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, router]);

    const block = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        const previousConnection = connectionState;
        setLoadingAction('block');
        setConnectionState({ status: 'blocked' });

        try {
            const result = await blockUser({ recipientId: targetUserId });
            const errorMessage = getActionError(result);
            if (errorMessage) {
                throw new Error(errorMessage);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            console.error('[useRelationshipStatus.block]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState]);

    const unblock = useCallback(async () => {
        if (!viewerUserId || viewerUserId === targetUserId || loadingAction) {
            return;
        }

        const previousConnection = connectionState;
        setLoadingAction('unblock');
        setConnectionState({ status: null });

        try {
            const result = await unblockUser({ recipientId: targetUserId });
            const errorMessage = getActionError(result);
            if (errorMessage) {
                throw new Error(errorMessage);
            }
        } catch (error) {
            setConnectionState(previousConnection);
            console.error('[useRelationshipStatus.unblock]', error);
        } finally {
            setLoadingAction(null);
        }
    }, [viewerUserId, targetUserId, loadingAction, connectionState]);

    return {
        relationshipStatus,
        connectionState,
        isFollowing,
        loadingAction,
        isLoading: loadingAction !== null,
        connect,
        withdraw,
        accept,
        decline,
        remove,
        toggleFollowing,
        message,
        block,
        unblock,
    };
}
