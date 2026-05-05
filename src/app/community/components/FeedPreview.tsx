'use client';

import { Heart, MessageCircle, Share2, MoreHorizontal, Lock } from 'lucide-react';

interface FeedPreviewProps {
    isMember: boolean;
}

const POSTS = [
    {
        id: 1,
        author: "Sarah Mishra",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        time: "2h ago",
        content: "Just finished my first solo performance of Batu Nrutya! The energy of the audience was incredible. Feeling so blessed to walk this path. 🌺🙏 #Odissi #DanceJourney",
        likes: 142,
        comments: 24
    },
    {
        id: 2,
        author: "Guru Rakesh",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rakesh",
        time: "5h ago",
        content: "A gentle reminder to all students: The Abhinaya workshop starts this Saturday. We will be exploring the nuances of Jayadeva's Ashtapadis. Don't forget your ghungroos!",
        likes: 89,
        comments: 12
    },
    {
        id: 3,
        author: "Odissi Academy",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Academy",
        time: "1d ago",
        content: "Sharing a glimpse from yesterday's practice session. Precision in Mudras is key! 💃✨",
        image: "/images/herosection-images/home1.png",
        likes: 356,
        comments: 45
    }
];

export default function FeedPreview({ isMember }: FeedPreviewProps) {
    return (
        <div className="bg-gray-50 py-12 px-4">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Community Highlights</h2>
                    <p className="text-gray-500">See what's happening right now</p>
                </div>

                {POSTS.map((post) => (
                    <div key={post.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        {/* Header */}
                        <div className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full" />
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm">{post.author}</h3>
                                    <p className="text-xs text-gray-500">{post.time}</p>
                                </div>
                            </div>
                            <button className="text-gray-400">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="px-4 pb-3">
                            <p className="text-gray-800 text-sm leading-relaxed">{post.content}</p>
                        </div>

                        {post.image && (
                            <div className="relative h-64 w-full bg-gray-100">
                                <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                            </div>
                        )}

                        {/* Footer / Interactions */}
                        <div className="p-4 border-t border-gray-50 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <InteractionButton
                                    icon={<Heart className="w-5 h-5" />}
                                    label={post.likes.toString()}
                                    isMember={isMember}
                                />
                                <InteractionButton
                                    icon={<MessageCircle className="w-5 h-5" />}
                                    label={post.comments.toString()}
                                    isMember={isMember}
                                />
                            </div>
                            <InteractionButton
                                icon={<Share2 className="w-5 h-5" />}
                                isMember={isMember}
                            />
                        </div>
                    </div>
                ))}

                {!isMember && (
                    <div className="text-center py-6">
                        <p className="text-gray-500 text-sm mb-4">Join the community to see more posts and interact!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function InteractionButton({ icon, label, isMember }: { icon: React.ReactNode, label?: string, isMember: boolean }) {
    if (!isMember) {
        return (
            <div className="flex items-center gap-1.5 text-gray-300 cursor-not-allowed group relative">
                {icon}
                {label && <span className="text-sm">{label}</span>}

                {/* Tooltip */}
                <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    Join to interact
                </span>
            </div>
        );
    }

    return (
        <button className="flex items-center gap-1.5 text-gray-500 hover:text-[#8B1E1E] transition-colors">
            {icon}
            {label && <span className="text-sm font-medium">{label}</span>}
        </button>
    );
}
