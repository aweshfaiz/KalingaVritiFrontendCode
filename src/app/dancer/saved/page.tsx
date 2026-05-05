import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { Bookmark, Loader2 } from 'lucide-react';
import { getCurrentUserProfile } from '@/lib/data/profile';
import { getSavedPosts } from '@/lib/data/saved-posts';
import PostCard from '@/app/common-feed/components/PostCard';
import Link from 'next/link';

function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
}

function PostsSkeleton() {
    return (
        <div className="space-y-6">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-gray-200 rounded-full" />
                        <div className="space-y-2">
                            <div className="h-3 w-24 bg-gray-200 rounded" />
                            <div className="h-2 w-16 bg-gray-100 rounded" />
                        </div>
                    </div>
                    <div className="space-y-2 mb-4">
                        <div className="h-3 w-full bg-gray-100 rounded" />
                        <div className="h-3 w-3/4 bg-gray-100 rounded" />
                    </div>
                    <div className="h-48 bg-gray-100 rounded-2xl" />
                </div>
            ))}
        </div>
    );
}

function EmptyState() {
    return (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bookmark className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No saved posts yet</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
                Tap the bookmark icon on any post to save it here for easy access later.
            </p>
            <Link
                href="/common-feed"
                className="inline-block bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity"
            >
                Browse Feed
            </Link>
        </div>
    );
}

async function SavedPostsFeed({ currentUser }: { currentUser: any }) {
    const { data: posts } = await getSavedPosts({ limit: 50 });

    if (posts.length === 0) {
        return <EmptyState />;
    }

    return (
        <div className="space-y-6">
            {posts.map(post => (
                <PostCard
                    key={post.id}
                    id={post.id}
                    authorId={post.author.id}
                    author={post.author.displayName}
                    authorAvatar={post.author.avatarUrl}
                    role={post.author.role}
                    time={formatRelativeTime(post.createdAt)}
                    content={post.content ?? ''}
                    linkPreview={post.linkPreview}
                    image={post.mediaUrls[0]}
                    mediaType={post.type}
                    likes={post.likeCount}
                    comments={post.commentCount}
                    shares={post.shareCount}
                    isSponsored={false}
                    isLiked={post.isLikedByMe}
                    isBookmarked={post.isBookmarkedByMe}
                    currentUser={currentUser}
                />
            ))}
        </div>
    );
}

export default async function SavedItemsPage() {
    const profile = await getCurrentUserProfile();
    if (!profile) {
        redirect('/auth/login?redirect=/dancer/saved');
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            {/* Page Header */}
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <Bookmark className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Saved Posts</h1>
                    <p className="text-sm text-gray-500">Posts you&apos;ve bookmarked for later</p>
                </div>
            </div>

            {/* Posts */}
            <Suspense fallback={<PostsSkeleton />}>
                <SavedPostsFeed currentUser={profile} />
            </Suspense>
        </div>
    );
}
