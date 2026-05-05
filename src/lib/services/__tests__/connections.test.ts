import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createClient } from '@/lib/supabase/server';
import {
    sendConnectionRequest,
    acceptConnection,
    declineConnection,
    getConnectionStatus,
} from '../connections';

// Get the mocked createClient
const mockCreateClient = vi.mocked(createClient);

describe('connections service', () => {
    const mockUser = { id: 'user-123' };
    const mockSupabase = {
        auth: {
            getUser: vi.fn(),
        },
        from: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
        mockCreateClient.mockResolvedValue(mockSupabase as any);
    });

    describe('sendConnectionRequest', () => {
        it('returns null when user is not authenticated', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } });

            const result = await sendConnectionRequest('recipient-456');

            expect(result).toBeNull();
        });

        it('returns null when trying to connect to self', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: mockUser } });

            const result = await sendConnectionRequest('user-123');

            expect(result).toBeNull();
        });

        it('creates connection when valid', async () => {
            const mockConnection = { id: 'conn-1', status: 'pending' };
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: mockUser } });
            mockSupabase.from.mockReturnValue({
                insert: vi.fn().mockReturnValue({
                    select: vi.fn().mockReturnValue({
                        single: vi.fn().mockResolvedValue({
                            data: mockConnection,
                            error: null,
                        }),
                    }),
                }),
            });

            const result = await sendConnectionRequest('recipient-456');

            expect(result).toEqual(mockConnection);
            expect(mockSupabase.from).toHaveBeenCalledWith('connections');
        });

        it('returns null on database error', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: mockUser } });
            mockSupabase.from.mockReturnValue({
                insert: vi.fn().mockReturnValue({
                    select: vi.fn().mockReturnValue({
                        single: vi.fn().mockResolvedValue({
                            data: null,
                            error: { message: 'DB error' },
                        }),
                    }),
                }),
            });

            const result = await sendConnectionRequest('recipient-456');

            expect(result).toBeNull();
        });
    });

    describe('acceptConnection', () => {
        it('returns null when user is not authenticated', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } });

            const result = await acceptConnection('conn-123');

            expect(result).toBeNull();
        });

        it('updates connection status to accepted', async () => {
            const mockConnection = { id: 'conn-123', status: 'accepted' };
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: mockUser } });
            mockSupabase.from.mockReturnValue({
                update: vi.fn().mockReturnValue({
                    eq: vi.fn().mockReturnValue({
                        eq: vi.fn().mockReturnValue({
                            select: vi.fn().mockReturnValue({
                                single: vi.fn().mockResolvedValue({
                                    data: mockConnection,
                                    error: null,
                                }),
                            }),
                        }),
                    }),
                }),
            });

            const result = await acceptConnection('conn-123');

            expect(result).toEqual(mockConnection);
        });
    });

    describe('declineConnection', () => {
        it('returns false when user is not authenticated', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } });

            const result = await declineConnection('conn-123');

            expect(result).toBe(false);
        });

        it('returns true on successful decline', async () => {
            mockSupabase.auth.getUser.mockResolvedValue({ data: { user: mockUser } });
            mockSupabase.from.mockReturnValue({
                update: vi.fn().mockReturnValue({
                    eq: vi.fn().mockReturnValue({
                        eq: vi.fn().mockResolvedValue({ error: null }),
                    }),
                }),
            });

            const result = await declineConnection('conn-123');

            expect(result).toBe(true);
        });
    });
});
