// components/Navbar.tsx
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import NotificationBellServer from "@/app/components/NotificationBellServer";

export default async function Navbar() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Get user profile for display
    let profile = null;
    if (user) {
        const { data } = await supabase
            .from("profiles")
            .select("display_name, avatar_url")
            .eq("id", user.id)
            .single();
        profile = data;
    }

    const displayName = profile?.display_name || "Guest";
    const avatarUrl = profile?.avatar_url || "/images/dancer-module-images/userimg.png";

    return (
        <div className="sticky top-0 z-[9999] flex items-center justify-between px-6 py-3 bg-white shadow">
            {/* Logo */}
            <Link href="/common-feed" className="flex items-center gap-2">
                <Image
                    src="/images/dancer-module-images/kvlogo.png"
                    alt="logo"
                    width={56}
                    height={56}
                    className="w-14 h-14"
                />
                <h1 className="font-semibold text-lg">Kalinga Vriti</h1>
            </Link>

            {/* Search bar */}
            <div className="w-[50%] relative hidden md:block">
                <input
                    type="text"
                    placeholder="Search dancers, gurus, events..."
                    className="w-full px-12 py-2 bg-gray-100 rounded-full outline-none"
                    aria-label="Search dancers, gurus, events"
                />                <Image
                    src="/images/dancer-module-images/searchicon.png"
                    alt="search"
                    width={20}
                    height={20}
                    className="w-5 h-5 absolute left-4 top-2.5"
                />
            </div>

            {/* Icons + Profile */}
            <div className="flex items-center gap-4">
                {/* Notification Bell */}
                {user && <NotificationBellServer />}

                {/* Messages */}
                {user && (
                    <Link
                        href="/dancer/messages"
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                        <Image
                            src="/images/dancer-module-images/chaticon.png"
                            alt="messages"
                            width={20}
                            height={20}
                            className="w-5 h-5"
                        />
                    </Link>
                )}
                {/* Profile */}
                {user ? (
                    <Link href="/dancer/dashboard" className="flex items-center gap-2">
                        <div className="hidden sm:block text-right">
                            <p className="font-semibold text-sm">{displayName}</p>
                            <p className="text-xs text-gray-500">Dancer</p>
                        </div>
                        <Image
                            src={avatarUrl}
                            alt="profile"
                            width={40}
                            height={40}
                            className="w-10 h-10 rounded-full object-cover"
                            unoptimized
                        />
                    </Link>
                ) : (
                    <Link
                        href="/auth/login"
                        className="px-4 py-2 bg-[#8B1E1E] text-white rounded-lg text-sm font-medium hover:bg-[#701818] transition-colors"
                    >
                        Login
                    </Link>
                )}
            </div>
        </div>
    );
}

