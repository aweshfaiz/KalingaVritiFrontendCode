'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

/**
 * Signs out the current user and redirects to login.
 * Uses server-side signOut to properly clear session cookies.
 */
export async function signOutAction(): Promise<void> {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/auth/login');
}

/**
 * Signs out from all devices by revoking all sessions.
 * Note: Supabase doesn't have a built-in "sign out all" - this signs out current session.
 * For true multi-device signout, would need to implement session management table.
 */
export async function signOutAllAction(): Promise<void> {
    const supabase = await createClient();
    // Sign out with scope: 'global' to invalidate all refresh tokens
    await supabase.auth.signOut({ scope: 'global' });
    redirect('/auth/login');
}
