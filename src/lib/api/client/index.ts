/**
 * Client API Barrel Export
 * 
 * STRICT IMPORT RULES:
 * - This barrel exports ONLY client-safe functions
 * - All functions return ClientResult<T>
 * - NO server code may be imported here
 * - NO actions, services, or server utilities
 * 
 * @module lib/api/client
 */

// Types
export * from './types';

// Connection reads (RLS protected)
export {
    getPendingRequests,
    getMyConnections,
    getBlockedUsers,
} from './connections';
