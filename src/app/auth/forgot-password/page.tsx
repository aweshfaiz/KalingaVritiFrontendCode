'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Loader2, Mail, ArrowLeft } from 'lucide-react';
import { AuthFooter, AuthHeader } from '../components';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Simulate reset success
            setTimeout(() => {
                setSuccess(true);
                setLoading(false);
            }, 1000);
        } catch (err) {
            setError('An unexpected error occurred');
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white relative overflow-hidden flex flex-col">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#8B1E1E]/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 flex-1 flex flex-col">
                    <AuthHeader className="text-white" />

                    <div className="flex-1 flex items-center justify-center p-4">
                        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl">
                            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-10 h-10 text-green-400" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4 font-serif text-white">Check your email</h2>
                            <p className="text-gray-300 mb-8 leading-relaxed">
                                We&apos;ve sent a password reset link to<br />
                                <strong className="text-white">{email}</strong>
                            </p>
                            <Link
                                href="/auth/login"
                                className="inline-block w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors"
                            >
                                Back to login
                            </Link>
                        </div>
                    </div>

                    <AuthFooter />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#8B1E1E]/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 flex-1 flex flex-col">
                <AuthHeader className="text-white" />

                <div className="flex-1 flex items-center justify-center p-4 py-24">
                    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold font-serif mb-2">Forgot Password?</h2>
                            <p className="text-gray-400 text-sm">Enter your email details to recover your password</p>
                        </div>

                        <form onSubmit={handleReset} className="space-y-5">
                            {error && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                                    <div className="mt-0.5 text-red-500">⚠️</div>
                                    <p className="text-sm text-red-200">{error}</p>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="text-xs font-semibold text-gray-300 ml-1">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full bg-white/90 dark:bg-gray-900/50 border border-gray-300 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#8B1E1E]/50 focus:border-[#8B1E1E] transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[#8B1E1E] to-[#D32F2F] hover:from-[#B71C1C] hover:to-[#C62828] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-900/20 transform active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Reset Password'}
                            </button>
                        </form>

                        <div className="mt-8 text-center text-sm text-gray-400">
                            <Link href="/auth/login" className="text-white font-semibold hover:underline flex items-center justify-center gap-2">
                                <ArrowLeft size={16} /> Back to Login
                            </Link>
                        </div>
                    </div>
                </div>

                <AuthFooter />
            </div>
        </div>
    );
}
