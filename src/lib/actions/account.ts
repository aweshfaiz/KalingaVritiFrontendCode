/**
 * Account Deletion Server Action
 * 
 * Handles account soft-deletion with password verification.
 * @module lib/actions/account
 */
'use server';

import { createClient } from '@/lib/supabase/server';

export interface DeleteAccountResult {
    success: boolean;
    error?: string;
    requiresReauth?: boolean;
    provider?: string;
}

/**
 * Soft-delete the current user's account.
 * Requires password verification for security.
 * Sets deleted_at timestamp and signs out the user.
 */
export async function deleteAccount(password?: string): Promise<DeleteAccountResult> {
    const supabase = await createClient();

    // Get authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        console.error('[deleteAccount] Auth error:', authError);
        return { success: false, error: 'Not authenticated' };
    }

    const provider = user.app_metadata?.provider || 'email';
    const hasPasswordProvider = Array.isArray(user.app_metadata?.providers)
        ? user.app_metadata.providers.includes('email')
        : provider === 'email';

    const lastSignInAt = user.last_sign_in_at ? new Date(user.last_sign_in_at).getTime() : 0;
    const isRecentSignIn = lastSignInAt > 0 && (Date.now() - lastSignInAt) < 5 * 60 * 1000;

    if (provider !== 'email' && !hasPasswordProvider && !isRecentSignIn) {
        return { success: false, requiresReauth: true, provider };
    }

    if (hasPasswordProvider && (!password || password.length < 6)) {
        return { success: false, error: 'Password is required' };
    }

    // Verify password by attempting reauthentication
    if (hasPasswordProvider) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
            email: user.email!,
            password: password || '',
        });

        if (signInError) {
            console.error('[deleteAccount] Password verification failed');
            return { success: false, error: 'Incorrect password' };
        }
    }

    // Soft-delete profile (set deleted_at timestamp)
    const { error: updateError } = await supabase.rpc('soft_delete_profile');

    if (updateError) {
        console.error('[deleteAccount] Profile update error:', updateError);
        return { success: false, error: 'Failed to delete account' };
    }

    // Sign out user
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
        console.error('[deleteAccount] Sign out error:', signOutError);
        // Continue anyway - account is already marked deleted
    }


    return { success: true };
}
