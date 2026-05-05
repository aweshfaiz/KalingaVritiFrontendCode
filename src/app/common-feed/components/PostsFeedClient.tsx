'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { PostDTO } from '@/types/dtos';
import PostCard from './PostCard';

interface PostsFeedClientProps {
    initialPosts: PostDTO[];
    currentUser: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
    } | null;
    highlightPostId?: string | null;
    highlightCommentId?: string | null;
}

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

export default function PostsFeedClient({
    initialPosts,
    currentUser,
    highlightPostId,
    highlightCommentId,
}: PostsFeedClientProps) {
    const [posts, setPosts] = useState<PostDTO[]>(initialPosts);

    useEffect(() => {
        setPosts(initialPosts);
    }, [initialPosts]);

    // Realtime subscription removed - no Supabase

    const orderedPosts = useMemo(() => {
        if (!highlightPostId) return posts;
        return [
            ...posts.filter(post => post.id === highlightPostId),
            ...posts.filter(post => post.id !== highlightPostId),
        ];
    }, [posts, highlightPostId]);
console.log("POST DEBUG:", orderedPosts.map(p => p.author));
    return (
        <div className="space-y-6">
            {orderedPosts.map(post => (
                <PostCard
                    key={post.id}
                    id={post.id}
                    authorId={post.author.id}
                        authorType={post.author.type}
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
                    autoOpenComments={highlightPostId === post.id && Boolean(highlightCommentId)}
                    highlightCommentId={highlightPostId === post.id ? highlightCommentId : null}
                />
            ))}
        </div>
    );
}
