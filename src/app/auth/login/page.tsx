'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { AuthFooter, AuthHeader, InAppBrowserGuard, OAuthButtons } from '../components';

function LoginContent() {
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get('redirect') || '/common-feed';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Simulate login success
            setTimeout(() => {
                window.location.href = redirectTo;
            }, 1000);
        } catch (err) {
            setError('An unexpected error occurred');
            setLoading(false);
        }
    };

    const normalizeErrorMessage = (message: string | null) => {
        if (!message) return null;
        const normalized = message.toLowerCase();
        if (normalized.includes('too many sessions')) {
            return 'Too many active sessions. Please sign out from other devices and try again.';
        }
        if (message === 'oauth_no_account') {
            return 'No account found for this Google account. Please sign up first.';
        }
        if (message === 'missing_user') {
            return 'Unable to verify your Google account. Please try again.';
        }
        if (message === 'no_code') {
            return 'Google sign-in was canceled or incomplete. Please try again.';
        }
        return message;
    };

    const handleGoogleOAuth = async () => {
        setLoading(true);
        // Simulate OAuth success
        setTimeout(() => {
            window.location.href = redirectTo;
        }, 1000);
    };

    const errorMessage = normalizeErrorMessage(searchParams.get('error')) || error;

    return (
        <InAppBrowserGuard>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white relative overflow-hidden flex flex-col">
                {/* Background Decor */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#8B1E1E]/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 flex-1 flex flex-col">
                    <AuthHeader className="text-white" />

                    <div className="flex-1 flex items-center justify-center p-4 py-24">
                        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-bold font-serif mb-2">Welcome Back</h2>
                                <p className="text-gray-400 text-sm">Sign in to continue to Kalinga Vriti</p>
                            </div>

                            <OAuthButtons
                                onGoogle={handleGoogleOAuth}
                                disabled={loading}
                            />

                            <div className="my-6 flex items-center gap-3">
                                <div className="h-px bg-white/10 flex-1" />
                                <span className="text-xs text-gray-500 font-medium">OR LOGIN WITH EMAIL</span>
                                <div className="h-px bg-white/10 flex-1" />
                            </div>

                            <form onSubmit={handleLogin} className="space-y-5">
                                {errorMessage && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                                        <div className="mt-0.5 text-red-500">⚠️</div>
                                        <p className="text-sm text-red-200">{errorMessage}</p>
                                    </div>
                                )}

                                {/* Email */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1">Email or Mobile Number</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full bg-white/90 dark:bg-gray-900/50 border border-gray-300 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B1E1E]/50 focus:border-[#8B1E1E] transition-all"
                                    />
                                </div>

                                {/* Password */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1">Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="w-full bg-white/90 dark:bg-gray-900/50 border border-gray-300 dark:border-white/10 rounded-xl pl-4 pr-12 py-3 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B1E1E]/50 focus:border-[#8B1E1E] transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                    <div className="text-right mt-1">
                                        <Link href="/auth/forgot-password" className="text-xs text-gray-400 hover:text-white transition-colors">
                                            Forgot Password?
                                        </Link>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-[#8B1E1E] to-[#D32F2F] hover:from-[#B71C1C] hover:to-[#C62828] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-900/20 transform active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log In'}
                                </button>
                            </form>

                            <div className="mt-8 text-center text-sm text-gray-400">
                                Don&apos;t have an account?{' '}
                                <Link href="/auth/signup" className="text-white font-semibold hover:underline">
                                    Sign up
                                </Link>
                            </div>
                        </div>
                    </div>

                    <AuthFooter />
                </div>

            </div>
        </InAppBrowserGuard>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a0000] via-[#2d0000] to-[#1a0000]">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-white"></div>
            </div>
        }>
            <LoginContent />
        </Suspense>
    );
}
