/**
 * Client API Types
 * 
 * Standardized response types for client-side API calls.
 * All Client API functions MUST return this shape.
 * 
 * IMPORT RULES:
 * - This file may be imported anywhere (client or server)
 * - Contains NO Supabase or server dependencies
 * 
 * @module lib/api/client/types
 */

/**
 * Standardized client API response.
 * Abstracts raw Supabase responses from UI components.
 */
export type ClientResult<T> = {
    data: T | null;
    error: ClientError | null;
};

export type ClientError = {
    message: string;
    code?: string;
};

/**
 * Helper to create success response
 */
export function success<T>(data: T): ClientResult<T> {
    return { data, error: null };
}

/**
 * Helper to create error response
 */
export function failure<T = never>(message: string, code?: string): ClientResult<T> {
    return { data: null, error: { message, code } };
}
