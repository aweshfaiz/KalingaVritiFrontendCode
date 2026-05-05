// src/app/commonFeed/components/PostCard.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Loader2, EyeOff, Flag, LinkIcon, Trash2, X, Download } from 'lucide-react';
import { likePost, unlikePost, bookmarkPost, fetchComments, hidePost, incrementShareCount, deletePost, reportPost, fetchPostLikers } from '@/lib/actions/posts';
import CommentSection, { CommentItem } from './CommentSection';
import ImageLightbox from '@/media/ImageLightbox';
import VideoPlayer from '@/app/components/VideoPlayer';

export interface PostCardProps {
    id: string;
    authorId?: string;
    author: string;
authorType?: 'user' | 'org';
    authorAvatar?: string | null;
    role: string;
    time: string;
    content: string;
    linkPreview?: {
        url: string;
        title: string | null;
        description: string | null;
        imageUrl: string | null;
    } | null;
    image?: string;
    mediaType?: 'photo' | 'video' | 'thought';
    likes: number;
    comments: number;
    shares: number;
    isSponsored: boolean;
    sponsoredLabel?: string;
    isLiked?: boolean;
    isBookmarked?: boolean;
    currentUser?: {
        id: string;
        displayName: string;
        avatarUrl: string | null;
    } | null;
    autoOpenComments?: boolean;
    highlightCommentId?: string | null;
}

interface PostLiker {
    id: string;
    displayName: string;
    avatarUrl: string | null;
}

