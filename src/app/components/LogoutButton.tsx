'use client';

import { useState } from 'react';
import { LogOut, Loader2 } from 'lucide-react';
import { signOutAction, signOutAllAction } from '@/lib/actions/auth';

interface LogoutButtonProps {
    variant?: 'default' | 'all-devices' | 'icon' | 'text';
    className?: string;
}

export default function LogoutButton({ variant = 'default', className = '' }: LogoutButtonProps) {
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        if (variant === 'all-devices') {
            if (!confirm('This will log you out from all devices. Continue?')) return;
        }

        setLoading(true);
        try {
            if (variant === 'all-devices') {
                await signOutAllAction();
            } else {
                await signOutAction();
            }
        } catch {
            // Redirect will happen server-side, errors are unlikely
            setLoading(false);
        }
    };

    if (variant === 'icon') {
        return (
            <button
                onClick={handleLogout}
                disabled={loading}
                aria-label="Log out"
                className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${className}`}
            >
                {loading ? (
                    <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                ) : (
                    <LogOut className="w-5 h-5 text-gray-600" />
                )}
            </button>
        );
    }

    if (variant === 'text') {
        return (
            <button
                onClick={handleLogout}
                disabled={loading}
                className={`flex items-center gap-2 text-sm text-gray-600 hover:text-[#8B1E1E] transition-colors ${className}`}
            >
                {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <LogOut className="w-4 h-4" />
                )}
                <span>Log Out</span>
            </button>
        );
    }

    if (variant === 'all-devices') {
        return (
            <button
                onClick={handleLogout}
                disabled={loading}
                className={`px-6 py-2.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2 ${className}`}
            >
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Log Out from All Devices
            </button>
        );
    }

    // Default variant
    return (
        <button
            onClick={handleLogout}
            disabled={loading}
            className={`px-6 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 ${className}`}
        >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Log Out
        </button>
    );
}
