// src/app/dancer/settings/components/AccountManagement.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { User, LogOut, AlertTriangle, Plus, Loader2, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import LogoutButton from '@/app/components/LogoutButton';
import { deleteAccount } from '@/lib/actions/account';
import { createClient } from '@/lib/supabase/client';

export default function AccountManagement() {
    const router = useRouter();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [password, setPassword] = useState('');
    const [confirmText, setConfirmText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [authProvider, setAuthProvider] = useState<'email' | 'google' | 'oauth'>('email');
    const [hasPasswordProvider, setHasPasswordProvider] = useState(true);
    const [isLoadingProvider, setIsLoadingProvider] = useState(true);

    useEffect(() => {
        const loadProvider = async () => {
            try {
                const supabase = createClient();
                const { data } = await supabase.auth.getUser();
                const provider = data.user?.app_metadata?.provider || 'email';
                const providers = Array.isArray(data.user?.app_metadata?.providers)
                    ? data.user?.app_metadata?.providers
                    : [];
                const hasEmail = providers.includes('email') || provider === 'email';
                setHasPasswordProvider(hasEmail);
                if (provider === 'google') {
                    setAuthProvider('google');
                } else if (provider !== 'email') {
                    setAuthProvider('oauth');
                } else {
                    setAuthProvider('email');
                }
            } catch {
                setAuthProvider('email');
            } finally {
                setIsLoadingProvider(false);
            }
        };

        loadProvider();
    }, []);

    const requiresPassword = hasPasswordProvider || isLoadingProvider;
    const canDelete = confirmText === 'DELETE' && (!requiresPassword || password.length >= 6);

    const handleDeleteAccount = async () => {
        if (!canDelete || isLoadingProvider) return;

        setIsDeleting(true);
        setError(null);

        const result = await deleteAccount(password);

        if (result.success) {
            router.push('/auth/login?deleted=true');
        } else {
            if (result.requiresReauth && (result.provider === 'google' || authProvider === 'google')) {
                const supabase = createClient();
                await supabase.auth.signInWithOAuth({
                    provider: 'google',
                    options: {
                        redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent('/dancer/settings?delete=1')}`,
                    },
                });
                return;
            }
            if (result.requiresReauth) {
                setError('Please reauthenticate with your login provider to continue.');
                setIsDeleting(false);
                return;
            }
            setError(result.error || 'Failed to delete account');
            setIsDeleting(false);
        }
    };

    const closeModal = () => {
        if (isDeleting) return;
        setShowDeleteModal(false);
        setPassword('');
        setConfirmText('');
        setError(null);
    };

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const params = new URLSearchParams(window.location.search);
        const shouldDelete = params.get('delete') === '1';
        if (!showDeleteModal && shouldDelete) {
            setShowDeleteModal(true);
        }
        if (shouldDelete && confirmText === 'DELETE' && !hasPasswordProvider) {
            handleDeleteAccount();
        }
        if (shouldDelete) {
            params.delete('delete');
            const cleanUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
            window.history.replaceState({}, '', cleanUrl);
        }
    }, [showDeleteModal, confirmText, authProvider, hasPasswordProvider]);

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900">Account Management</h2>
                <p className="text-xs text-gray-500 mt-1">Switch roles or manage your account.</p>
            </div>

            {/* Role Management */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Role Management</h3>

                <div className="border border-gray-200 rounded-2xl p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-[#C62828] text-white flex items-center justify-center">
                            <User className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-gray-900">Current Role: Dancer</h4>
                            <p className="text-xs text-gray-500">You&apos;re currently using the platform as a dancer</p>
                        </div>
                    </div>

                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                        Switch between Dancer, Organiser, or Institution roles to access different features and opportunities.
                    </p>

                    <button className="flex items-center gap-2 px-6 py-2.5 border border-[#C62828] text-[#C62828] text-xs font-bold rounded-lg hover:bg-red-50 transition-colors">
                        <Plus className="w-3.5 h-3.5" /> Add Another Role
                    </button>
                </div>
            </div>

            {/* Session Management */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Session Management</h3>

                <div className="border border-gray-200 rounded-2xl p-6 flex flex-col items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <LogOut className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">Log Out</h4>
                        <p className="text-xs text-gray-500">Sign out from this device</p>
                    </div>
                    <LogoutButton variant="default" />
                </div>
            </div>

            {/* Danger Zone */}
            <div className="border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Danger Zone</h3>

                <div className="bg-[#FFF5F5] border border-[#FFE0E0] rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-[#FFE0E0] text-[#C62828] flex items-center justify-center">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm font-bold text-gray-900">Delete Account</h4>
                    </div>

                    <p className="text-xs text-gray-700 mb-4">
                        Deleting your account will permanently remove all your data, including:
                    </p>
                    <ul className="list-disc list-inside text-xs text-gray-600 space-y-1 mb-6 pl-2">
                        <li>Your profile and portfolio (videos, photos, achievements)</li>
                        <li>All messages and conversations</li>
                        <li>Your network connections</li>
                        <li>Applied opportunities and saved items</li>
                    </ul>

                    <p className="text-[10px] text-[#C62828] font-bold mb-4">
                        This action cannot be undone. Please be certain before proceeding.
                    </p>

                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="px-6 py-2.5 bg-[#C62828] text-white text-xs font-bold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/10"
                    >
                        Delete My Account
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                                    <AlertTriangle className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Delete Account</h2>
                            </div>
                            <button
                                onClick={closeModal}
                                disabled={isDeleting}
                                className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="mb-6">
                            <p className="text-sm text-gray-600 mb-4">
                                This will permanently delete your account and all associated data.
                                This action <strong>cannot be undone</strong>.
                            </p>

                            {!isLoadingProvider && !hasPasswordProvider && (
                                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-xs">
                                    Continue with {authProvider === 'google' ? 'Google' : 'your provider'} to confirm deletion.
                                </div>
                            )}

                            {error && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-4">
                                {hasPasswordProvider && (
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                            Enter your password to confirm
                                        </label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Your password"
                                            disabled={isDeleting}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-red-400 disabled:opacity-50"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                                        Type <span className="font-mono bg-gray-100 px-1 rounded">DELETE</span> to confirm
                                    </label>
                                    <input
                                        type="text"
                                        value={confirmText}
                                        onChange={(e) => setConfirmText(e.target.value.toUpperCase())}
                                        placeholder="DELETE"
                                        disabled={isDeleting}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:border-red-400 disabled:opacity-50"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={closeModal}
                                disabled={isDeleting}
                                className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteAccount}
                                disabled={!canDelete || isDeleting}
                                className="flex-1 px-4 py-2.5 bg-red-600 text-white text-sm font-bold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isDeleting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Deleting...
                                    </>
                                ) : (
                                    hasPasswordProvider
                                        ? 'Delete Account'
                                        : `Continue with ${authProvider === 'google' ? 'Google' : 'Provider'}`
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

