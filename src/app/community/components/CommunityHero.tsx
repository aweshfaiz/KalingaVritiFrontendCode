import { Users, Globe, MessageSquare } from 'lucide-react';
import MembershipButton from './MembershipButton';

interface CommunityHeroProps {
    isLoggedIn: boolean;
    isMember: boolean;
}

export default function CommunityHero({ isLoggedIn, isMember }: CommunityHeroProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#260007] via-[#4A0E0E] to-[#7A0027] text-white py-20 px-4">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100" height="100" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-yellow-200 text-sm font-medium mb-6">
                    <Globe className="w-3.5 h-3.5" />
                    Global Odissi Community
                </div>

                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
                    Where Tradition Meets <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
                        Conversation
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Connect with dancers, gurus, and enthusiasts worldwide. Share your journey, ask questions, and preserve the legacy of Odissi together.
                </p>

                <div className="flex flex-col items-center gap-6">
                    <MembershipButton
                        initialIsLoggedIn={isLoggedIn}
                        initialIsMember={isMember}
                    />

                    <div className="flex items-center gap-8 text-sm font-medium text-white/60">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-yellow-400" />
                            <span>1,204 Members</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-yellow-400" />
                            <span>85 Discussions today</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
