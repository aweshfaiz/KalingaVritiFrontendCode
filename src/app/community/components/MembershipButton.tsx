'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, LogIn, Check, Loader2, LogOut } from 'lucide-react';

interface MembershipButtonProps {
    initialIsLoggedIn: boolean;
    initialIsMember: boolean;
}

export default function MembershipButton({ initialIsLoggedIn, initialIsMember }: MembershipButtonProps) {
    const router = useRouter();
    const [isMember, setIsMember] = useState(initialIsMember);
    const [isLoading, setIsLoading] = useState(false);

    const handleJoin = async () => {
        // 1. Guest: Redirect to Login
        if (!initialIsLoggedIn) {
            router.push('/auth/login?next=/community');
            return;
        }

        // 2. Logged In: Toggle Membership (Mocked Optimistic Update)
        setIsLoading(true);
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 600));

        setIsMember(true);
        setIsLoading(false);

        // In real impl, would call server action here: await joinCommunity();
    };

    const handleLeave = async () => {
        if (!confirm('Are you sure you want to leave the community?')) return;

        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 600));

        setIsMember(false);
        setIsLoading(false);
    };

    if (isLoading) {
        return (
            <button disabled className="px-6 py-2.5 rounded-full bg-gray-100 text-gray-400 font-medium flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating...
            </button>
        );
    }

    if (isMember) {
        return (
            <div className="flex items-center gap-2">
                <button
                    disabled
                    className="px-6 py-2.5 rounded-full bg-green-50 text-green-700 font-medium border border-green-200 flex items-center gap-2 cursor-default"
                >
                    <Check className="w-4 h-4" />
                    Joined
                </button>
                <button
                    onClick={handleLeave}
                    className="p-2.5 rounded-full text-gray-400 hover:bg-gray-100 hover:text-red-600 transition-colors"
                    title="Leave Community"
                >
                    <LogOut className="w-4 h-4" />
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleJoin}
            className="px-8 py-3 rounded-full bg-[#8B1E1E] text-white font-semibold shadow-lg hover:bg-[#6A1616] hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
        >
            {initialIsLoggedIn ? <Users className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
            Join Community
        </button>
    );
}
