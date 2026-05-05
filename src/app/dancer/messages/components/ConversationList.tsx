// src/app/dancer/messages/components/ConversationList.tsx
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, Plus, Lock, MessageSquare, UserCheck, AlertCircle } from 'lucide-react';
import { getConversations, searchUsersForMessaging, getOrCreateConversation } from '@/lib/actions/messaging';
import type { ConversationDTO, UserSearchResult } from '@/lib/types/messaging';
import { getInitials } from '@/lib/utils/profile';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'react-toastify';
import { useMessagesStore } from '@/lib/stores/messages';
import type { RealtimeChannel } from '@/lib/supabase/client';

interface ConversationListProps {
    onSelect: (conv: ConversationDTO | null) => void;
    selectedId: string | null;
}

export default function ConversationList({ onSelect, selectedId }: ConversationListProps) {
    const conversations = useMessagesStore((state) => state.conversations);
    const conversationsLoaded = useMessagesStore((state) => state.conversationsLoaded);
    const setConversations = useMessagesStore((state) => state.setConversations);
    const upsertConversation = useMessagesStore((state) => state.upsertConversation);
    const updateConversationPreview = useMessagesStore((state) => state.updateConversationPreview);
    const cacheProfile = useMessagesStore((state) => state.cacheProfile);
    const cacheActorMapping = useMessagesStore((state) => state.cacheActorMapping);
    const activeConversationId = useMessagesStore((state) => state.activeConversationId);
    const currentUserActorId = useMessagesStore((state) => state.currentUserActorId);
    const setTyping = useMessagesStore((state) => state.setTyping);
    const clearTyping = useMessagesStore((state) => state.clearTyping);
    const typingByConversationId = useMessagesStore((state) => state.typingByConversationId);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<UserSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showNewChat, setShowNewChat] = useState(false);
    const [creatingConv, setCreatingConv] = useState<string | null>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
    const activeConversationIdRef = useRef(activeConversationId);
    const currentUserActorIdRef = useRef(currentUserActorId);
    activeConversationIdRef.current = activeConversationId;
    currentUserActorIdRef.current = currentUserActorId;

    // Fetch conversations
    const fetchConversations = useCallback(async () => {
        try {
            setError(null);
            const result = await getConversations();
            if (result.success && result.data) {
                setConversations(result.data);
                result.data.forEach((conv) => {
                    cacheProfile(conv.otherParticipant.userId, {
                        displayName: conv.otherParticipant.displayName,
                        avatarUrl: conv.otherParticipant.avatarUrl,
                        isVerified: conv.otherParticipant.isVerified,
                    });
                    cacheActorMapping(conv.otherParticipant.actorId, conv.otherParticipant.userId);
                });
            } else if (result.error) {
                setError(result.error.message);
                console.error('[ConversationList] Fetch error:', result.error);
            }
        } catch (err) {
            console.error('[ConversationList] Fetch error:', err);
            setError('Failed to load conversations');
        } finally {
            setLoading(false);
        }
    }, [cacheActorMapping, cacheProfile, setConversations]);

    useEffect(() => {
        if (!conversationsLoaded) {
            fetchConversations();
        } else {
            setLoading(false);
        }
    }, [fetchConversations, conversationsLoaded]);

    // Real-time subscription for new messages (local update only)
    // Only recreate channel when the set of conversation IDs actually changes
    const convIdKey = conversations.map((c) => c.id).sort().join(',');
    useEffect(() => {
        if (!convIdKey) return;
        const supabase = createClient();
        const channelId = `messages-inbox-${Date.now()}`;
        let isSubscribed = true;
        const filter = `conversation_id=in.(${convIdKey})`;

        const channel = supabase
            .channel(channelId)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter,
                },
                (payload) => {
                    if (!isSubscribed) return;
                    const newMsg = payload.new as { conversation_id: string; content: string; sender_actor_id: string | null; created_at: string };
                    if (currentUserActorIdRef.current && newMsg.sender_actor_id === currentUserActorIdRef.current) return;
                    const isActive = activeConversationIdRef.current === newMsg.conversation_id;
                    updateConversationPreview(
                        newMsg.conversation_id,
                        {
                            content: newMsg.content,
                            senderActorId: newMsg.sender_actor_id,
                            createdAt: newMsg.created_at,
                        },
                        isActive ? 0 : 1,
                        true
                    );
                }
            )
            .subscribe();

        return () => {
            isSubscribed = false;
            supabase.removeChannel(channel);
        };
    }, [convIdKey, updateConversationPreview]);

    // Subscribe to typing broadcasts for all conversations
    const typingChannelsRef = useRef<RealtimeChannel[]>([]);
    const typingTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
    useEffect(() => {
        if (!convIdKey) return;
        const supabase = createClient();
        const convIds = convIdKey.split(',');
        const channels: RealtimeChannel[] = [];

        for (const convId of convIds) {
            // Join the same channel name ChatWindow uses so broadcast events are shared
            const channel = supabase
                .channel(`messages-${convId}`)
                .on(
                    'broadcast',
                    { event: 'typing' },
                    (payload) => {
                        const { actorId, isTyping } = payload.payload as { actorId: string; isTyping: boolean };
                        if (currentUserActorIdRef.current && actorId === currentUserActorIdRef.current) return;

                        if (isTyping) {
                            setTyping(convId);
                            if (typingTimersRef.current[convId]) clearTimeout(typingTimersRef.current[convId]);
                            typingTimersRef.current[convId] = setTimeout(() => {
                                clearTyping(convId);
                                delete typingTimersRef.current[convId];
                            }, 4000);
                        } else {
                            clearTyping(convId);
                            if (typingTimersRef.current[convId]) {
                                clearTimeout(typingTimersRef.current[convId]);
                                delete typingTimersRef.current[convId];
                            }
                        }
                    }
                )
                .subscribe();
            channels.push(channel);
        }

        typingChannelsRef.current = channels;

        return () => {
            for (const ch of channels) {
                supabase.removeChannel(ch);
            }
            typingChannelsRef.current = [];
            for (const timer of Object.values(typingTimersRef.current)) {
                clearTimeout(timer);
            }
            typingTimersRef.current = {};
        };
    }, [convIdKey, setTyping, clearTyping]);

    // Cleanup debounce timer on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    // Search with debounce
    const handleSearch = (query: string) => {
        setSearchQuery(query);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        if (query.length < 2) {
            setSearchResults([]);
            setShowNewChat(false);
            return;
        }

        debounceRef.current = setTimeout(async () => {
            setIsSearching(true);
            try {
                const result = await searchUsersForMessaging(query);
                if (result.success && result.data) {
                setSearchResults(result.data);
                setShowNewChat(true);
            } else if (result.error) {
                    toast.error(result.error.message);
                    setSearchResults([]);
                    setShowNewChat(true);
                }
            } catch (err) {
                console.error('[ConversationList] Search error:', err);
                toast.error('Search failed. Please try again.');
                setSearchResults([]);
                setShowNewChat(true);
            } finally {
                setIsSearching(false);
            }
    }, 300);
    };

    // Start new conversation
    const handleStartConversation = async (userId: string) => {
        setCreatingConv(userId);
        try {
            const result = await getOrCreateConversation(userId);

            if (!result.success || !result.data) {
                const errorMsg = result.error?.message || 'Failed to create conversation';
                toast.error(errorMsg);
                return;
            }

            const { conversationId, messagingStatus } = result.data;

            // Find in search results for display info
            const user = searchResults.find(r => r.userId === userId);
            if (user) {
                // Use isConnected from search results as the source of truth
                // since we just checked it when searching
                const isConnected = user.isConnected;

                const newConv: ConversationDTO = {
                    id: conversationId,
                    lastMessageAt: new Date().toISOString(),
                    otherParticipant: {
                        userId: user.userId,
                        actorId: user.actorId,
                        displayName: user.displayName,
                        avatarUrl: user.avatarUrl,
                        isVerified: user.isVerified,
                    },
                    lastMessage: null,
                    unreadCount: 0,
                    messagingStatus: {
                        canSend: messagingStatus.canSend,
                        reason: messagingStatus.reason,
                        // Preserve isConnected from search - it's more accurate
                        isConnected: isConnected || messagingStatus.isConnected || false,
                    },
                };

                upsertConversation(newConv);
                cacheProfile(user.userId, {
                    displayName: user.displayName,
                    avatarUrl: user.avatarUrl,
                    isVerified: user.isVerified,
                });
                cacheActorMapping(user.actorId, user.userId);

                onSelect(newConv);
                setSearchQuery('');
                setSearchResults([]);
                setShowNewChat(false);
            }
        } catch (err) {
            console.error('[ConversationList] Create conv error:', err);
            toast.error('Failed to start conversation. Please try again.');
        } finally {
            setCreatingConv(null);
        }
    };

    const formatTime = (dateStr: string) => {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return date.toLocaleDateString([], { weekday: 'short' });
        }
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    };

    const renderSkeletonRows = () => (
        <div className="space-y-3 px-2">
            {[1, 2, 3, 4, 5].map((row) => (
                <div
                    key={row}
                    className="p-3 rounded-xl border border-gray-100 bg-white shadow-sm animate-pulse"
                >
                    <div className="flex gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-100" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-32 bg-gray-100 rounded" />
                            <div className="h-2 w-20 bg-gray-100 rounded" />
                            <div className="h-2 w-full bg-gray-50 rounded" />
                        </div>
                        <div className="h-2 w-10 bg-gray-100 rounded mt-1" />
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="w-full md:w-96 bg-white border-r border-gray-100 h-[calc(100vh-80px)] overflow-y-auto flex flex-col shrink-0">
            {/* Header */}
            <div className="p-6 pb-2 sticky top-0 bg-white z-10">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-gray-900">Messages</h2>
                    <button
                        onClick={() => setShowNewChat(!showNewChat)}
                        className="p-2 text-gray-500 hover:text-[#8B1E1E] hover:bg-red-50 rounded-lg transition-colors"
                        title="New conversation"
                    >
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
                <p className="text-xs text-gray-500 mb-4">
                    Communicate with your dance network.
                </p>

                <div className="relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Search conversations or people..."
                        className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-colors"
                    />
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    {isSearching && (
                        <div className="absolute right-3 top-3 h-4 w-4 rounded-full bg-gray-200 animate-pulse" />
                    )}
                </div>
            </div>

            {/* Search Results / New Chat */}
            {showNewChat && (
                <div className="px-2 py-2 border-b border-gray-100">
                    <p className="text-xs text-gray-500 px-3 py-1 font-medium">Start a conversation</p>
                    {searchResults.length > 0 ? (
                        searchResults.map((user) => (
                            <button
                                key={user.userId}
                                onClick={() => handleStartConversation(user.userId)}
                                disabled={creatingConv === user.userId}
                                className="w-full p-3 rounded-xl hover:bg-gray-50 flex items-center gap-3 text-left disabled:opacity-50"
                            >
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center flex-shrink-0">
                                    {user.avatarUrl ? (
                                        <Image
                                            src={user.avatarUrl}
                                            alt={user.displayName}
                                            width={40}
                                            height={40}
                                            unoptimized
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-amber-800 font-bold text-sm">
                                            {getInitials(user.displayName)}
                                        </span>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-sm font-semibold text-gray-900 truncate">
                                            {user.displayName}
                                        </span>
                                        {user.isConnected ? (
                                            <UserCheck className="w-3.5 h-3.5 text-green-500" />
                                        ) : (
                                            <Lock className="w-3.5 h-3.5 text-amber-500" />
                                        )}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        {user.isConnected ? 'Connected' : user.hasExistingConversation ? 'Existing chat' : 'New contact'}
                                    </span>
                                </div>
                            {creatingConv === user.userId ? (
                                <div className="w-4 h-4 rounded-full bg-gray-200 animate-pulse" />
                            ) : (
                                <MessageSquare className="w-4 h-4 text-gray-400" />
                            )}
                            </button>
                        ))
                    ) : (
                        <div className="px-3 py-6 text-center">
                            <MessageSquare className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                            <p className="text-sm text-gray-500">No people found</p>
                            <p className="text-xs text-gray-400 mt-1">Try a different name</p>
                        </div>
                    )}
                </div>
            )}

            {/* Conversations List */}
            <div className="flex-1 p-2 space-y-1">
                {loading ? (
                    <div className="py-6">
                        {renderSkeletonRows()}
                    </div>
                ) : error ? (
                    <div className="text-center py-8 px-4">
                        <AlertCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
                        <p className="text-sm text-red-600">{error}</p>
                        <button
                            onClick={() => {
                                setLoading(true);
                                fetchConversations();
                            }}
                            className="mt-3 text-xs text-[#8B1E1E] hover:underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : conversations.length === 0 ? (
                    <div className="text-center py-8 px-4">
                        <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No conversations yet</p>
                        <p className="text-xs text-gray-400 mt-1">Search for someone to start chatting</p>
                    </div>
                ) : (
                    conversations
                        .filter(conv =>
                            !searchQuery ||
                            conv.otherParticipant.displayName.toLowerCase().includes(searchQuery.toLowerCase())
                        )
                        .map((conv) => (
                            <div
                                key={conv.id}
                                onClick={() => onSelect(conv)}
                                className={`p-3 rounded-xl cursor-pointer transition-colors flex gap-3 group ${selectedId === conv.id
                                    ? 'bg-red-50 border border-red-100'
                                    : 'hover:bg-gray-50 border border-transparent'
                                    }`}
                            >
                                <div className="relative shrink-0">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                                        {conv.otherParticipant.avatarUrl ? (
                                            <Image
                                                src={conv.otherParticipant.avatarUrl}
                                                alt={conv.otherParticipant.displayName}
                                                width={48}
                                                height={48}
                                                unoptimized
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <span className="text-amber-800 font-bold text-sm">
                                                {getInitials(conv.otherParticipant.displayName)}
                                            </span>
                                        )}
                                    </div>
                                    {conv.unreadCount > 0 && (
                                        <div className="absolute top-0 right-0 w-3 h-3 bg-[#C62828] border-2 border-white rounded-full" />
                                    )}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-0.5">
                                        <div className="flex items-center gap-1.5">
                                            <h4 className={`text-sm font-bold truncate ${selectedId === conv.id ? 'text-[#8B1E1E]' : 'text-gray-900'
                                                }`}>
                                                {conv.otherParticipant.displayName}
                                            </h4>
                                    {!conv.messagingStatus.canSend && (
                                        <Lock className="w-3 h-3 text-amber-500" />
                                    )}
                                        </div>
                                        <span className="text-[10px] text-gray-400 shrink-0">
                                            {conv.lastMessage ? formatTime(conv.lastMessage.createdAt) : ''}
                                        </span>
                                    </div>

                                    <div className="mb-1">
                                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${conv.messagingStatus.isConnected
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-gray-100 text-gray-600'
                                            }`}>
                                            {conv.messagingStatus.isConnected ? 'Connected' : 'Not connected'}
                                        </span>
                                    </div>

                                    <p className={`text-xs truncate ${typingByConversationId[conv.id]
                                        ? 'text-[#C62828] font-medium italic'
                                        : conv.unreadCount > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'
                                        }`}>
                                        {typingByConversationId[conv.id]
                                            ? 'typing...'
                                            : conv.lastMessage?.content || 'No messages yet'}
                                    </p>
                                </div>
                            </div>
                        ))
                )}
            </div>
        </div>
    );
}

