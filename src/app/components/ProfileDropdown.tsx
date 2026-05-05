'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Settings, HelpCircle, LogOut, Loader2, Eye, Building2 } from 'lucide-react';
import { signOutAction } from '@/lib/actions/auth';
import { getInitials } from '@/lib/utils/profile';

interface ProfileDropdownProps {
    displayName: string;
    avatarUrl: string | null;
    userId?: string | null;
}

/**
 * Profile picture dropdown menu for the top-right header area.
 *
 * Clicking the avatar toggles a minimal dropdown with:
 * - View Profile
 * - Settings
 * - Help / Support
 * - Log Out
 *
 * Uses the same click-outside pattern as NotificationBell.
 */
export default function ProfileDropdown({ displayName, avatarUrl, userId }: ProfileDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const initials = getInitials(displayName);

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    // Close on Escape key
    useEffect(() => {
        function handleEscape(e: KeyboardEvent) {
            if (e.key === 'Escape') setIsOpen(false);
        }

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await signOutAction();
        } catch {
            setLoggingOut(false);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Avatar trigger */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden hover:ring-2 hover:ring-[#8B1E1E] transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#8B1E1E]"
                aria-label="Profile menu"
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                {avatarUrl ? (
                    <Image
                        src={avatarUrl}
                        alt={displayName}
                        width={40}
                        height={40}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <span className="text-amber-800 font-bold text-sm bg-gradient-to-br from-amber-100 to-amber-200 w-full h-full flex items-center justify-center">
                        {initials}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50"
                    role="menu"
                >
                    {/* User info header */}
                    <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900 truncate">{displayName}</p>
                    </div>

                    {/* Menu items */}
                    <div className="py-1">
                        <Link
                            href="/dancer/profile"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                        >
                            <User className="w-4 h-4 text-gray-400" />
                            View Profile
                        </Link>

                        {userId && (
                            <Link
                                href={`/u/${userId}`}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                role="menuitem"
                            >
                                <Eye className="w-4 h-4 text-gray-400" />
                                View as Public
                            </Link>
                        )}

                        <Link
                            href="/dancer/organizations"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                        >
                            <Building2 className="w-4 h-4 text-gray-400" />
                            My Organizations
                        </Link>

                        <Link
                            href="/dancer/settings"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                        >
                            <Settings className="w-4 h-4 text-gray-400" />
                            Settings
                        </Link>

                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            role="menuitem"
                        >
                            <HelpCircle className="w-4 h-4 text-gray-400" />
                            Help / Support
                        </Link>
                    </div>

                    {/* Logout */}
                    <div className="border-t border-gray-100 py-1">
                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                            role="menuitem"
                        >
                            {loggingOut ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <LogOut className="w-4 h-4" />
                            )}
                            Log Out
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
