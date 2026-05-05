/**
 * Server Action Client
 * 
 * Type-safe action builder with standardized error handling.
 * 
 * RULES:
 * - All actions return { data?, error? } - never throw to client
 * - All user input passes Zod validation before DB access
 * - All auth checks use requireUser()
 * - Raw DB rows are never exposed - use DTOs
 * 
 * @module lib/actions/client
 */

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';

// ============================================================================
// ERROR CONTRACT
// ============================================================================

/**
 * Exhaustive list of error codes.
 * UI can switch on these for localized messages.
 */
export type ActionErrorCode =
    // Auth errors
    | 'NOT_AUTHENTICATED'
    | 'FORBIDDEN'
    | 'BLOCKED'

    // Validation errors
    | 'VALIDATION_FAILED'

    // Resource errors
    | 'NOT_FOUND'
    | 'ALREADY_EXISTS'

    // Business logic errors
    | 'CANNOT_CONNECT_SELF'
    | 'CONNECTION_EXISTS'
    | 'ALREADY_CONNECTED'
    | 'REQUEST_PENDING'
    | 'DUPLICATE_REQUEST'
    | 'INVALID_STATE'
    | 'RATE_LIMITED'

    // System errors
    | 'INTERNAL_ERROR';

/**
 * Standard error payload shape.
 * All actions return this on failure.
 */
export interface ActionErrorPayload {
    code: ActionErrorCode;
    message: string;
    details?: unknown;
}

/**
 * Unified action response type.
 * Actions NEVER throw - they always return this shape.
 */
export type ActionResult<T> =
    | { data: T; error?: never }
    | { data?: never; error: ActionErrorPayload };

/**
 * Internal error class for action flow control.
 * Caught and converted to ActionErrorPayload at boundary.
 */
export class ActionError extends Error {
    constructor(
        public readonly code: ActionErrorCode,
        message?: string,
        public readonly details?: unknown,
    ) {
        super(message ?? code);
        this.name = 'ActionError';
    }

    toPayload(): ActionErrorPayload {
        return {
            code: this.code,
            message: this.message,
            details: this.details,
        };
    }
}

// ============================================================================
// AUTHENTICATION GUARD
// ============================================================================

/**
 * Enforce authentication at action start.
 * ALL actions requiring auth must call this first.
 * 
 * @throws ActionError('NOT_AUTHENTICATED') if no user
 * @returns { user, supabase } for downstream use
 */
export async function requireUser() {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        throw new ActionError('NOT_AUTHENTICATED', 'You must be logged in');
    }

    return { user, supabase };
}

/**
 * Require user and optionally verify they have a specific role in an org.
 */
export async function requireOrgRole(
    orgId: string,
    minRole: 'member' | 'admin' | 'owner' = 'member'
) {
    const { user, supabase } = await requireUser();

    const { data: membership } = await supabase
        .from('memberships')
        .select('role')
        .eq('org_id', orgId)
        .eq('user_id', user.id)
        .single();

    if (!membership) {
        throw new ActionError('FORBIDDEN', 'You are not a member of this organization');
    }

    const roleHierarchy = { member: 1, admin: 2, owner: 3 };
    if (roleHierarchy[membership.role] < roleHierarchy[minRole]) {
        throw new ActionError('FORBIDDEN', `Requires ${minRole} role or higher`);
    }

    return { user, supabase, membership };
}

// ============================================================================
// ACTION BUILDER
// ============================================================================

/**
 * Detect if a Supabase error is an RLS policy denial.
 */
export function isRLSDenial(error: { code?: string; message?: string } | null): boolean {
    if (!error) return false;
    return (
        error.code === '42501' ||
        error.message?.includes('policy') ||
        error.message?.includes('permission denied')
    );
}

/**
 * Detect if a Supabase error is a not-found (single row expected).
 */
export function isNotFound(error: { code?: string } | null, data: unknown): boolean {
    return error?.code === 'PGRST116' || (error === null && data === null);
}

/**
 * Create a type-safe Server Action with:
 * - Zod input validation
 * - Consistent error handling
 * - No raw throws escaping
 */
export function createAction<TInput, TOutput>(
    schema: z.ZodType<TInput>,
    handler: (input: TInput) => Promise<TOutput>,
): (rawInput: unknown) => Promise<ActionResult<TOutput>> {
    return async (rawInput: unknown): Promise<ActionResult<TOutput>> => {
        try {
            // 1. Validate input (INPUT TRUST BOUNDARY)
            const parseResult = schema.safeParse(rawInput);
            if (!parseResult.success) {
                return {
                    error: {
                        code: 'VALIDATION_FAILED',
                        message: 'Invalid input',
                        details: parseResult.error.flatten(),
                    },
                };
            }

            // 2. Execute handler
            const data = await handler(parseResult.data);
            return { data };

        } catch (err) {
            // 3. Convert errors to payload (boundary enforcement)
            if (err instanceof ActionError) {
                return { error: err.toPayload() };
            }

            // 4. Unknown error - log and sanitize
            console.error('[Action Internal Error]', err);
            return {
                error: {
                    code: 'INTERNAL_ERROR',
                    message: 'An unexpected error occurred',
                },
            };
        }
    };
}

/**
 * Builder pattern for cleaner action definitions.
 */
export const actionClient = {
    schema<T>(schema: z.ZodType<T>) {
        return {
            action<TOutput>(handler: (ctx: { parsedInput: T }) => Promise<TOutput>) {
                return createAction(schema, (input: T) => handler({ parsedInput: input }));
            },
        };
    },
};
