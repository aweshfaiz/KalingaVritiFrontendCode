/**
 * Data Transfer Objects (DTOs)
 * 
 * These interfaces define the shape of data passed between
 * server-side data fetchers and UI components.
 * 
 * Rules:
 * - All nullable fields must be explicitly typed
 * - Use camelCase (converted from snake_case in fetchers)
 * - Keep minimal - only what UI needs
 */

// ============================================================================
// POST
// ============================================================================

export type PostType = 'photo' | 'video' | 'thought';
export type PostVisibility = 'public' | 'invite_only' | 'private';

/**
 * Post DTO for feed display
 */
export interface PostDTO {
    id: string;
    content: string | null;
    type: PostType;
    mediaUrls: string[];
    thumbnailUrl: string | null;
    linkPreview: {
        url: string;
        title: string | null;
        description: string | null;
        imageUrl: string | null;
    } | null;
    likeCount: number;
    commentCount: number;
    shareCount: number;
    viewCount: number;
    isPinned: boolean;
    visibility: PostVisibility;
    createdAt: string;

    // Author info (joined from actors + profiles)
    author: {
        id: string;
         type: 'user' | 'org'; 
        displayName: string;
        avatarUrl: string | null;
        role: string; // e.g., "Odissi Dancer", "Event Organizer"
    };

    // Current user's interaction state
    isLikedByMe: boolean;
    isBookmarkedByMe: boolean;
}

/**
 * Input for creating a new post
 */
export interface CreatePostInput {
    content: string;
    type: PostType;
    mediaUrls?: string[];
    visibility?: PostVisibility;
    linkPreview?: {
        url: string;
        title: string | null;
        description: string | null;
        imageUrl: string | null;
    } | null;
}

// ============================================================================
// PROFILE
// ============================================================================

// ============================================================================
// PROFILE
// ============================================================================

export type ExpertiseLevel = 'beginner' | 'intermediate' | 'advanced' | 'professional';

// User settings interface
export interface UserSettings {
    notifications?: {
        email: boolean;
        push: boolean;
        marketing: boolean;
    };
    privacy?: {
        showOnlineStatus: boolean;
        publicProfile: boolean;
    };
    theme?: 'light' | 'dark' | 'system';
}

/**
 * Base Profile DTO - Canonical source to prevent drift
 * Contains fields common to both Public and Private profiles.
 */
export interface BaseProfileDTO {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    coverUrl: string | null;
    bio: string | null;
    designation: string | null;
    isVerified: boolean;
    expertiseLevel: ExpertiseLevel | null;
    yearsOfExperience: number | null;
    specializations: string[];
    socialLinks: Record<string, string>;
}

/**
 * Public profile DTO (visible to other users)
 * SAFE to expose to client - NO private fields
 */
export interface PublicProfileDTO extends BaseProfileDTO {
    // Only includes base fields, no private contact info
}

/**
 * Private profile DTO (only visible to owner)
 * Extends Base with sensitive fields and settings
 */
export interface PrivateProfileDTO extends BaseProfileDTO {
    email: string;      // Read-only from Auth
    phone: string | null;
    location: string | null;
    organizationName: string | null;
    workExperience: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    // Artistic background fields
    danceForm: string | null;
    guruName: string | null;
    lineage: string | null;
    // Art form selection (from user_art_forms table)
    artCategory: string | null;
    artForm: string | null;
    specialization: string | null;
    practiceStartDate: string | null;
    practiceEndDate: string | null;
    userType: 'dancer' | 'normal';
    settings: UserSettings;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

// ============================================================================
// NOTIFICATION
// ============================================================================

export type NotificationType =
    | 'connection_request'
    | 'connection_accepted'
    | 'application_received'
    | 'application_status_changed'
    | 'new_message'
    | 'opportunity_match'
    | 'event_reminder'
    | 'org_invite';

/**
 * Notification DTO for display
 */
export interface NotificationDTO {
    id: string;
    type: NotificationType;
    title: string;
    body: string | null;
    isRead: boolean;
    createdAt: string;
    data: Record<string, unknown> | null;
}

// ============================================================================
// ORGANIZATION
// ============================================================================

export type OrgType =
  | 'institution'
  | 'Event organiser'
  | 'NGO'
  | 'production house';

/**
 * Organization DTO for cards/lists
 */
export interface OrganizationDTO {
    id: string;
    name: string;
    slug: string;
    type: OrgType;
    logoUrl: string | null;
    coverUrl: string | null;
    description: string | null;
    location: string | null;
    isVerified: boolean;
    memberCount?: number;
}

// ============================================================================
// OPPORTUNITY / EVENT
// ============================================================================

export type OpportunityType = 'performance' | 'workshop' | 'audition' | 'collaboration' | 'teaching';
export type OpportunityStatus = 'draft' | 'published' | 'closed' | 'cancelled';

/**
 * Opportunity/Event DTO for cards
 */
export interface OpportunityDTO {
    id: string;
    title: string;
    description: string | null;
    type: OpportunityType;
    status: OpportunityStatus;
    location: string | null;
    isRemote: boolean;
    startDate: string | null;
    endDate: string | null;
    applicationDeadline: string | null;
    coverImage: string | null;

    // Organization that posted
    organization: {
        id: string;
        name: string;
        logoUrl: string | null;
    };
}

// ============================================================================
// PAGINATION
// ============================================================================

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
    data: T[];
    hasMore: boolean;
    nextCursor?: string;
    total?: number;
}

/**
 * Standard pagination params
 */
export interface PaginationParams {
    limit?: number;  // Default: 20
    cursor?: string; // For cursor-based pagination
    offset?: number; // For offset-based pagination
}

// ============================================================================
// CONSTANTS
// ============================================================================

export const DEFAULT_PAGE_SIZE = 20;
