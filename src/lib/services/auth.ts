/**
 * Auth Service
 * 
 * Server-side authentication functions.
 * All auth operations go through Supabase Auth.
 * Profile creation is handled by database triggers.
 * 
 * @module lib/services/auth
 */

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export type AuthResult = {
    success: boolean;
    error?: string;
    redirectTo?: string;
};

/**
 * Sign up with email and password
 */
export async function signUp(
    email: string,
    password: string,
    displayName: string
): Promise<AuthResult> {
    const supabase = await createClient();

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                display_name: displayName,
            },
            emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/callback`,
        },
    });

    if (error) {
        return { success: false, error: error.message };
    }

    return {
        success: true,
        redirectTo: '/auth/verify-email',
    };
}

/**
 * Sign in with email and password
 */
export async function signIn(
    email: string,
    password: string
): Promise<AuthResult> {
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return { success: false, error: error.message };
    }

    return {
        success: true,
        redirectTo: '/dancer/dashboard',
    };
}

/**
 * Sign in with OAuth provider
 */
export async function signInWithProvider(provider: 'google' | 'github') {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/callback`,
        },
    });

    if (error) {
        return { success: false, error: error.message };
    }

    if (data.url) {
        redirect(data.url);
    }

    return { success: true };
}

/**
 * Sign out
 */
export async function signOut(): Promise<void> {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/auth/login');
}

/**
 * Get current user
 */
export async function getCurrentUser() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();
    return user;
}

/**
 * Get current user's profile
 */
export async function getCurrentProfile() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    return profile;
}

/**
 * Get current user's actor
 */
export async function getCurrentActor() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: actor } = await supabase
        .from('actors')
        .select('*')
        .eq('user_id', user.id)
        .single();

    return actor;
}

/**
 * Reset password
 */
export async function resetPassword(email: string): Promise<AuthResult> {
    const supabase = await createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/reset-password`,
    });

    if (error) {
        return { success: false, error: error.message };
    }

    return { success: true };
}
