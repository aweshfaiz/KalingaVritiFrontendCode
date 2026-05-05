'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, MessageSquare, User, Users, Loader2, ArrowLeft, UserMinus } from 'lucide-react';
import Image from 'next/image';
import { getMyConnections } from '@/lib/api/client';
import { getInitials } from '@/lib/utils/profile';
import { getOrCreateConversation } from '@/lib/actions/messaging';
import { removeConnection } from '@/lib/actions/connections';
import { toast } from 'react-toastify';

interface ConnectedUser {
    id: string;
    display_name: string;
    avatar_url: string | null;
    bio: string | null;
}

interface Connection {
    id: string;
    connected_at: string;
    connected_user: ConnectedUser;
}

export default function AllConnectionsPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [connections, setConnections] = useState<Connection[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [messagingUserId, setMessagingUserId] = useState<string | null>(null);
    const [removingConnectionId, setRemovingConnectionId] = useState<string | null>(null);

    useEffect(() => {
        async function fetchConnections() {
            setLoading(true);
            setError(null);

            try {
                const result = await getMyConnections();

                if ('data' in result && result.data) {
                    setConnections(result.data);
                } else if ('error' in result && result.error) {
                    console.error('[AllConnections] Error:', result.error);
                    setError(typeof result.error === 'string' ? result.error : result.error.message);
                }
            } catch (err) {
                console.error('[AllConnections] Exception:', err);
                setError('Failed to load connections');
            }

            setLoading(false);
        }

        fetchConnections();
    }, []);

    const filteredConnections = connections.filter(conn =>
        conn.connected_user?.display_name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false
    );

    const handleMessage = async (userId: string) => {
        if (messagingUserId) return;
        setMessagingUserId(userId);

        try {
            const result = await getOrCreateConversation(userId);
            if (result.success && result.data) {
                router.push(`/dancer/messages/${result.data.conversationId}`);
            } else {
                const errorMessage = result.error?.message || 'Failed to open conversation';
                toast.error(errorMessage);
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to open conversation';
            toast.error(errorMessage);
        } finally {
            setMessagingUserId(null);
        }
    };

    const handleRemoveConnection = async (connectionId: string, displayName: string) => {
        if (removingConnectionId) return;

        const confirmed = window.confirm(`Remove ${displayName} from your connections?`);
        if (!confirmed) return;

        setRemovingConnectionId(connectionId);

        try {
            const result = await removeConnection({ connectionId });
            if (result?.data?.success) {
                setConnections(prev => prev.filter(c => c.id !== connectionId));
                toast.success(`Removed ${displayName} from connections`);
            } else {
                toast.error('Failed to remove connection');
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to remove connection';
            toast.error(errorMessage);
        } finally {
            setRemovingConnectionId(null);
        }
    };

    const renderSkeleton = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                <div key={item} className="border border-gray-100 rounded-2xl p-5 bg-white shadow-sm animate-pulse">
                    <div className="flex gap-4">
                        <div className="w-14 h-14 rounded-full bg-gray-100" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-32 bg-gray-100 rounded" />
                            <div className="h-2 w-24 bg-gray-50 rounded" />
                        </div>
                    </div>
                    <div className="mt-4 h-8 bg-gray-50 rounded-lg" />
                </div>
            ))}
        </div>
    );

    return (
        <div className="max-w-[1600px] mx-auto p-6 md:p-8">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/dancer/my-network"
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-600" />
                        </Link>
                        <div>
                            <h2 className="text-[#8B1E1E] font-semibold text-sm uppercase tracking-wide">
                                All Connections
                            </h2>
                            {!loading && (
                                <p className="text-xs text-gray-500 mt-1">
                                    {connections.length} {connections.length === 1 ? 'artist' : 'artists'} in your network
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Search connections..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-xs w-full sm:w-64 focus:outline-none focus:border-[#8B1E1E] focus:ring-1 focus:ring-[#8B1E1E]"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    </div>
                </div>

                {/* Loading state */}
                {loading && renderSkeleton()}

                {/* Error state */}
                {error && !loading && (
                    <div className="text-center py-8">
                        <p className="text-red-500 text-sm mb-2">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="text-xs text-[#8B1E1E] underline"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {/* Empty state */}
                {!loading && !error && connections.length === 0 && (
                    <div className="text-center py-12">
                        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No connections yet</p>
                        <p className="text-xs text-gray-400 mt-1">Accept pending requests or connect with other artists!</p>
                    </div>
                )}

                {/* No search results */}
                {!loading && !error && connections.length > 0 && filteredConnections.length === 0 && (
                    <div className="text-center py-12">
                        <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No connections match &quot;{searchQuery}&quot;</p>
                        <button
                            onClick={() => setSearchQuery('')}
                            className="text-xs text-[#8B1E1E] underline mt-2"
                        >
                            Clear search
                        </button>
                    </div>
                )}

                {/* Connections grid */}
                {!loading && !error && filteredConnections.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredConnections.map((conn) => (
                            <div key={conn.id} className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow bg-white flex flex-col gap-4">
                                <Link href={`/u/${conn.connected_user.id}`} className="flex gap-4 hover:opacity-80">
                                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center flex-shrink-0">
                                        {conn.connected_user.avatar_url ? (
                                            <Image
                                                src={conn.connected_user.avatar_url}
                                                alt={conn.connected_user.display_name}
                                                width={56}
                                                height={56}
                                                className="w-full h-full object-cover"
                                                unoptimized
                                            />
                                        ) : (
                                            <span className="text-amber-800 font-bold text-lg">
                                                {getInitials(conn.connected_user.display_name)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="text-sm font-bold text-gray-900 truncate">
                                            {conn.connected_user.display_name}
                                        </h4>
                                        {conn.connected_user.bio && (
                                            <p className="text-xs text-gray-500 truncate mt-1">
                                                {conn.connected_user.bio}
                                            </p>
                                        )}
                                    </div>
                                </Link>

                                <div className="flex gap-2 mt-auto pt-2 border-t border-gray-50">
                                    <button
                                        onClick={() => handleMessage(conn.connected_user.id)}
                                        disabled={messagingUserId === conn.connected_user.id}
                                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-[#C62828] text-white text-xs font-semibold rounded-lg hover:bg-[#B71C1C] transition-colors"
                                    >
                                        {messagingUserId === conn.connected_user.id ? (
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                            <MessageSquare className="w-3.5 h-3.5" />
                                        )}
                                        Message
                                    </button>
                                    <Link
                                        href={`/u/${conn.connected_user.id}`}
                                        className="px-3 py-2 border border-gray-200 text-gray-500 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                                    >
                                        <User className="w-4 h-4" />
                                    </Link>
                                    <button
                                        onClick={() => handleRemoveConnection(conn.id, conn.connected_user.display_name)}
                                        disabled={removingConnectionId === conn.id}
                                        className="px-3 py-2 border border-gray-200 text-gray-400 rounded-lg hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors flex items-center justify-center"
                                        title="Remove connection"
                                    >
                                        {removingConnectionId === conn.id ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <UserMinus className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
