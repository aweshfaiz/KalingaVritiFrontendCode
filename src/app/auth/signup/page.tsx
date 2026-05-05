'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Eye, EyeOff, Calendar } from 'lucide-react';
import { AuthFooter, AuthHeader, InAppBrowserGuard, OAuthButtons } from '../components';

export default function SignupPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dobDay, setDobDay] = useState('');
    const [dobMonth, setDobMonth] = useState('');
    const [dobYear, setDobYear] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Password validation
        // Password validation
        if (password.length < 8) {
            setError('Password must be at least 8 characters');
            setLoading(false);
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }
        // At least one uppercase, one lowercase, one number, one special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
        if (!passwordRegex.test(password)) {
            setError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., !@#$%^&*)');
            setLoading(false);
            return;
        }
        // DOB validation
        const day = parseInt(dobDay, 10);
        const month = parseInt(dobMonth, 10);
        const year = parseInt(dobYear, 10);
        const currentYear = new Date().getFullYear();

        if (!day || !month || !year) {
            setError('Please enter a complete date of birth');
            setLoading(false);
            return;
        }

        if (month < 1 || month > 12) {
            setError('Month must be between 1 and 12');
            setLoading(false);
            return;
        }

        if (day < 1 || day > 31) {
            setError('Day must be between 1 and 31');
            setLoading(false);
            return;
        }

        if (year < 1900 || year > currentYear) {
            setError('Please enter a valid year');
            setLoading(false);
            return;
        }

        // Age gate: minimum 13 years old
        const dob = new Date(year, month - 1, day);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        if (age < 13) {
            setError('You must be at least 13 years old to create an account');
            setLoading(false);
            return;
        }

        if (!firstName.trim() || !lastName.trim() || !email.trim()) {
            setError('Please fill in all required fields');
            setLoading(false);
            return;
        }

        const displayName = `${firstName} ${lastName}`.trim();
        // ISO format: YYYY-MM-DD (required by backend trigger)
        const dateOfBirth = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // Simulate signup success
        setTimeout(() => {
            setSuccess(true);
            setLoading(false);
        }, 1000);
    };

    const handleGoogleOAuth = async () => {
        setLoading(true);
        // Simulate OAuth success
        setTimeout(() => {
            setSuccess(true);
            setLoading(false);
        }, 1000);
    };

    // Success View
    if (success) {
        return (
            <InAppBrowserGuard>
                <div className="min-h-screen bg-gradient-to-br from-amber-900 via-gray-950 to-black text-white relative overflow-hidden flex flex-col">
                    {/* Background Decor */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#8B1E1E]/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px]" />
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col">
                        <AuthHeader className="text-white" />

                        <div className="flex-1 flex items-center justify-center p-4">
                            <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center shadow-2xl">
                                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold mb-4 font-serif text-white">Check your email</h2>
                                <p className="text-gray-300 mb-8 leading-relaxed">
                                    We&apos;ve sent a confirmation link to<br />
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
            </InAppBrowserGuard>
        );
    }

    // Signup Form View
    return (
        <InAppBrowserGuard>
            <div className="min-h-screen bg-gradient-to-b from-[#e7b04be5] via-[#f4ece1] to-[#d7af64e5] text-white relative overflow-hidden flex flex-col">
                {/* Background Decor */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#8B1E1E]/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-900/20 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 flex-1 flex flex-col">
                    <AuthHeader className="text-white" />

                    <div className="flex-1 flex items-center justify-center p-4 py-24">
                        <div className="w-full max-w-md bg-white  border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-bold font-serif mb-2">Create Account</h2>
                                <p className="text-black text-lg">Start Building Your Presence</p>
                            </div>

                            <OAuthButtons
                                onGoogle={handleGoogleOAuth}
                                disabled={loading}
                            />

                            <div className="my-6 flex items-center gap-3">
                                <div className="h-px   flex-1" />
                                <span className="text-xs text-gray-500 font-medium">OR CONTINUE WITH</span>
                                <div className="h-px   flex-1" />
                            </div>

                            <form onSubmit={handleSignup} className="space-y-5">
                                {error && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3">
                                        <div className="mt-0.5 text-red-500">⚠️</div>
                                        <p className="text-sm text-red-200">{error}</p>
                                    </div>
                                )}

                                {/* Email */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                    />
                                </div>

                                {/* Name Fields */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-300 ml-1">First Name</label>
                                        <input
                                            type="text"
                                            placeholder="John"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            required
                                            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-300 ml-1">Last Name</label>
                                        <input
                                            type="text"
                                            placeholder="Doe"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            required
                                            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Date of Birth */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1 flex items-center gap-1">
                                        <Calendar className="w-3 h-3" /> Date of Birth
                                    </label>
                                    <div className="grid grid-cols-3 gap-3">
                                        <input
                                            type="text"
                                            placeholder="DD"
                                            value={dobDay}
                                            onChange={(e) => setDobDay(e.target.value.replace(/\D/g, '').slice(0, 2))}
                                            required
                                            maxLength={2}
                                            className="w-full border-2 border-gray-300 rounded-xl px-2 py-3 text-center text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#db985e] transition-all"
                                        />
                                        <input
                                            type="text"
                                            placeholder="MM"
                                            value={dobMonth}
                                            onChange={(e) => setDobMonth(e.target.value.replace(/\D/g, '').slice(0, 2))}
                                            required
                                            maxLength={2}
                                            className="w-full border-2 border-gray-300 rounded-xl px-2 py-3 text-center text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                        <input
                                            type="text"
                                            placeholder="YYYY"
                                            value={dobYear}
                                            onChange={(e) => setDobYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                            required
                                            maxLength={4}
                                            className="w-full border-2 border-gray-300 rounded-xl px-2 py-3 text-center text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1">Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Min. 8 chars, A-Z, 0-9, symbol"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="w-full border-2 border-gray-300 rounded-xl pl-4 pr-12 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-300 ml-1">Confirm Password</label>
                                    <div className="relative">
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Re-enter password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            className="w-full border-2 border-gray-300 rounded-xl pl-4 pr-12 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-[#debb71] transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                        >
                                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-[#8B1E1E] to-[#D32F2F] hover:from-[#B71C1C] hover:to-[#C62828] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-900/20 transform active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                                </button>
                            </form>

                            <div className="mt-8 text-center text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link href="/auth/login" className="text-[#8B1E1E] font-semibold hover:underline">
                                    Log in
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
