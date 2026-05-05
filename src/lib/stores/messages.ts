'use client';

import { create } from 'zustand';
import type { ConversationDTO, MessageDTO, MessagingStatus } from '@/lib/types/messaging';

export type MessageStatus = 'sending' | 'sent' | 'failed';

export type MessageItem = MessageDTO & {
  status?: MessageStatus;
  tempId?: string;
};

type ProfileCacheEntry = {
  displayName: string;
  avatarUrl: string | null;
  isVerified?: boolean;
};

type MessagesState = {
  conversations: ConversationDTO[];
  conversationsLoaded: boolean;
  activeConversationId: string | null;
  currentUserId: string | null;
  currentUserActorId: string | null;
  messagesByConversationId: Record<string, MessageItem[]>;
  messagingStatusByConversationId: Record<string, MessagingStatus>;
  profileCache: Record<string, ProfileCacheEntry>;
  actorToUserId: Record<string, string>;
  /** Maps conversationId -> timestamp (ms) when the other participant started typing */
  typingByConversationId: Record<string, number>;
  setActiveConversationId: (id: string | null) => void;
  setCurrentUser: (userId: string | null, actorId: string | null) => void;
  setConversations: (list: ConversationDTO[]) => void;
  upsertConversation: (conversation: ConversationDTO) => void;
  updateConversationPreview: (
    conversationId: string,
    lastMessage: { content: string; senderActorId: string | null; createdAt: string },
    unreadDelta: number,
    moveToTop?: boolean
  ) => void;
  setMessages: (conversationId: string, messages: MessageItem[]) => void;
  prependMessages: (conversationId: string, messages: MessageItem[]) => void;
  appendMessage: (conversationId: string, message: MessageItem) => void;
  replaceMessage: (conversationId: string, tempId: string, message: MessageItem) => void;
  markMessageFailed: (conversationId: string, tempId: string) => void;
  setMessagingStatus: (conversationId: string, status: MessagingStatus) => void;
  cacheProfile: (userId: string, profile: ProfileCacheEntry) => void;
  cacheActorMapping: (actorId: string, userId: string) => void;
  clearUnread: (conversationId: string) => void;
  setTyping: (conversationId: string) => void;
  clearTyping: (conversationId: string) => void;
};

export const useMessagesStore = create<MessagesState>((set, get) => ({
  conversations: [],
  conversationsLoaded: false,
  activeConversationId: null,
  currentUserId: null,
  currentUserActorId: null,
  messagesByConversationId: {},
  messagingStatusByConversationId: {},
  profileCache: {},
  actorToUserId: {},
  typingByConversationId: {},

  setActiveConversationId: (id) => set({ activeConversationId: id }),

  setCurrentUser: (userId, actorId) =>
    set({ currentUserId: userId, currentUserActorId: actorId }),

  setConversations: (list) => set({ conversations: list, conversationsLoaded: true }),

  upsertConversation: (conversation) => {
    const current = get().conversations;
    const existingIndex = current.findIndex((c) => c.id === conversation.id);
    if (existingIndex >= 0) {
      const updated = [...current];
      updated[existingIndex] = { ...updated[existingIndex], ...conversation };
      set({ conversations: updated });
    } else {
      set({ conversations: [conversation, ...current] });
    }
  },

  updateConversationPreview: (conversationId, lastMessage, unreadDelta, moveToTop = true) => {
    const current = get().conversations;
    const index = current.findIndex((c) => c.id === conversationId);
    if (index < 0) return;
    const target = current[index];
    const updated: ConversationDTO = {
      ...target,
      lastMessage: {
        content: lastMessage.content,
        senderActorId: lastMessage.senderActorId,
        createdAt: lastMessage.createdAt,
      },
      lastMessageAt: lastMessage.createdAt,
      unreadCount: Math.max(0, target.unreadCount + unreadDelta),
    };
    if (moveToTop) {
      const remaining = [...current.slice(0, index), ...current.slice(index + 1)];
      set({ conversations: [updated, ...remaining] });
      return;
    }
    set({
      conversations: [
        ...current.slice(0, index),
        updated,
        ...current.slice(index + 1),
      ],
    });
  },

  setMessages: (conversationId, messages) =>
    set((state) => ({
      messagesByConversationId: {
        ...state.messagesByConversationId,
        [conversationId]: messages,
      },
    })),

  prependMessages: (conversationId, messages) =>
    set((state) => ({
      messagesByConversationId: {
        ...state.messagesByConversationId,
        [conversationId]: [...messages, ...(state.messagesByConversationId[conversationId] || [])],
      },
    })),

  appendMessage: (conversationId, message) =>
    set((state) => ({
      messagesByConversationId: {
        ...state.messagesByConversationId,
        [conversationId]: [...(state.messagesByConversationId[conversationId] || []), message],
      },
    })),

  replaceMessage: (conversationId, tempId, message) =>
    set((state) => ({
      messagesByConversationId: {
        ...state.messagesByConversationId,
        [conversationId]: (state.messagesByConversationId[conversationId] || []).map((m) =>
          m.tempId === tempId ? message : m
        ),
      },
    })),

  markMessageFailed: (conversationId, tempId) =>
    set((state) => ({
      messagesByConversationId: {
        ...state.messagesByConversationId,
        [conversationId]: (state.messagesByConversationId[conversationId] || []).map((m) =>
          m.tempId === tempId ? { ...m, status: 'failed' } : m
        ),
      },
    })),

  setMessagingStatus: (conversationId, status) =>
    set((state) => ({
      messagingStatusByConversationId: {
        ...state.messagingStatusByConversationId,
        [conversationId]: status,
      },
    })),

  cacheProfile: (userId, profile) =>
    set((state) => ({
      profileCache: {
        ...state.profileCache,
        [userId]: profile,
      },
    })),

  cacheActorMapping: (actorId, userId) =>
    set((state) => ({
      actorToUserId: {
        ...state.actorToUserId,
        [actorId]: userId,
      },
    })),

  clearUnread: (conversationId) => {
    const current = get().conversations;
    const index = current.findIndex((c) => c.id === conversationId);
    if (index < 0) return;
    const target = current[index];
    if (target.unreadCount === 0) return;
    const updated: ConversationDTO = { ...target, unreadCount: 0 };
    set({
      conversations: [
        ...current.slice(0, index),
        updated,
        ...current.slice(index + 1),
      ],
    });
  },

  setTyping: (conversationId) =>
    set((state) => ({
      typingByConversationId: {
        ...state.typingByConversationId,
        [conversationId]: Date.now(),
      },
    })),

  clearTyping: (conversationId) =>
    set((state) => {
      const next = { ...state.typingByConversationId };
      delete next[conversationId];
      return { typingByConversationId: next };
    }),
}));