export default function PostCard({
    id,
    authorId = '1',
        authorType = 'user',
    author,
    authorAvatar,
    role,
    time,
    content,
    linkPreview = null,
    image: initialImage,
    mediaType,
    likes: initialLikes,
    comments: initialCommentsCount,
    shares: initialShares,
    isSponsored,
    sponsoredLabel,
    isLiked: initialIsLiked = false,
    isBookmarked: initialIsBookmarked = false,
    currentUser,
    autoOpenComments = false,
    highlightCommentId = null,
}: PostCardProps) {
    // Backward compatibility: Check if content contains "Image: <url>"
    const legacyImageMatch = content.match(/^Image: (https?:\/\/[^\s]+)/);
    const legacyImage = legacyImageMatch ? legacyImageMatch[1] : null;

    // Determine final media source (prop takes precedence, then legacy embedded)
    const displayMedia = initialImage || legacyImage;

    // Clean content if it was just the legacy image string
    const displayContent = legacyImageMatch ? content.replace(/^Image: https?:\/\/[^\s]+/, '').trim() : content;
    const shouldShowLinkPreview = Boolean(linkPreview?.url);

    const renderLinkedText = (text: string) => {
        const urlRegex = /https?:\/\/[^\s]+/g;
        const matches = Array.from(text.matchAll(urlRegex));
        if (matches.length === 0) return text;

        const nodes: React.ReactNode[] = [];
        let lastIndex = 0;

        matches.forEach((match, idx) => {
            const url = match[0];
            const start = match.index ?? 0;
            const end = start + url.length;

            if (start > lastIndex) {
                nodes.push(text.slice(lastIndex, start));
            }

            nodes.push(
                <a
                    key={`link-${start}-${idx}`}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1d4ed8] underline underline-offset-2 hover:text-[#1e3a8a]"
                >
                    {url}
                </a>
            );

            lastIndex = end;
        });

        if (lastIndex < text.length) {
            nodes.push(text.slice(lastIndex));
        }

        return nodes;
    };

    const renderContent = (text: string) => {
        const lines = text.split('\n');
        return lines.map((line, index) => (
            <React.Fragment key={`line-${index}`}>
                {renderLinkedText(line)}
                {index < lines.length - 1 && <br />}
            </React.Fragment>
        ));
    };

    const [likes, setLikes] = useState(initialLikes);
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const [isSaved, setIsSaved] = useState(initialIsBookmarked);
    const [shares, setShares] = useState(initialShares);
    const [likeLoading, setLikeLoading] = useState(false);
    const [saveLoading, setSaveLoading] = useState(false);
    const [shareLoading, setShareLoading] = useState(false);
    const [showMenu, setShowMenu] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [hideLoading, setHideLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [reportLoading, setReportLoading] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [likers, setLikers] = useState<PostLiker[]>([]);
    const [likersLoading, setLikersLoading] = useState(false);
    const [likersOpen, setLikersOpen] = useState(false);
    const [allLikers, setAllLikers] = useState<PostLiker[]>([]);
    const [allLikersLoading, setAllLikersLoading] = useState(false);

    // const isOwner = currentUser?.id === authorId;
    // const profileHref = isOwner ? '/dancer/profile' : `/u/${authorId}`;
const isOwner = currentUser?.id === authorId && authorType === 'user';

let profileHref = '';

if (authorType === 'org') {
    profileHref = `/o/${authorId}`;
} else {
    profileHref = isOwner ? '/dancer/profile' : `/u/${authorId}`;
}
    // Comment state
    const [showComments, setShowComments] = useState(autoOpenComments);
    const [commentsList, setCommentsList] = useState<CommentItem[]>([]);
    const [commentsLoading, setCommentsLoading] = useState(false);
    const [commentsFetched, setCommentsFetched] = useState(false);
    const [commentsCount, setCommentsCount] = useState(initialCommentsCount);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleCommentAdded = (serverCommentCount?: number) => {
        // Use server count if provided, otherwise optimistic increment
        if (serverCommentCount !== undefined) {
            setCommentsCount(serverCommentCount);
        } else {
            setCommentsCount(prev => prev + 1);
        }
    };

    // Initial avatar fallback
    const initials = author.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

    const handleLike = async () => {
        if (likeLoading) return;
        setLikeLoading(true);

        // Capture current state for potential revert
        const prevLikes = likes;
        const prevIsLiked = isLiked;

        // Optimistic update
        setLikes(prev => Math.max(0, isLiked ? prev - 1 : prev + 1));
        setIsLiked(!isLiked);

        try {
            const result = isLiked
                ? await unlikePost({ postId: id })
                : await likePost({ postId: id });

            if (result.error) {
                throw new Error(result.error.message);
            }

            // Reconcile with server-returned values
            if (result.data) {
                setLikes(result.data.likeCount);
                setIsLiked(result.data.isLiked);
                void loadLikers();
            }
        } catch (err) {
            // Revert on error
            setLikes(prevLikes);
            setIsLiked(prevIsLiked);
            console.error('[PostCard.handleLike]', err);
        } finally {
            setLikeLoading(false);
        }
    };

    const loadLikers = async () => {
        if (likersLoading) return;
        setLikersLoading(true);
        try {
            const result = await fetchPostLikers({ postId: id, limit: 3 });
            if (result.data?.likers) {
                setLikers(result.data.likers);
            }
        } catch (err) {
            console.error('[PostCard.loadLikers]', err);
        } finally {
            setLikersLoading(false);
        }
    };

    const loadAllLikers = async () => {
        if (allLikersLoading) return;
        setAllLikersLoading(true);
        try {
            const result = await fetchPostLikers({ postId: id });
            if (result.data?.likers) {
                setAllLikers(result.data.likers);
            }
        } catch (err) {
            console.error('[PostCard.loadAllLikers]', err);
        } finally {
            setAllLikersLoading(false);
        }
    };

    const handleSave = async () => {
        if (saveLoading) return;
        setSaveLoading(true);

        try {
            const result = await bookmarkPost({ postId: id });
            if (result.error) {
                throw new Error(result.error.message);
            }
            if (result.data) {
                setIsSaved(result.data.bookmarked);
            }
        } catch (err) {
            console.error('[PostCard.handleSave]', err);
        } finally {
            setSaveLoading(false);
        }
    };

    const handleShare = async () => {
        if (shareLoading) return;
        setShareLoading(true);

        const prevShares = shares;
        try {
            if (navigator.share) {
                await navigator.share({
                    title: `Post by ${author}`,
                    text: displayContent.slice(0, 100),
                    url: `/posts/${id}`,
                });
            } else {
                await navigator.clipboard.writeText(`${window.location.origin}/posts/${id}`);
                alert('Link copied to clipboard!');
            }

            setShares(prev => prev + 1);

            const result = await incrementShareCount({ postId: id });
            if (result.error) {
                throw new Error(result.error.message);
            }
            if (result.data) {
                setShares(result.data.shareCount);
            }
        } catch (err: any) {
            if (err?.name !== 'AbortError') {
                setShares(prevShares);
                console.error('[PostCard.handleShare]', err);
            }
        } finally {
            setShareLoading(false);
        }
    };

    const handleHidePost = async () => {
        if (hideLoading) return;
        setHideLoading(true);
        setShowMenu(false);

        try {
            const result = await hidePost({ postId: id });
            if (result.data?.hidden) {
                setIsHidden(true);
            }
        } catch (err) {
            console.error('[PostCard.handleHidePost]', err);
        } finally {
            setHideLoading(false);
        }
    };

    const handleCopyLink = async () => {
        await navigator.clipboard.writeText(`${window.location.origin}/posts/${id}`);
        setShowMenu(false);
    };

    const handleDeletePost = async () => {
        if (deleteLoading || !isOwner) return;
        if (!window.confirm('Are you sure you want to delete this post? This cannot be undone.')) return;

        setDeleteLoading(true);
        setShowMenu(false);

        try {
            const result = await deletePost({ postId: id });
            if (result?.data?.success !== false) {
                setIsHidden(true);
            }
        } catch (err) {
            console.error('[PostCard.handleDeletePost]', err);
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleReportPost = async () => {
        if (reportLoading) return;

        const reason = window.prompt('Why are you reporting this post?');
        if (!reason || reason.trim().length === 0) return;

        setReportLoading(true);
        setShowMenu(false);

        try {
            const result = await reportPost({ postId: id, reason: reason.trim() });
            if (result?.data?.alreadyReported) {
                alert('You have already reported this post.');
            } else {
                alert('Report submitted. Thank you for helping keep the community safe.');
            }
        } catch (err) {
            console.error('[PostCard.handleReportPost]', err);
            alert('Failed to submit report. Please try again.');
        } finally {
            setReportLoading(false);
        }
    };

    const loadCommentsIfNeeded = async () => {
        if (!commentsFetched && !commentsLoading) {
            setCommentsLoading(true);
            try {
                const result = await fetchComments({ postId: id });
                if (result.data?.comments) {
                    setCommentsList(result.data.comments);
                    setCommentsFetched(true);
                }
            } catch (err) {
                console.error('Failed to fetch comments', err);
            } finally {
                setCommentsLoading(false);
            }
        }
    };

    const toggleComments = async () => {
        const nextOpen = !showComments;
        setShowComments(nextOpen);
        if (nextOpen) {
            await loadCommentsIfNeeded();
        }
    };

    useEffect(() => {
        if (autoOpenComments) {
            setShowComments(true);
            void loadCommentsIfNeeded();
        }
    }, [autoOpenComments]);

    useEffect(() => {
        void loadLikers();
    }, [id]);

    useEffect(() => {
        if (likersOpen) {
            void loadAllLikers();
        }
    }, [likersOpen, id]);

    useEffect(() => {
        if (autoOpenComments && cardRef.current) {
            cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [autoOpenComments]);

    // Don't render if hidden
    if (isHidden) {
        return null;
    }

    return (
        <div
            ref={cardRef}
            id={`post-${id}`}
            className={`bg-white rounded-3xl p-5 shadow-sm border border-gray-100 ${autoOpenComments ? 'ring-2 ring-[#8B1E1E]/30' : ''}`}
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <Link href={profileHref} className="flex items-center gap-3 hover:opacity-80">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        {authorAvatar ? (
                            <Image
                                src={authorAvatar}
                                alt={author}
                                width={40}
                                height={40}
                                className="w-full h-full object-cover media-protect"
                                draggable={false}
                                onContextMenu={(event) => event.preventDefault()}
                            />
                        ) : (
                            <span className="text-amber-800 font-bold text-sm">{initials}</span>
                        )}
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900 leading-tight">{author}</h4>
                        <div className="flex items-center gap-1.5 pt-0.5">
                            <span className="text-[10px] text-gray-500">{role}</span>
                            <span className="text-[10px] text-gray-300">•</span>
                            <span className="text-[10px] text-gray-400">{time}</span>
                        </div>
                    </div>
                </Link>
                <div className="relative">
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <MoreHorizontal className="w-5 h-5" />
                    </button>
                    {showMenu && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-xl shadow-lg py-2 min-w-[150px] z-10">
                            <button
                                onClick={handleHidePost}
                                disabled={hideLoading}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                            >
                                {hideLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <EyeOff className="w-4 h-4" />}
                                Hide post
                            </button>
                            <button
                                onClick={handleReportPost}
                                disabled={reportLoading}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                            >
                                {reportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Flag className="w-4 h-4" />}
                                Report
                            </button>
                            <button
                                onClick={handleCopyLink}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                            >
                                <LinkIcon className="w-4 h-4" />
                                Copy link
                            </button>
                            {isOwner && (
                                <>
                                    <div className="my-1 border-t border-gray-100" />
                                    <button
                                        onClick={handleDeletePost}
                                        disabled={deleteLoading}
                                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                    >
                                        {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                        Delete post
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <p className={`text-sm text-gray-800 leading-relaxed ${displayMedia || shouldShowLinkPreview ? 'mb-4' : ''}`}>
                {renderContent(displayContent)}
            </p>

            {shouldShowLinkPreview && linkPreview && (
                <Link
                    href={linkPreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl border border-gray-100 overflow-hidden mb-4 hover:border-[#8B1E1E]/40 transition-colors"
                >
                    <div className="flex flex-col sm:flex-row">
                        <div className="flex-1 p-4">
                            <p className="text-[10px] uppercase tracking-wide text-gray-400 mb-2 truncate">
                                {linkPreview.url}
                            </p>
                            <h5 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">
                                {linkPreview.title || linkPreview.url}
                            </h5>
                            {linkPreview.description && (
                                <p className="text-xs text-gray-500 line-clamp-2">
                                    {linkPreview.description}
                                </p>
                            )}
                        </div>
                        {linkPreview.imageUrl && (
                            <div className="relative sm:w-40 h-32 sm:h-auto bg-gray-100">
                                <Image
                                    src={linkPreview.imageUrl}
                                    alt={linkPreview.title || 'Link preview image'}
                                    fill
                                    className="object-cover media-protect"
                                    unoptimized
                                    draggable={false}
                                    onContextMenu={(event) => event.preventDefault()}
                                />
                            </div>
                        )}
                    </div>
                </Link>
            )}

            {/* Image */}
            {displayMedia && (
                <div className="rounded-2xl overflow-hidden mb-4 relative aspect-[4/3] bg-gray-100">
                    {mediaType === 'video' ? (
                        <VideoPlayer
                            src={displayMedia}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setLightboxOpen(true)}
                            className="w-full h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B1E1E] focus:ring-offset-2 rounded-2xl"
                            aria-label="View full size image"
                        >
                            <Image
                                src={displayMedia}
                                alt="Post media"
                                fill
                                unoptimized
                                className="object-cover media-protect"
                                draggable={false}
                                onContextMenu={(event) => event.preventDefault()}
                            />
                        </button>
                    )}
                    {isSponsored && (
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-[#8B1E1E]">
                            {sponsoredLabel || 'Sponsored'}
                        </div>
                    )}
                </div>
            )}

            {/* Image Lightbox */}
            {lightboxOpen && displayMedia && (
                mediaType === 'video' ? (
                    <div
                        className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center"
                        onClick={() => setLightboxOpen(false)}
                    >
                        <button
                            onClick={() => setLightboxOpen(false)}
                            className="absolute top-4 right-4 z-10 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                            aria-label="Close"
                        >
                            <X size={28} />
                        </button>
                        <a
                            href={`/api/download?url=${encodeURIComponent(displayMedia)}`}
                            download
                            onClick={(event) => event.stopPropagation()}
                            className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                            aria-label="Download video"
                        >
                            <Download size={16} />
                            Download
                        </a>
                        <div
                            className="max-w-[90vw] max-h-[85vh] w-full relative flex items-center justify-center"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <VideoPlayer
                                src={displayMedia}
                                className="max-w-full max-h-[80vh] rounded-lg"
                            />
                        </div>
                    </div>
                ) : (
                    <ImageLightbox
                        imageUrl={displayMedia}
                        alt={`Post by ${author}`}
                        onClose={() => setLightboxOpen(false)}
                    />
                )
            )}

            {isSponsored && !displayMedia && (
                <div className="bg-red-50 rounded-xl p-4 mb-4 border border-red-100">
                    <div className="flex justify-between items-center">
                        <div>
                            <h5 className="text-sm font-bold text-[#8B1E1E] mb-1">Celebrate tradition</h5>
                            <Link
                                href="/merchandise"
                                className="text-xs bg-white border border-[#8B1E1E] text-[#8B1E1E] px-4 py-1.5 rounded-full font-medium inline-block hover:bg-red-50"
                            >
                                View Collection
                            </Link>
                        </div>
                        <div className="w-20 h-20 bg-red-200 rounded-lg"></div>
                    </div>
                </div>
            )}

            {/* Likers */}
            {likes > 0 && (
                <button
                    type="button"
                    onClick={() => setLikersOpen(true)}
                    className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-50 w-full text-left hover:text-gray-700"
                >
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            {likers.map((liker, index) => (
                                <div
                                    key={liker.id}
                                    className="w-6 h-6 rounded-full border-2 border-white overflow-hidden bg-gray-100 flex items-center justify-center"
                                    style={{ zIndex: 10 - index }}
                                    title={liker.displayName}
                                >
                                    {liker.avatarUrl ? (
                                        <Image
                                            src={liker.avatarUrl}
                                            alt={liker.displayName}
                                            width={24}
                                            height={24}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-[10px] font-semibold text-gray-600">
                                            {liker.displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="text-[11px] text-gray-500">
                            {likersLoading && likers.length === 0
                                ? 'Loading likes...'
                                : likers.length === 0
                                    ? `${likes} like${likes === 1 ? '' : 's'}`
                                    : likes === 1
                                        ? `${likers[0].displayName} liked this`
                                        : `${likers[0].displayName} and ${likes - 1} others liked this`}
                        </div>
                    </div>
                </button>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between text-gray-500 pt-2 border-t border-gray-50">
                <div className="flex items-center gap-6">
                    <button
                        onClick={handleLike}
                        disabled={likeLoading}
                        className={`flex items-center gap-1.5 text-xs font-medium transition-colors group ${isLiked ? 'text-red-600' : 'hover:text-red-600'}`}
                    >
                        {likeLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-600' : 'group-hover:fill-red-50'}`} />
                        )}
                        {likes}
                    </button>
                    <button
                        onClick={toggleComments}
                        className="flex items-center gap-1.5 text-xs font-medium hover:text-blue-600 transition-colors group"
                    >
                        <MessageCircle className="w-4 h-4 group-hover:fill-blue-50 transition-colors" /> {commentsCount}
                    </button>
                    <button
                        onClick={handleShare}
                        className="flex items-center gap-1.5 text-xs font-medium hover:text-green-600 transition-colors group"
                    >
                        <Share2 className="w-4 h-4 group-hover:fill-green-50 transition-colors" /> {shares}
                    </button>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saveLoading}
                    className={`transition-colors ${isSaved ? 'text-gray-900' : 'text-gray-400 hover:text-gray-900'}`}
                >
                    {saveLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    )}
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                commentsLoading ? (
                    <div className="flex justify-center py-4">
                        <Loader2 className="w-6 h-6 animate-spin text-gray-300" />
                    </div>
                ) : (
                    <CommentSection
                        postId={id}
                        initialComments={commentsList}
                        currentUser={currentUser}
                        onCommentAdded={handleCommentAdded}
                        highlightCommentId={highlightCommentId}
                    />
                )
            )}

            {likersOpen && (
                <div
                    className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center"
                    onClick={() => setLikersOpen(false)}
                >
                    <div
                        className="bg-white w-[92vw] max-w-md rounded-2xl p-5 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-bold text-gray-900">Liked by</h4>
                            <button
                                type="button"
                                onClick={() => setLikersOpen(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        {allLikersLoading ? (
                            <div className="flex justify-center py-6">
                                <Loader2 className="w-6 h-6 animate-spin text-gray-300" />
                            </div>
                        ) : (
                            <div className="max-h-[50vh] overflow-y-auto space-y-3">
                                {allLikers.length === 0 ? (
                                    <p className="text-xs text-gray-500">No likes yet.</p>
                                ) : (
                                    allLikers.map(liker => (
                                        <Link
                                            key={liker.id}
                                            href={`/u/${liker.id}`}
                                            className="flex items-center gap-3 hover:bg-gray-50 rounded-lg px-2 py-2"
                                        >
                                            <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                                                {liker.avatarUrl ? (
                                                    <Image
                                                        src={liker.avatarUrl}
                                                        alt={liker.displayName}
                                                        width={36}
                                                        height={36}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xs font-semibold text-gray-600">
                                                        {liker.displayName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-sm text-gray-900 font-medium">
                                                {liker.displayName}
                                            </div>
                                        </Link>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
