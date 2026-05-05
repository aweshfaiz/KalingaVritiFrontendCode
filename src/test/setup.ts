import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Supabase client for unit tests
vi.mock('@/lib/supabase/server', () => ({
    createClient: vi.fn(),
}));

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
    redirect: vi.fn(),
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        back: vi.fn(),
    }),
    usePathname: () => '/',
    useSearchParams: () => new URLSearchParams(),
}));
