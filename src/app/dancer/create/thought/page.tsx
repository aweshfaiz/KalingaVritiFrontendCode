// src/app/dancer/create/thought/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, PenTool, Loader2 } from 'lucide-react';
import { createPost } from '@/lib/actions/posts';
import { findFirstUrl, type LinkPreview } from '@/lib/utils/linkPreview';

export default function CreateThoughtPage() {
    const router = useRouter();
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [preview, setPreview] = useState<LinkPreview | null>(null);
    const [previewLoading, setPreviewLoading] = useState(false);
    const [previewError, setPreviewError] = useState<string | null>(null);
    const previewAbortRef = React.useRef<AbortController | null>(null);
    const previewTimerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
        return () => {
            previewAbortRef.current?.abort();
            if (previewTimerRef.current) {
                window.clearTimeout(previewTimerRef.current);
            }
        };
    }, []);

    const loadPreview = async (text: string) => {
        const url = findFirstUrl(text);
        if (!url) {
            previewAbortRef.current?.abort();
            setPreview(null);
            setPreviewError(null);
            return;
        }

        previewAbortRef.current?.abort();
        const controller = new AbortController();
        previewAbortRef.current = controller;

        setPreviewLoading(true);
        setPreviewError(null);
        try {
            const response = await fetch(`/api/link-preview?url=${encodeURIComponent(url)}`, {
                signal: controller.signal,
            });
            if (!response.ok) {
                throw new Error('Failed to fetch preview');
            }
            const data = await response.json();
            setPreview(data.preview || null);
        } catch (err: any) {
            if (err?.name === 'AbortError') return;
            console.error('[CreateThought] Preview error:', err);
            setPreview({ url, title: url, description: null, imageUrl: null });
            setPreviewError('Preview unavailable');
        } finally {
            setPreviewLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!content.trim()) {
            setError('Please enter some content');
            return;
        }

        const firstUrl = findFirstUrl(content.trim());
        const finalPreview = preview && preview.url === firstUrl ? preview : null;

        setIsSubmitting(true);
        setError(null);

        try {
            const result = await createPost({
                content: content.trim(),
                type: 'thought',
                visibility: 'public',
                linkPreview: finalPreview,
            });

            if (result?.data?.postId) {
                // Success - redirect to feed
                router.push('/common-feed');
                router.refresh();
            } else if (result?.error) {
                setError(result.error.message);
            } else {
                setError('Failed to create post');
            }
        } catch (err) {
            console.error('[CreateThought] Error:', err);
            setError('An unexpected error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <Link href="/common-feed" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Feed
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <PenTool className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Share a Thought</h1>
                        <p className="text-sm text-gray-500">Share reflections, updates, or insights</p>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <textarea
                            value={content}
                            onChange={(e) => {
                                const next = e.target.value;
                                setContent(next);
                                if (previewTimerRef.current) {
                                    window.clearTimeout(previewTimerRef.current);
                                }
                                previewTimerRef.current = window.setTimeout(() => {
                                    void loadPreview(next);
                                }, 500);
                            }}
                            placeholder="What's on your mind? Share your thoughts about dance, performances, or your journey..."
                            rows={6}
                            maxLength={2000}
                            disabled={isSubmitting}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-200 focus:border-orange-300 outline-none resize-none disabled:opacity-50"
                        />
                    </div>

                    {(previewLoading || preview) && (
                        <div className="border border-orange-100 rounded-2xl overflow-hidden bg-orange-50/40">
                            <div className="p-4">
                                <p className="text-[10px] uppercase tracking-wide text-orange-400 mb-2">
                                    {previewLoading ? 'Loading preview...' : preview?.url}
                                </p>
                                <h4 className="text-sm font-semibold text-gray-900 mb-1">
                                    {preview?.title || preview?.url || 'Fetching link preview'}
                                </h4>
                                {preview?.description && (
                                    <p className="text-xs text-gray-500 line-clamp-2">{preview.description}</p>
                                )}
                                {previewError && (
                                    <p className="text-[11px] text-orange-500 mt-2">{previewError}</p>
                                )}
                            </div>
                            {preview?.imageUrl && (
                                <div className="relative w-full h-48 bg-gray-100">
                                    <img
                                        src={preview.imageUrl}
                                        alt={preview.title || 'Link preview image'}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <span className={content.length > 1800 ? 'text-orange-500' : ''}>{content.length}/2000 characters</span>
                        </div>
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting || !content.trim()}
                            className="bg-[#C62828] text-white px-6 py-2 rounded-xl font-medium hover:bg-[#B71C1C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Posting...
                                </>
                            ) : (
                                'Post'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
