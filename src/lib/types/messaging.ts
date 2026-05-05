/**
 * Messaging Types and Constants
 * 
 * Shared types and constants for messaging functionality.
 * Separated from server actions to allow client-side imports.
 * 
 * @module lib/types/messaging
 */

// ============================================================================
// TYPES
// ============================================================================

/**
 * Standardized action result type for all messaging actions
 */
export interface ActionResult<T> {
    success: boolean;
    data?: T;
    error?: {
        code: string;
        message: string;
    };
}

export interface MessageDTO {
    id: string;
    conversationId: string;
    senderActorId: string | null;
    content: string;
    createdAt: string;
    sender: {
        id: string;
        type: 'user' | 'org';
        displayName: string;
        avatarUrl: string | null;
    } | null;
    status?: 'sending' | 'sent' | 'failed';
    tempId?: string;
}

export interface ConversationDTO {
    id: string;
    lastMessageAt: string;
    otherParticipant: {
        userId: string;
        actorId: string;
        displayName: string;
        avatarUrl: string | null;
        isVerified: boolean;
    };
    lastMessage: {
        content: string;
        senderActorId: string | null;
        createdAt: string;
    } | null;
    unreadCount: number;
    messagingStatus: MessagingStatus;
}

export interface MessagingStatus {
    canSend: boolean;
    reason: 'first_message' | 'recipient_replied' | 'awaiting_reply_or_connection' |
    'connection_declined' | 'user_blocked' | 'no_recipient' | 'invalid_actor' | null;
    isConnected?: boolean;
}

// Error codes for messaging operations
export const MessagingErrorCodes = {
    UNAUTHORIZED: 'UNAUTHORIZED',
    SELF_CONVERSATION: 'SELF_CONVERSATION',
    USER_NOT_FOUND: 'USER_NOT_FOUND',
    CONVERSATION_NOT_FOUND: 'CONVERSATION_NOT_FOUND',
    INVALID_INPUT: 'INVALID_INPUT',
    PERMISSION_DENIED: 'PERMISSION_DENIED',
    AWAITING_REPLY: 'AWAITING_REPLY',
    CONNECTION_DECLINED: 'CONNECTION_DECLINED',
    USER_BLOCKED: 'USER_BLOCKED',
    DB_ERROR: 'DB_ERROR',
    UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export type MessagingErrorCode = typeof MessagingErrorCodes[keyof typeof MessagingErrorCodes];

// ============================================================================
// USER SEARCH RESULT TYPE
// ============================================================================

export interface UserSearchResult {
    userId: string;
    actorId: string;
    displayName: string;
    avatarUrl: string | null;
    isVerified: boolean;
    isConnected: boolean;
    hasExistingConversation: boolean;
}
