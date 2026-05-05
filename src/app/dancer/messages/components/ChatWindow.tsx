// src/app/dancer/messages/components/ChatWindow.tsx
'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Eye, Paperclip, Smile, Send, AlertCircle,
    Lock, UserCheck, UserPlus, Clock, CheckCircle2, RefreshCw, X, ImageIcon
} from 'lucide-react';
import type { MessageDTO, ConversationDTO, MessagingStatus } from '@/lib/types/messaging';
import { getInitials } from '@/lib/utils/profile';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'react-toastify';
import type { RealtimeChannel } from '@/lib/supabase/client';
import { useMessagesStore } from '@/lib/stores/messages';

interface ChatWindowProps {
    conversation: ConversationDTO | null;
    currentUserId?: string;
    currentUserActorId?: string;
}

const EMOJI_CATEGORIES: { label: string; emojis: string[] }[] = [
    { label: 'Smileys', emojis: ['😀', '😂', '🥹', '😍', '🤩', '😘', '😜', '🤗', '🤔', '😏', '😢', '😭', '😤', '🥳', '😎', '🤯', '🥺', '😴'] },
    { label: 'Gestures', emojis: ['👍', '👎', '👏', '🙌', '🤝', '✌️', '🤞', '💪', '🙏', '👋', '🫶', '❤️'] },
    { label: 'Hearts', emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '💗', '💖', '💕', '💝'] },
    { label: 'Activities', emojis: ['💃', '🕺', '🎶', '🎵', '🎤', '🎭', '🎪', '🥁', '🪘', '🎻'] },
    { label: 'Nature', emojis: ['🌸', '🌺', '🌻', '🌹', '🌷', '🪷', '🌿', '🍀', '🌙', '⭐', '🔥', '💫'] },
    { label: 'Food', emojis: ['☕', '🍵', '🧁', '🎂', '🍰', '🍫', '🍬', '🥤'] },
    { label: 'Objects', emojis: ['📸', '🎬', '📱', '💻', '📚', '✏️', '🎁', '🏆', '🥇', '🔔'] },
    { label: 'Symbols', emojis: ['✅', '❌', '⚠️', '💯', '✨', '🎯', '💡', '🚀'] },
];

const IMAGE_URL_REGEX = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|bmp|svg)(\?.*)?$/i;

