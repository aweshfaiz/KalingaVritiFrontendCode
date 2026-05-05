'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, UserCheck, Clock, X, Mail, Loader2, MoreHorizontal, UserMinus, Settings } from 'lucide-react';
import {
    sendConnectionRequest,
    withdrawRequest,
    acceptConnection,
    declineConnection,
    removeConnection,
    type ConnectionState
} from '@/lib/actions/connections';
import Link from 'next/link';
import { getOrCreateConversation } from '@/lib/actions/messaging';
import { toast } from 'react-toastify';

interface ProfileConnectionButtonProps {
    targetUserId: string;
    initialState: ConnectionState;
}

export default function ProfileConnectionButton({ targetUserId, initialState }: ProfileConnectionButtonProps) {
    const [state, setState] = useState<ConnectionState>(initialState);
    const [loading, setLoading] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [messaging, setMessaging] = useState(false);
    const router = useRouter();

    // Self - show Edit Profile
    if (state.status === 'self') {
        return (
            <Link
                href="/dancer/settings"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
                <Settings className="w-4 h-4" />
                Edit Profile
            </Link>
        );
    }

    // Blocked - hidden
    if (state.status === 'blocked') {
        return null;
    }

    const handleConnect = async () => {
        if (loading) return;
        setLoading(true);

        // Optimistic update
        setState({ status: 'pending', direction: 'sent', connectionId: '' });

        try {
            const result = await sendConnectionRequest({ recipientId: targetUserId });
            if (result.data?.state) {
                setState(result.data.state);
            }
        } catch (error) {
            // Revert on error
            setState(initialState);
            console.error('Failed to send request', error);
        } finally {
            setLoading(false);
        }
    };

    const handleWithdraw = async () => {
        if (loading) return;
        setLoading(true);

        // Optimistic update
        setState({ status: null });

        try {
            await withdrawRequest({ recipientId: targetUserId });
        } catch (error) {
            setState(initialState);
            console.error('Failed to withdraw request', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = async () => {
        if (loading || state.status !== 'pending' || !('connectionId' in state)) return;
        setLoading(true);

        try {
            const result = await acceptConnection({ connectionId: state.connectionId });
            if (result.data) {
                setState({ status: 'accepted', connectionId: state.connectionId });
            }
        } catch (error) {
            console.error('Failed to accept request', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDecline = async () => {
        if (loading || state.status !== 'pending' || !('connectionId' in state)) return;
        setLoading(true);

        try {
            await declineConnection({ connectionId: state.connectionId });
            setState({ status: 'declined' });
        } catch (error) {
            console.error('Failed to decline request', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async () => {
        if (loading || state.status !== 'accepted' || !('connectionId' in state)) return;
        setShowMenu(false);
        if (!confirm('Remove this connection?')) return;
        setLoading(true);

        try {
            await removeConnection({ connectionId: state.connectionId });
            setState({ status: null });
        } catch (error) {
            console.error('Failed to remove connection', error);
        } finally {
            setLoading(false);
        }
    };

    // Not connected or declined - show Connect button
    // UPDATED: Matches "Sharmila Das" screenshot - Dark Red Fill, Fixed Height
    if (state.status === null || state.status === 'declined') {
        return (
            <button
                onClick={handleConnect}
                disabled={loading}
                className="inline-flex items-center justify-center gap-1.5 h-[34px] px-4 bg-[#6D0E0E] text-white text-sm font-semibold rounded-lg hover:bg-[#8B1E1E] transition-colors disabled:opacity-50 shrink-0"
            >
                {loading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                    <UserPlus className="w-3.5 h-3.5" />
                )}
                Connect
            </button>
        );
    }

    // Pending - I sent the request
    if (state.status === 'pending' && 'direction' in state && state.direction === 'sent') {
        return (
            <button
                onClick={handleWithdraw}
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-500 text-sm font-semibold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
                {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <Clock className="w-4 h-4" />
                )}
                Request Sent
            </button>
        );
    }

    // Pending - They sent the request
    if (state.status === 'pending' && 'direction' in state && state.direction === 'received') {
        return (
            <div className="flex items-center gap-2">
                <button
                    onClick={handleAccept}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                    {loading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <UserCheck className="w-4 h-4" />
                    )}
                    Accept
                </button>
                <button
                    onClick={handleDecline}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-600 text-sm font-semibold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                    <X className="w-4 h-4" />
                    Decline
                </button>
            </div>
        );
    }

    // Connected
    const handleMessage = async () => {
        if (messaging) return;
        setMessaging(true);

        try {
            const result = await getOrCreateConversation(targetUserId);
            if (result.success && result.data) {
                router.push(`/dancer/messages/${result.data.conversationId}`);
            } else {
                const errorMessage = result.error?.message || 'Failed to open conversation';
                toast.error(errorMessage);
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to open conversation';
            toast.error(errorMessage);
        } finally {
            setMessaging(false);
        }
    };

    if (state.status === 'accepted') {
        return (
            <div className="flex items-center gap-2">
                <button
                    onClick={handleMessage}
                    disabled={messaging}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                    {messaging ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <Mail className="w-4 h-4" />
                    )}
                    Message
                </button>

                <div className="relative">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-100 text-green-700 text-sm font-semibold rounded-lg hover:bg-green-200 transition-colors"
                    >
                        <UserCheck className="w-4 h-4" />
                        Connected
                        <MoreHorizontal className="w-4 h-4" />
                    </button>

                    {showMenu && (
                        <div className="absolute right-0 top-12 bg-white border border-gray-200 rounded-xl shadow-lg py-2 min-w-[160px] z-10">
                            <button
                                onClick={handleRemove}
                                disabled={loading}
                                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                                <UserMinus className="w-4 h-4" />
                                Remove Connection
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return null;
}
