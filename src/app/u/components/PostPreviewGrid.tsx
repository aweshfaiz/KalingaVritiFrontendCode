"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { Download, Heart, MessageCircle, Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PostDTO } from "@/types/dtos";
import VideoPlayer from "@/app/components/VideoPlayer";

interface PostPreviewGridProps {
    posts: PostDTO[];
    type?: "photos" | "videos" | "thoughts";
}

export default function PostPreviewGrid({ posts, type = "photos" }: PostPreviewGridProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const toDownloadUrl = useCallback((url: string) => `/api/download?url=${encodeURIComponent(url)}`, []);

    const openMedia = useCallback((index: number) => {
        setSelectedIndex(index);
    }, []);

    const closeMedia = useCallback(() => {
        setSelectedIndex(null);
    }, []);

    const goNext = useCallback(() => {
        if (selectedIndex === null) return;
        setSelectedIndex(prev => (prev !== null && prev < posts.length - 1) ? prev + 1 : prev);
    }, [selectedIndex, posts.length]);

    const goPrev = useCallback(() => {
        if (selectedIndex === null) return;
        setSelectedIndex(prev => (prev !== null && prev > 0) ? prev - 1 : prev);
    }, [selectedIndex]);

    // Keyboard navigation
    useEffect(() => {
        if (selectedIndex === null) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeMedia();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };

        document.addEventListener('keydown', handleKeyDown);
        // Prevent scroll when modal is open
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [selectedIndex, closeMedia, goNext, goPrev]);

    if (!posts || posts.length === 0) {
        return (
            <div className="py-10 text-center text-gray-400 bg-gray-50 rounded-xl border border-gray-100 border-dashed">
                <p>No {type} yet</p>
            </div>
        );
    }

    const selectedPost = selectedIndex !== null ? posts[selectedIndex] : null;

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {posts.map((post, index) => (
                    <button
                        key={post.id}
                        onClick={() => openMedia(index)}
                        className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 group hover:shadow-md transition text-left cursor-pointer"
                    >
                        {/* THUMBNAIL AREA */}
                        <div className="aspect-square relative bg-gray-100">
                            {post.thumbnailUrl || (post.mediaUrls && post.mediaUrls.length > 0) ? (
                                <Image
                                    src={post.thumbnailUrl || post.mediaUrls[0]}
                                    alt="Post thumbnail"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500 media-protect"
                                    draggable={false}
                                    onContextMenu={(event) => event.preventDefault()}
                                />
                            ) : post.type === 'thought' ? (
                                <div className="w-full h-full p-4 flex items-center justify-center text-center bg-gradient-to-br from-gray-50 to-gray-100">
                                    <p className="text-xs text-gray-600 line-clamp-4 italic">
                                        &quot;{post.content}&quot;
                                    </p>
                                </div>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                    <span className="text-2xl">📷</span>
                                </div>
                            )}

                            {post.type === 'video' && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                                    <div className="w-8 h-8 md:w-10 md:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                                        <Play size={16} className="ml-1 text-[#7a0f12]" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ACTIONS (common) */}
                        <div className="flex justify-between items-center text-[10px] md:text-xs text-gray-500 px-3 py-2 bg-white">
                            <div className="flex items-center gap-1">
                                <Heart size={12} className={post.isLikedByMe ? "fill-red-500 text-red-500" : ""} />
                                {post.likeCount}
                            </div>
                            <div className="flex items-center gap-1">
                                <MessageCircle size={12} />
                                {post.commentCount}
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* LIGHTBOX MODAL */}
            {selectedPost && selectedIndex !== null && (
                <div
                    className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center"
                    onClick={closeMedia}
                >
                    {/* Close Button */}
                    <button
                        onClick={closeMedia}
                        className="absolute top-4 right-4 z-10 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                        aria-label="Close"
                    >
                        <X size={28} />
                    </button>

                    {/* Counter */}
                    <div className="absolute top-4 left-4 text-white/70 text-sm font-medium">
                        {selectedIndex + 1} / {posts.length}
                    </div>

                    {(selectedPost.mediaUrls?.[0] || selectedPost.thumbnailUrl) && (
                        <a
                            href={toDownloadUrl(selectedPost.mediaUrls?.[0] || selectedPost.thumbnailUrl || "")}
                            download
                            onClick={(event) => event.stopPropagation()}
                            className="absolute top-4 left-24 z-10 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                            aria-label="Download media"
                        >
                            <Download size={16} />
                            Download
                        </a>
                    )}

                    {/* Prev Button */}
                    {selectedIndex > 0 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); goPrev(); }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                            aria-label="Previous"
                        >
                            <ChevronLeft size={32} />
                        </button>
                    )}

                    {/* Next Button */}
                    {selectedIndex < posts.length - 1 && (
                        <button
                            onClick={(e) => { e.stopPropagation(); goNext(); }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                            aria-label="Next"
                        >
                            <ChevronRight size={32} />
                        </button>
                    )}

                    {/* Media Content */}
                    <div
                        className="max-w-[90vw] max-h-[85vh] relative flex flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {selectedPost.type === 'video' && selectedPost.mediaUrls?.[0] ? (
                            <VideoPlayer
                                src={selectedPost.mediaUrls[0]}
                                className="max-w-full max-h-[80vh] rounded-lg"
                            />
                        ) : selectedPost.type === 'thought' ? (
                            <div className="bg-white rounded-xl p-8 max-w-lg mx-4">
                                <p className="text-lg text-gray-800 italic leading-relaxed">
                                    &quot;{selectedPost.content}&quot;
                                </p>
                                <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <Heart size={14} className={selectedPost.isLikedByMe ? "fill-red-500 text-red-500" : ""} />
                                        {selectedPost.likeCount}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MessageCircle size={14} />
                                        {selectedPost.commentCount}
                                    </span>
                                </div>
                            </div>
                        ) : selectedPost.mediaUrls?.[0] ? (
                            <Image
                                src={selectedPost.mediaUrls[0]}
                                alt="Full size media"
                                width={1200}
                                height={900}
                                className="max-w-full max-h-[80vh] object-contain rounded-lg media-protect"
                                unoptimized
                                draggable={false}
                                onContextMenu={(event) => event.preventDefault()}
                            />
                        ) : (
                            <div className="text-white/60 text-lg">No media available</div>
                        )}

                        {/* Caption */}
                        {selectedPost.content && selectedPost.type !== 'thought' && (
                            <div className="mt-3 text-white/80 text-sm text-center max-w-lg px-4 line-clamp-2">
                                {selectedPost.content}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