export default function ChatWindow({ conversation, currentUserId, currentUserActorId }: ChatWindowProps) {
    const [inputValue, setInputValue] = useState('');
    const [sending, setSending] = useState(false);
    const [loadingMessages, setLoadingMessages] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [uploading, setUploading] = useState(false);
    const messagingStatus = useMessagesStore((state) =>
        conversation?.id ? state.messagingStatusByConversationId[conversation.id] : undefined
    ) ?? { canSend: true, reason: null };
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [loadingMore, setLoadingMore] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const emojiRef = useRef<HTMLDivElement>(null);
    const channelRef = useRef<RealtimeChannel | null>(null);
    const messages = useMessagesStore((state) =>
        conversation?.id ? state.messagesByConversationId[conversation.id] || [] : []
    );
    const setMessages = useMessagesStore((state) => state.setMessages);
    const prependMessages = useMessagesStore((state) => state.prependMessages);
    const appendMessage = useMessagesStore((state) => state.appendMessage);
    const replaceMessage = useMessagesStore((state) => state.replaceMessage);
    const markMessageFailed = useMessagesStore((state) => state.markMessageFailed);
    const setMessagingStatus = useMessagesStore((state) => state.setMessagingStatus);
    const clearUnread = useMessagesStore((state) => state.clearUnread);
    const updateConversationPreview = useMessagesStore((state) => state.updateConversationPreview);
    const cacheProfile = useMessagesStore((state) => state.cacheProfile);
    const cacheActorMapping = useMessagesStore((state) => state.cacheActorMapping);
    const actorToUserId = useMessagesStore((state) => state.actorToUserId);
    const profileCache = useMessagesStore((state) => state.profileCache);
    const activeConversationId = useMessagesStore((state) => state.activeConversationId);
    const setTyping = useMessagesStore((state) => state.setTyping);
    const clearTyping = useMessagesStore((state) => state.clearTyping);
    const isOtherTyping = useMessagesStore((state) =>
        conversation?.id ? !!state.typingByConversationId[conversation.id] : false
    );

    // Refs for values used inside realtime callbacks to avoid stale closures & channel churn
    const actorToUserIdRef = useRef(actorToUserId);
    const profileCacheRef = useRef(profileCache);
    const activeConversationIdRef = useRef(activeConversationId);
    const currentUserActorIdRef = useRef(currentUserActorId);
    const typingTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
    const typingEmitRef = useRef<ReturnType<typeof setTimeout>>(undefined);
    const lastTypingEmitRef = useRef(0);
    useEffect(() => { actorToUserIdRef.current = actorToUserId; }, [actorToUserId]);
    useEffect(() => { profileCacheRef.current = profileCache; }, [profileCache]);
    useEffect(() => { activeConversationIdRef.current = activeConversationId; }, [activeConversationId]);
    useEffect(() => { currentUserActorIdRef.current = currentUserActorId; }, [currentUserActorId]);
    // Cleanup typing timers on unmount
    useEffect(() => () => {
        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        if (typingEmitRef.current) clearTimeout(typingEmitRef.current);
    }, []);

    const renderMessageSkeleton = () => (
        <div className="space-y-4">
            {[1, 2, 3, 4].map((row) => (
                <div key={row} className={`flex ${row % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                    <div className="p-3 rounded-2xl max-w-[70%] bg-white border border-gray-100 shadow-sm animate-pulse">
                        <div className="h-3 w-40 bg-gray-100 rounded" />
                        <div className="h-3 w-24 bg-gray-50 rounded mt-2" />
                    </div>
                </div>
            ))}
        </div>
    );

    // Fetch messages
    const fetchMessages = useCallback(async (cursor?: string) => {
        if (!conversation?.id) return;

        if (cursor) {
            setLoadingMore(true);
        } else {
            setLoadingMessages(true);
        }
        setError(null);

        try {
            const supabase = createClient();
            let query = supabase
                .from('messages')
                .select(`
                    id,
                    conversation_id,
                    sender_actor_id,
                    content,
                    created_at,
                    actors:sender_actor_id (
                        id,
                        type,
                        user_id,
                        profiles:user_id (
                            display_name,
                            avatar_url
                        )
                    )
                `)
                .eq('conversation_id', conversation.id)
                .order('created_at', { ascending: false })
                .limit(51);

            if (cursor) {
                query = query.lt('created_at', cursor);
            }

            const { data, error: queryError } = await query;

            if (queryError) {
                setError('Failed to load messages');
                toast.error('Failed to load messages');
            } else if (data) {
                const hasMore = data.length > 50;
                const sliced = data.slice(0, 50);
                const mapped: MessageDTO[] = sliced.reverse().map((m) => {
                    const actor = m.actors as { id: string; type: string; user_id: string; profiles: { display_name: string; avatar_url: string | null } | null } | null;
                    if (actor?.user_id && actor.profiles) {
                        cacheProfile(actor.user_id, {
                            displayName: actor.profiles.display_name,
                            avatarUrl: actor.profiles.avatar_url ?? null,
                        });
                        cacheActorMapping(actor.id, actor.user_id);
                    }
                    return {
                        id: m.id,
                        conversationId: m.conversation_id,
                        senderActorId: m.sender_actor_id,
                        content: m.content,
                        createdAt: m.created_at,
                        sender: actor?.profiles ? {
                            id: actor.user_id,
                            type: actor.type as 'user' | 'org',
                            displayName: actor.profiles.display_name,
                            avatarUrl: actor.profiles.avatar_url,
                        } : null,
                    };
                });

                if (cursor) {
                    prependMessages(conversation.id, mapped);
                } else {
                    setMessages(conversation.id, mapped);
                }
                setNextCursor(hasMore ? sliced[sliced.length - 1]?.created_at ?? null : null);

                if (!cursor && currentUserActorId) {
                    const latestId = mapped[mapped.length - 1]?.id;
                    if (latestId) {
                        await supabase
                            .from('conversation_participants')
                            .update({
                                last_read_at: new Date().toISOString(),
                                last_read_message_id: latestId,
                            })
                            .eq('conversation_id', conversation.id)
                            .eq('actor_id', currentUserActorId);
                    }
                    clearUnread(conversation.id);
                }
            }
        } catch (err) {
            console.error('[ChatWindow] Failed to fetch messages:', err);
            setError('Failed to load messages');
            toast.error('Failed to load messages');
        } finally {
            setLoadingMessages(false);
            setLoadingMore(false);
        }
    }, [cacheActorMapping, cacheProfile, conversation?.id, prependMessages, setMessages, clearUnread]);

    // Fetch messaging status
    const fetchMessagingStatus = useCallback(async () => {
        if (!conversation?.id || !currentUserActorId) return;

        try {
            const supabase = createClient();
            const { data, error: statusError } = await (supabase as any).rpc('get_messaging_status', {
                conv_id: conversation.id,
                my_actor: currentUserActorId,
            });
            if (!statusError && data) {
                setMessagingStatus(conversation.id, data as MessagingStatus);
            }
        } catch (err) {
            console.error('[ChatWindow] Failed to get messaging status:', err);
        }
    }, [conversation?.id, currentUserActorId, setMessagingStatus]);

    // Initial load
    useEffect(() => {
        if (conversation?.id) {
            cacheProfile(conversation.otherParticipant.userId, {
                displayName: conversation.otherParticipant.displayName,
                avatarUrl: conversation.otherParticipant.avatarUrl,
                isVerified: conversation.otherParticipant.isVerified,
            });
            cacheActorMapping(conversation.otherParticipant.actorId, conversation.otherParticipant.userId);
            if (currentUserActorId && currentUserId) {
                cacheActorMapping(currentUserActorId, currentUserId);
            }
            fetchMessages();
            fetchMessagingStatus();
            setNextCursor(null);
        }
    }, [cacheActorMapping, cacheProfile, conversation, currentUserActorId, currentUserId, fetchMessages, fetchMessagingStatus, clearUnread]);

    // Real-time subscription for new messages (broadcast + DB changes)
    useEffect(() => {
        if (!conversation?.id) return;

        const supabase = createClient();
        const channelId = `messages-${conversation.id}`;
        let isSubscribed = true;

        const channel = supabase
            .channel(channelId)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `conversation_id=eq.${conversation.id}`
                },
                async (payload) => {
                    if (!isSubscribed) return;
                    const newMsg = payload.new as { id: string; conversation_id: string; sender_actor_id: string; content: string; created_at: string };
                    const myActorId = currentUserActorIdRef.current;
                    if (myActorId && newMsg.sender_actor_id === myActorId) return;

                    // A real message arrived — clear the typing indicator for this conversation
                    clearTyping(conversation.id);

                    const senderUserId = actorToUserIdRef.current[newMsg.sender_actor_id] ?? conversation.otherParticipant.userId;
                    const cachedProfile = senderUserId ? profileCacheRef.current[senderUserId] : undefined;
                    const displayName = cachedProfile?.displayName ?? conversation.otherParticipant.displayName;
                    const avatarUrl = cachedProfile?.avatarUrl ?? conversation.otherParticipant.avatarUrl ?? null;

                    const message: MessageDTO = {
                        id: newMsg.id,
                        conversationId: newMsg.conversation_id,
                        senderActorId: newMsg.sender_actor_id,
                        content: newMsg.content,
                        createdAt: newMsg.created_at,
                        sender: senderUserId ? {
                            id: senderUserId,
                            type: 'user',
                            displayName,
                            avatarUrl,
                        } : null,
                    };

                    appendMessage(conversation.id, message);
                    updateConversationPreview(
                        conversation.id,
                        {
                            content: newMsg.content,
                            senderActorId: newMsg.sender_actor_id,
                            createdAt: newMsg.created_at,
                        },
                        activeConversationIdRef.current === conversation.id ? 0 : 1,
                        true
                    );

                    if (activeConversationIdRef.current === conversation.id && myActorId) {
                        await supabase
                            .from('conversation_participants')
                            .update({
                                last_read_at: new Date().toISOString(),
                                last_read_message_id: newMsg.id,
                            })
                            .eq('conversation_id', conversation.id)
                            .eq('actor_id', myActorId);
                        clearUnread(conversation.id);
                    }
                }
            )
            .on(
                'broadcast',
                { event: 'typing' },
                (payload) => {
                    if (!isSubscribed) return;
                    const { actorId, isTyping } = payload.payload as { actorId: string; isTyping: boolean };
                    const myActorId = currentUserActorIdRef.current;
                    if (myActorId && actorId === myActorId) return;

                    if (isTyping) {
                        setTyping(conversation.id);
                        // Auto-clear after 4 seconds if no further typing event received
                        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
                        typingTimeoutRef.current = setTimeout(() => {
                            clearTyping(conversation.id);
                        }, 4000);
                    } else {
                        clearTyping(conversation.id);
                        if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
                    }
                }
            )
            .subscribe();

        channelRef.current = channel;

        return () => {
            isSubscribed = false;
            channelRef.current = null;
            supabase.removeChannel(channel);
            clearTyping(conversation.id);
            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
        };
    }, [conversation?.id, conversation?.otherParticipant.avatarUrl, conversation?.otherParticipant.displayName, conversation?.otherParticipant.userId, appendMessage, updateConversationPreview, clearUnread, setTyping, clearTyping]);

    // Scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Emit typing broadcast when user types (throttled: at most once per 2s)
    useEffect(() => {
        if (!conversation?.id || !channelRef.current || !currentUserActorId) return;
        if (!inputValue.trim()) {
            // User cleared input — send stop_typing
            if (lastTypingEmitRef.current > 0) {
                channelRef.current.send({
                    type: 'broadcast',
                    event: 'typing',
                    payload: { actorId: currentUserActorId, isTyping: false },
                });
                lastTypingEmitRef.current = 0;
            }
            return;
        }
        const now = Date.now();
        if (now - lastTypingEmitRef.current < 2000) return; // throttle: 2s
        lastTypingEmitRef.current = now;
        channelRef.current.send({
            type: 'broadcast',
            event: 'typing',
            payload: { actorId: currentUserActorId, isTyping: true },
        });
    }, [inputValue, conversation?.id, currentUserActorId]);

    if (!conversation) return null;

    const handleSend = async () => {
        if (!inputValue.trim() || sending || !messagingStatus.canSend) return;

        const content = inputValue.trim();
        setSending(true);
        setInputValue('');
        setError(null);

        // Emit stop_typing on send
        if (channelRef.current && currentUserActorId) {
            channelRef.current.send({
                type: 'broadcast',
                event: 'typing',
                payload: { actorId: currentUserActorId, isTyping: false },
            });
            lastTypingEmitRef.current = 0;
        }

        // Optimistic update
        const tempId = `temp-${Date.now()}`;
        const optimisticMsg: MessageDTO = {
            id: tempId,
            conversationId: conversation.id,
            senderActorId: currentUserActorId ?? null,
            content,
            createdAt: new Date().toISOString(),
            sender: {
                id: currentUserId ?? '',
                type: 'user',
                displayName: 'You',
                avatarUrl: null,
            },
            status: 'sending',
            tempId,
        };
        appendMessage(conversation.id, optimisticMsg);
        updateConversationPreview(
            conversation.id,
            {
                content,
                senderActorId: currentUserActorId ?? null,
                createdAt: optimisticMsg.createdAt,
            },
            0,
            true
        );

        try {
            const supabase = createClient();
            const { data, error: insertError } = await supabase
                .from('messages')
                .insert({
                    conversation_id: conversation.id,
                    sender_actor_id: currentUserActorId,
                    content,
                })
                .select('id, conversation_id, sender_actor_id, content, created_at')
                .single();

            if (insertError) {
                setError(insertError.message);
                toast.error(insertError.message);
                markMessageFailed(conversation.id, tempId);
                setInputValue(content);
                return;
            }

            const message: MessageDTO = {
                id: data.id,
                conversationId: data.conversation_id,
                senderActorId: data.sender_actor_id,
                content: data.content,
                createdAt: data.created_at,
                sender: {
                    id: currentUserId ?? '',
                    type: 'user',
                    displayName: 'You',
                    avatarUrl: null,
                },
                status: 'sent',
            };

            replaceMessage(conversation.id, tempId, message);
            updateConversationPreview(
                conversation.id,
                {
                    content: data.content,
                    senderActorId: data.sender_actor_id,
                    createdAt: data.created_at,
                },
                0,
                true
            );
            fetchMessagingStatus();
            if (data?.id && currentUserActorId) {
                await supabase
                    .from('conversation_participants')
                    .update({
                        last_read_at: new Date().toISOString(),
                        last_read_message_id: data.id,
                    })
                    .eq('conversation_id', conversation.id)
                    .eq('actor_id', currentUserActorId);
                clearUnread(conversation.id);
            }
        } catch (err) {
            console.error('[ChatWindow.handleSend]', err);
            const errorMsg = err instanceof Error ? err.message : 'Failed to send message';
            setError(errorMsg);
            toast.error(errorMsg);
            markMessageFailed(conversation.id, tempId);
            setInputValue(content);
        } finally {
            setSending(false);
            inputRef.current?.focus();
        }
    };

    const handleRetry = async (msg: MessageDTO) => {
        if (!conversation?.id) return;
        if (!msg.tempId) return;
        setError(null);
        const content = msg.content;
        setSending(true);
        replaceMessage(conversation.id, msg.tempId, { ...msg, status: 'sending' });
        try {
            const supabase = createClient();
            const { data, error: insertError } = await supabase
                .from('messages')
                .insert({
                    conversation_id: conversation.id,
                    sender_actor_id: currentUserActorId,
                    content,
                })
                .select('id, conversation_id, sender_actor_id, content, created_at')
                .single();

            if (insertError) {
                setError(insertError.message);
                toast.error(insertError.message);
                markMessageFailed(conversation.id, msg.tempId);
                return;
            }

            const message: MessageDTO = {
                id: data.id,
                conversationId: data.conversation_id,
                senderActorId: data.sender_actor_id,
                content: data.content,
                createdAt: data.created_at,
                sender: {
                    id: currentUserId ?? '',
                    type: 'user',
                    displayName: 'You',
                    avatarUrl: null,
                },
                status: 'sent',
            };

            replaceMessage(conversation.id, msg.tempId, message);
            updateConversationPreview(
                conversation.id,
                {
                    content: data.content,
                    senderActorId: data.sender_actor_id,
                    createdAt: data.created_at,
                },
                0,
                true
            );
            fetchMessagingStatus();
            if (data?.id && currentUserActorId) {
                await supabase
                    .from('conversation_participants')
                    .update({
                        last_read_at: new Date().toISOString(),
                        last_read_message_id: data.id,
                    })
                    .eq('conversation_id', conversation.id)
                    .eq('actor_id', currentUserActorId);
                clearUnread(conversation.id);
            }
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Failed to send message';
            setError(errorMsg);
            toast.error(errorMsg);
            markMessageFailed(conversation.id, msg.tempId);
        } finally {
            setSending(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleEmojiSelect = (emoji: string) => {
        setInputValue(prev => prev + emoji);
        inputRef.current?.focus();
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !conversation?.id || !messagingStatus.canSend) return;

        e.target.value = '';

        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            toast.error('Only images (JPG, PNG, GIF, WebP) are supported');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error('File must be under 5 MB');
            return;
        }

        setUploading(true);
        try {
            const supabase = createClient();
            const ext = file.name.split('.').pop() ?? 'jpg';
            const path = `${conversation.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

            const { error: uploadError } = await supabase.storage
                .from('chat-media')
                .upload(path, file, { cacheControl: '3600', upsert: false });

            if (uploadError) {
                throw new Error(`Upload failed: ${uploadError.message}`)
            }

            const { data: { publicUrl } } = supabase.storage
                .from('chat-media')
                .getPublicUrl(path);

            // Send image URL as message
            const content = publicUrl;
            setSending(true);
            setError(null);

            const tempId = `temp-${Date.now()}`;
            const optimisticMsg: MessageDTO = {
                id: tempId,
                conversationId: conversation.id,
                senderActorId: currentUserActorId ?? null,
                content,
                createdAt: new Date().toISOString(),
                sender: { id: currentUserId ?? '', type: 'user', displayName: 'You', avatarUrl: null },
                status: 'sending',
                tempId,
            };
            appendMessage(conversation.id, optimisticMsg);

            const { data, error: insertError } = await supabase
                .from('messages')
                .insert({ conversation_id: conversation.id, sender_actor_id: currentUserActorId, content })
                .select('id, conversation_id, sender_actor_id, content, created_at')
                .single();

            if (insertError) {
                markMessageFailed(conversation.id, tempId);
                toast.error(insertError.message);
            } else if (data) {
                replaceMessage(conversation.id, tempId, {
                    id: data.id, conversationId: data.conversation_id, senderActorId: data.sender_actor_id,
                    content: data.content, createdAt: data.created_at,
                    sender: { id: currentUserId ?? '', type: 'user', displayName: 'You', avatarUrl: null },
                    status: 'sent',
                });
                updateConversationPreview(conversation.id, { content: data.content, senderActorId: data.sender_actor_id, createdAt: data.created_at }, 0, true);
            }
            setSending(false);
        } catch (err) {
            console.error('[ChatWindow.handleFileSelect]', err);
            toast.error(err instanceof Error ? err.message : 'Failed to upload file');
        } finally {
            setUploading(false);
        }
    };

    // Close emoji picker on outside click
    useEffect(() => {
        if (!showEmojiPicker) return;
        const handler = (e: MouseEvent) => {
            if (emojiRef.current && !emojiRef.current.contains(e.target as Node)) {
                setShowEmojiPicker(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [showEmojiPicker]);

    const isMyMessage = useCallback((msg: MessageDTO): boolean => {
        return msg.senderActorId === (currentUserActorId ?? currentUserId ?? '');
    }, [currentUserActorId, currentUserId]);

    // Get restriction message
    const getRestrictionMessage = () => {
        switch (messagingStatus.reason) {
            case 'awaiting_reply_or_connection':
                return 'You can send one message until this user connects with you or replies';
            case 'connection_declined':
                return 'This user has declined your connection request';
            case 'user_blocked':
                return 'You cannot send messages to this user';
            case 'first_message':
                return 'Send your first message to start the conversation';
            default:
                return null;
        }
    };

    const restrictionMessage = getRestrictionMessage();

    return (
        <div className="flex-1 flex flex-col h-[calc(100vh-80px)] bg-white">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
                <Link
                    href={`/u/${conversation.otherParticipant.userId}`}
                    className="flex items-center gap-3 hover:opacity-80"
                >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 overflow-hidden border border-gray-100 flex items-center justify-center">
                        {conversation.otherParticipant.avatarUrl ? (
                            <Image
                                src={conversation.otherParticipant.avatarUrl}
                                alt={conversation.otherParticipant.displayName}
                                width={40}
                                height={40}
                                unoptimized
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-amber-800 font-bold text-sm">
                                {getInitials(conversation.otherParticipant.displayName)}
                            </span>
                        )}
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-gray-900">
                                {conversation.otherParticipant.displayName}
                            </h3>
                            {messagingStatus.isConnected ? (
                                <UserCheck className="w-3.5 h-3.5 text-green-500" />
                            ) : (
                                <Lock className="w-3.5 h-3.5 text-amber-500" />
                            )}
                        </div>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${messagingStatus.isConnected
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                            }`}>
                            {messagingStatus.isConnected ? 'Connected' : 'Not connected'}
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-2">
                    {!messagingStatus.isConnected && (
                        <Link
                            href={`/u/${conversation.otherParticipant.userId}`}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#8B1E1E] border border-[#8B1E1E] rounded-lg hover:bg-red-50 transition-colors"
                        >
                            <UserPlus className="w-3.5 h-3.5" />
                            Connect
                        </Link>
                    )}
                    <Link
                        href={`/u/${conversation.otherParticipant.userId}`}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <Eye className="w-3.5 h-3.5" />
                        Profile
                    </Link>
                </div>
            </div>

            {/* Messages Area */}
            <div ref={containerRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAFAF8]">
                {loadingMessages ? (
                    <div className="py-6">
                        {renderMessageSkeleton()}
                    </div>
                ) : error && messages.length === 0 ? (
                    <div className="text-center py-8">
                        <AlertCircle className="w-12 h-12 text-red-300 mx-auto mb-3" />
                        <p className="text-sm text-red-600">{error}</p>
                        <button
                            onClick={() => fetchMessages()}
                            className="mt-3 flex items-center gap-1.5 text-xs text-[#8B1E1E] hover:underline mx-auto"
                        >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Try again
                        </button>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Send className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500">No messages yet</p>
                        <p className="text-xs text-gray-400 mt-1">
                            {messagingStatus.canSend
                                ? 'Start the conversation!'
                                : restrictionMessage
                            }
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Load more button for pagination */}
                        {nextCursor && (
                            <div className="text-center pb-4">
                                <button
                                    onClick={() => fetchMessages(nextCursor)}
                                    disabled={loadingMore}
                                    className="text-xs text-[#8B1E1E] hover:underline flex items-center gap-1.5 mx-auto disabled:opacity-50"
                                >
                                    {loadingMore ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-3.5 h-3.5 rounded-full bg-gray-200 animate-pulse" />
                                            <span className="text-xs text-gray-500">Loading...</span>
                                        </div>
                                    ) : (
                                        <>
                                            <RefreshCw className="w-3.5 h-3.5" />
                                            Load older messages
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`flex ${isMyMessage(msg) ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`p-3 rounded-2xl max-w-[80%] shadow-sm text-sm ${isMyMessage(msg)
                                    ? 'bg-[#C62828] text-white rounded-tr-sm'
                                    : 'bg-white text-gray-800 border border-gray-200 rounded-tl-sm'
                                    }`}>
                                    {IMAGE_URL_REGEX.test(msg.content.trim()) ? (
                                        <a href={msg.content.trim()} target="_blank" rel="noopener noreferrer">
                                            <img
                                                src={msg.content.trim()}
                                                alt="Shared image"
                                                className="max-w-[280px] max-h-[200px] rounded-lg object-cover cursor-pointer"
                                                loading="lazy"
                                            />
                                        </a>
                                    ) : (
                                        <p className="whitespace-pre-wrap">{msg.content}</p>
                                    )}
                                    {msg.status === 'failed' && (
                                        <button
                                            onClick={() => handleRetry(msg)}
                                            className={`mt-2 text-[10px] px-2 py-1 rounded-full ${isMyMessage(msg)
                                                ? 'bg-white/20 text-white'
                                                : 'bg-gray-100 text-gray-600'
                                                }`}
                                        >
                                            Retry
                                        </button>
                                    )}
                                    <span className={`text-[10px] block mt-1 ${isMyMessage(msg) ? 'text-white/70 text-right' : 'text-gray-400'
                                        }`}>
                                        {new Date(msg.createdAt).toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </>
                )}
                {/* Typing indicator */}
                {isOtherTyping && (
                    <div className="flex justify-start">
                        <div className="p-3 rounded-2xl rounded-tl-sm bg-white border border-gray-200 shadow-sm">
                            <div className="flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Messaging Status Banner */}
            {restrictionMessage && (
                <div className={`px-4 py-2 flex items-center gap-2 text-xs ${!messagingStatus.canSend
                    ? 'bg-amber-50 border-t border-amber-100 text-amber-700'
                    : 'bg-blue-50 border-t border-blue-100 text-blue-700'
                    }`}>
                    {!messagingStatus.canSend ? (
                        <Lock className="w-4 h-4" />
                    ) : messagingStatus.reason === 'first_message' ? (
                        <Clock className="w-4 h-4" />
                    ) : (
                        <CheckCircle2 className="w-4 h-4" />
                    )}
                    {restrictionMessage}
                </div>
            )}

            {/* Error Banner */}
            {error && (
                <div className="px-4 py-2 bg-red-50 border-t border-red-100 flex items-center gap-2 text-red-600 text-xs">
                    <AlertCircle className="w-4 h-4" /> {error}
                </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-gray-100 bg-white">
                <div className={`flex items-center gap-2 bg-white border rounded-full px-4 py-2 shadow-sm transition-all ${!messagingStatus.canSend
                    ? 'border-gray-200 bg-gray-50 opacity-75'
                    : 'border-gray-200 focus-within:ring-2 focus-within:ring-red-100 focus-within:border-[#C62828]'
                    }`}>
                    {/* Attachment Button */}
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                        disabled={!messagingStatus.canSend || uploading}
                        title="Attach image"
                    >
                        {uploading ? (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300 border-t-gray-600 animate-spin" />
                        ) : (
                            <Paperclip className="w-5 h-5" />
                        )}
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/gif,image/webp"
                        className="hidden"
                        onChange={handleFileSelect}
                    />

                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={
                            uploading
                                ? 'Uploading image...'
                                : !messagingStatus.canSend
                                    ? 'Messaging unavailable'
                                    : 'Type your message...'
                        }
                        className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 disabled:cursor-not-allowed"
                        disabled={sending || !messagingStatus.canSend || uploading}
                    />

                    {/* Emoji Picker */}
                    <div className="relative" ref={emojiRef}>
                        <button
                            onClick={() => setShowEmojiPicker(prev => !prev)}
                            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
                            disabled={!messagingStatus.canSend}
                            title="Emoji"
                        >
                            <Smile className="w-5 h-5" />
                        </button>
                        {showEmojiPicker && (
                            <div className="absolute bottom-10 right-0 w-72 max-h-64 bg-white rounded-xl shadow-xl border border-gray-200 overflow-y-auto z-50 p-2">
                                <div className="flex justify-between items-center px-2 pb-1 border-b border-gray-100 mb-1">
                                    <span className="text-xs font-semibold text-gray-500">Emoji</span>
                                    <button onClick={() => setShowEmojiPicker(false)} className="text-gray-400 hover:text-gray-600">
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                {EMOJI_CATEGORIES.map(cat => (
                                    <div key={cat.label} className="mb-1">
                                        <p className="text-[10px] text-gray-400 px-1 mb-0.5">{cat.label}</p>
                                        <div className="flex flex-wrap">
                                            {cat.emojis.map(emoji => (
                                                <button
                                                    key={emoji}
                                                    onClick={() => handleEmojiSelect(emoji)}
                                                    className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 rounded transition-colors"
                                                >
                                                    {emoji}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="w-px h-6 bg-gray-200 mx-1" />

                    <button
                        onClick={handleSend}
                        disabled={!inputValue.trim() || sending || !messagingStatus.canSend}
                        className="w-8 h-8 bg-[#C62828] rounded-full flex items-center justify-center text-white hover:bg-[#B71C1C] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {sending ? (
                            <div className="w-4 h-4 rounded-full bg-white/70 animate-pulse" />
                        ) : (
                            <Send className="w-4 h-4 ml-0.5" />
                        )}
                    </button>
                </div>
                <div className="text-center mt-2">
                    <p className="text-[10px] text-gray-400">
                        {messagingStatus.canSend ? 'Press Enter to send' : ''}
                    </p>
                </div>
            </div>
        </div>
    );
}

