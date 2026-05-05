'use client';

export const dynamic = 'force-dynamic';
// src/app/dancer/create/photo/page.tsx

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Image as ImageIcon, Loader2, Upload, X, Edit2 } from 'lucide-react';
import { createPost } from '@/lib/actions/posts';
import { createClient } from '@/lib/supabase/client';
import Image from 'next/image';
import ImageEditor from '../components/ImageEditor';
import { findFirstUrl, type LinkPreview } from '@/lib/utils/linkPreview';

export default function CreatePhotoPage() {
    const router = useRouter();
    const [content, setContent] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [linkPreview, setLinkPreview] = useState<LinkPreview | null>(null);
    const [linkPreviewLoading, setLinkPreviewLoading] = useState(false);
    const [linkPreviewError, setLinkPreviewError] = useState<string | null>(null);
    const linkPreviewAbortRef = useRef<AbortController | null>(null);
    const linkPreviewTimerRef = useRef<number | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const supabase = createClient();

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        // Validations
        if (!selectedFile.type.startsWith('image/')) {
            setError('Please upload an image file (JPG, PNG)');
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) { // 10MB limit
            setError('Image size must be less than 10MB');
            return;
        }

        setError(null);
        setFile(selectedFile);
        const objectUrl = URL.createObjectURL(selectedFile);
        setPreview(objectUrl);
        setIsEditing(true); // Auto-open editor for better UX
    };

    const handleSaveEdit = (editedFile: File) => {
        const objectUrl = URL.createObjectURL(editedFile);
        setFile(editedFile);
        setPreview(objectUrl);
        setIsEditing(false);
    };

    const handleRemoveImage = () => {
        setFile(null);
        setPreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = async () => {
        if (!content.trim() && !file) {
            setError('Please add an image or caption');
            return;
        }

        if (!file) {
            setError('Please select an image to post');
            return;
        }

        const firstUrl = findFirstUrl(content.trim());
        const finalPreview = linkPreview && linkPreview.url === firstUrl ? linkPreview : null;

        setIsSubmitting(true);
        setError(null);

        try {
            // Get current user ID for path prefix (required by RLS policy)
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                throw new Error('Not authenticated');
            }

            // 1. Upload Image
            const fileExt = file.name.split('.').pop();
            const fileName = `post-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${user.id}/${fileName}`;

            // Try 'post-media' bucket
            const { error: uploadError } = await supabase.storage
                .from('post-media')
                .upload(filePath, file);

            if (uploadError) {
                console.error('Upload failed:', uploadError);
                throw new Error(`Failed to upload image: ${uploadError.message}. Ensure 'post-media' bucket exists with proper RLS.`);
            }

            const { data: { publicUrl } } = supabase.storage
                .from('post-media')
                .getPublicUrl(filePath);

            // 2. Create Post
            const result = await createPost({
                content: content.trim(),
                type: 'photo',
                visibility: 'public',
                mediaUrls: [publicUrl],
                linkPreview: finalPreview,
            });

            if (result?.data?.postId) {
                router.push('/common-feed');
                router.refresh();
            } else if (result?.error) {
                setError(result.error.message);
            } else {
                setError('Failed to create post');
            }
        } catch (err: any) {
            console.error('[CreatePhoto] Error:', err);
            setError(err.message || 'An unexpected error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Clean up object URLs to avoid memory leaks
    React.useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    React.useEffect(() => {
        return () => {
            linkPreviewAbortRef.current?.abort();
            if (linkPreviewTimerRef.current) {
                window.clearTimeout(linkPreviewTimerRef.current);
            }
        };
    }, []);

    const loadLinkPreview = async (text: string) => {
        const url = findFirstUrl(text);
        if (!url) {
            linkPreviewAbortRef.current?.abort();
            setLinkPreview(null);
            setLinkPreviewError(null);
            return;
        }

        linkPreviewAbortRef.current?.abort();
        const controller = new AbortController();
        linkPreviewAbortRef.current = controller;

        setLinkPreviewLoading(true);
        setLinkPreviewError(null);
        try {
            const response = await fetch(`/api/link-preview?url=${encodeURIComponent(url)}`, {
                signal: controller.signal,
            });
            if (!response.ok) {
                throw new Error('Failed to fetch preview');
            }
            const data = await response.json();
            setLinkPreview(data.preview || null);
        } catch (err: any) {
            if (err?.name === 'AbortError') return;
            console.error('[CreatePhoto] Preview error:', err);
            setLinkPreview({ url, title: url, description: null, imageUrl: null });
            setLinkPreviewError('Preview unavailable');
        } finally {
            setLinkPreviewLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            {isEditing && preview && file && (
                <ImageEditor
                    imageSrc={preview}
                    onSave={handleSaveEdit}
                    onCancel={() => setIsEditing(false)}
                />
            )}

            <Link href="/common-feed" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Feed
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <ImageIcon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Post a Photo</h1>
                        <p className="text-sm text-gray-500">Share moments from your performances or practice</p>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-6">
                    {/* Image Upload Area */}
                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 transition-colors hover:border-blue-300 bg-gray-50">
                        {preview ? (
                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/5 group">
                                <Image
                                    src={preview}
                                    alt="Preview"
                                    fill
                                    className="object-contain"
                                />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                        title="Edit Image"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={handleRemoveImage}
                                        className="p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                        title="Remove Image"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="flex flex-col items-center justify-center py-12 cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                                    <Upload className="w-8 h-8 text-blue-500" />
                                </div>
                                <h3 className="text-sm font-semibold text-gray-900">Click to upload photo</h3>
                                <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG or GIF (max. 10MB)</p>
                            </div>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="hidden"
                        />
                    </div>

                    {/* Caption */}
                    <div>
                        <textarea
                            value={content}
                            onChange={(e) => {
                                const next = e.target.value;
                                setContent(next);
                                if (linkPreviewTimerRef.current) {
                                    window.clearTimeout(linkPreviewTimerRef.current);
                                }
                                linkPreviewTimerRef.current = window.setTimeout(() => {
                                    void loadLinkPreview(next);
                                }, 500);
                            }}
                            placeholder="Write a caption..."
                            rows={4}
                            maxLength={2000}
                            disabled={isSubmitting}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-300 outline-none resize-none disabled:opacity-50"
                        />
                    </div>

                    {(linkPreviewLoading || linkPreview) && (
                        <div className="border border-blue-100 rounded-2xl overflow-hidden bg-blue-50/40">
                            <div className="p-4">
                                <p className="text-[10px] uppercase tracking-wide text-blue-400 mb-2">
                                    {linkPreviewLoading ? 'Loading preview...' : linkPreview?.url}
                                </p>
                                <h4 className="text-sm font-semibold text-gray-900 mb-1">
                                    {linkPreview?.title || linkPreview?.url || 'Fetching link preview'}
                                </h4>
                                {linkPreview?.description && (
                                    <p className="text-xs text-gray-500 line-clamp-2">{linkPreview.description}</p>
                                )}
                                {linkPreviewError && (
                                    <p className="text-[11px] text-blue-500 mt-2">{linkPreviewError}</p>
                                )}
                            </div>
                            {linkPreview?.imageUrl && (
                                <div className="relative w-full h-48 bg-gray-100">
                                    <img
                                        src={linkPreview.imageUrl}
                                        alt={linkPreview.title || 'Link preview image'}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Submit */}
                    <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <span className={content.length > 1800 ? 'text-orange-500' : ''}>{content.length}/2000 characters</span>
                        </div>
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting || !file}
                            className="bg-blue-600 text-white px-8 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Posting...
                                </>
                            ) : (
                                'Post Photo'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

