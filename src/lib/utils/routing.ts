/**
 * Routing Utilities
 * 
 * Canonical route builders for entity-based navigation.
 * Returns pre-computed ActorRoute objects for efficient UI rendering.
 * 
 * @module lib/utils/routing
 */

// ============================================================================
// TYPES
// ============================================================================

export type ActorRoute = {
    href: string;
    label: string;
    image?: string | null;
};

export type Actor = {
    type: 'user' | 'org';
    user?: {
        id: string;
        display_name: string;
        avatar_url?: string | null;
    };
    org?: {
        id: string;
        slug: string;
        name: string;
        logo_url?: string | null;
    };
};

// ============================================================================
// ROUTE BUILDERS
// ============================================================================

/**
 * Build user profile route
 * Pattern: /u/{id}
 */
export function userRoute(userId: string): string {
    return `/u/${userId}`;
}

/**
 * Build organization profile route
 * Pattern: /o/{slug}-{id}
 */
export function orgRoute(org: { id: string; slug: string }): string {
    return `/o/${org.slug}-${org.id}`;
}

/**
 * Build opportunity route
 */
export function opportunityRoute(opportunityId: string): string {
    return `/opportunities/${opportunityId}`;
}

/**
 * Build application route
 */
export function applicationRoute(applicationId: string): string {
    return `/applications/${applicationId}`;
}

/**
 * Build conversation route
 */
export function conversationRoute(conversationId: string): string {
    return `/dancer/messages/${conversationId}`;
}

/**
 * Build messages inbox with optional conversation query param
 */
export function messagesRoute(conversationId?: string): string {
    if (conversationId) {
        return `/dancer/messages/${conversationId}`;
    }
    return '/dancer/messages';
}

// ============================================================================
// ACTOR ROUTE BUILDER
// ============================================================================

/**
 * Build ActorRoute from actor data
 * Returns null for invalid/deleted actors
 */
export function buildActorRoute(actor?: Actor | null): ActorRoute | null {
    if (!actor) return null;

    if (actor.type === 'user' && actor.user) {
        return {
            href: userRoute(actor.user.id),
            label: actor.user.display_name,
            image: actor.user.avatar_url,
        };
    }

    if (actor.type === 'org' && actor.org) {
        return {
            href: orgRoute(actor.org),
            label: actor.org.name,
            image: actor.org.logo_url,
        };
    }

    return null;
}

/**
 * Parse org slug from route param (handles slug-id pattern)
 * Returns { slug, id }
 */
// export function parseOrgSlug(param: string): { slug: string; id: string } | null {
//     const lastDash = param.lastIndexOf('-');
//     if (lastDash === -1) {
//         // No dash, assume it's just an ID
//         return { slug: '', id: param };
//     }
//     return {
//         slug: param.slice(0, lastDash),
//         id: param.slice(lastDash + 1),
//     };
// }

export function parseOrgSlug(param: string): { slug: string; id: string } | null {
  const uuidRegex =
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  const match = param.match(uuidRegex);
  if (!match) return null;

  const id = match[0];
  const slug = param.slice(0, param.length - id.length - 1);

  return { slug, id };
}


/**
 * Parse user slug from route param
 * For now, users use ID only
 */
export function parseUserSlug(param: string): { id: string } {
    return { id: param };
}
