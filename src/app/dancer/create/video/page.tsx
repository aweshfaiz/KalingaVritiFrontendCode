// src/app/dancer/create/video/page.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2, Upload, Video, X, Scissors } from 'lucide-react';
import { createPost } from '@/lib/actions/posts';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import VideoEditor from '../components/VideoEditor';
import { findFirstUrl, type LinkPreview } from '@/lib/utils/linkPreview';

export default function CreateVideoPage() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [duration, setDuration] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [playbackStatus, setPlaybackStatus] = useState<'idle' | 'checking' | 'supported' | 'unsupported'>('idle');
    const [playbackDetails, setPlaybackDetails] = useState<string>('');
    const [containerLabel, setContainerLabel] = useState<string | null>(null);
    const [codecLabel, setCodecLabel] = useState<string | null>(null);
    const [uploadId, setUploadId] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number>(0);
    const [isTranscoding, setIsTranscoding] = useState(false);
    const [transcodeProgress, setTranscodeProgress] = useState<number>(0);
    const [previewSource, setPreviewSource] = useState<'original' | 'transcoded' | null>(null);
    const ffmpegRef = useRef<FFmpeg | null>(null);
    const [ffmpegError, setFfmpegError] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [linkPreview, setLinkPreview] = useState<LinkPreview | null>(null);
    const [linkPreviewLoading, setLinkPreviewLoading] = useState(false);
    const [linkPreviewError, setLinkPreviewError] = useState<string | null>(null);
    const linkPreviewAbortRef = useRef<AbortController | null>(null);
    const linkPreviewTimerRef = useRef<number | null>(null);

    // Editor State
    const [isEditing, setIsEditing] = useState(false);

    const validateAndSetFile = (selectedFile: File) => {
        if (!selectedFile.type.startsWith('video/')) {
            setError('Please upload a video file (MP4, MOV)');
            return;
        }

        if (selectedFile.size > 200 * 1024 * 1024) {
            setError('Video size must be less than 200MB');
            return;
        }

        setError(null);
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
        setPreviewUrl(null);
        setPreviewSource(null);
        setFfmpegError(null);
        setTranscodeProgress(0);
        setPlaybackStatus('checking');
        setPlaybackDetails('Checking browser playback support...');
        setUploadId(null);
        setUploadProgress(0);

        // Auto-open editor if video is small enough to process quickly?
        // Let's just offer the button.
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;
        validateAndSetFile(selectedFile);
    };

    const handleSaveEdit = (editedFile: File) => {
        setFile(editedFile);
        const url = URL.createObjectURL(editedFile);
        setPreview(url);
        setPreviewUrl(url); // Trimmed video is mp4/h264 usually, so playable
        setPlaybackStatus('supported');
        setIsEditing(false);
        setPreviewSource('transcoded');
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile) {
            validateAndSetFile(droppedFile);
        }
    };

    const handleRemoveVideo = () => {
        setFile(null);
        setPreview(null);
        setDuration(null);
        setPlaybackStatus('idle');
        setPlaybackDetails('');
        setContainerLabel(null);
        setCodecLabel(null);
        setUploadId(null);
        setUploadProgress(0);
        setIsTranscoding(false);
        setTranscodeProgress(0);
        setPreviewSource(null);
        setPreviewUrl(null);
        setFfmpegError(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    useEffect(() => {
        if (!preview) return;
        let cancelled = false;
        const testVideo = document.createElement('video');
        const url = preview;

        const handleLoaded = () => {
            if (cancelled) return;
            setPlaybackStatus('supported');
            setPlaybackDetails('Playable in this browser.');
        };

        const handleError = () => {
            if (cancelled) return;
            setPlaybackStatus('unsupported');
            const codecHint = codecLabel ? ` Detected codec: ${codecLabel}.` : '';
            setPlaybackDetails(`Not playable in this browser.${codecHint} Preparing a preview...`);
        };

        testVideo.preload = 'metadata';
        testVideo.onloadedmetadata = handleLoaded;
        testVideo.onerror = handleError;
        // Don't set src if we already know it's a blob and we just edited it (handled in handleSaveEdit)
        // actually testVideo check is good to double check even edited video.
        testVideo.src = url;

        return () => {
            cancelled = true;
            testVideo.onloadedmetadata = null;
            testVideo.onerror = null;
        };
    }, [preview, codecLabel]);

    useEffect(() => {
        if (!file) return;
        let cancelled = false;

        const inferContainer = (selectedFile: File) => {
            if (selectedFile.type) return selectedFile.type;
            const ext = selectedFile.name.split('.').pop()?.toLowerCase();
            if (!ext) return null;
            if (ext === 'mp4' || ext === 'm4v') return 'video/mp4';
            if (ext === 'mov') return 'video/quicktime';
            if (ext === 'webm') return 'video/webm';
            if (ext === 'ogv' || ext === 'ogg') return 'video/ogg';
            return `.${ext}`;
        };

        const detectCodecFromBytes = (buffer: ArrayBuffer) => {
            const text = new TextDecoder('latin1').decode(buffer);
            const has = (needle: string) => text.includes(needle);
            if (has('hvc1') || has('hev1')) return 'HEVC/H.265';
            if (has('avc1') || has('avc3')) return 'H.264/AVC';
            if (has('av01') || has('AV01')) return 'AV1';
            if (has('vp09') || has('VP90')) return 'VP9';
            if (has('vp08') || has('VP80')) return 'VP8';
            if (has('mp4v')) return 'MPEG-4 Part 2';
            if (has('theora') || has('THEORA')) return 'Theora';
            return null;
        };

        const detectCodec = async () => {
            try {
                const slice = file.slice(0, 4 * 1024 * 1024);
                const buffer = await slice.arrayBuffer();
                if (cancelled) return;
                const detected = detectCodecFromBytes(buffer);
                setCodecLabel(detected);
            } catch {
                if (!cancelled) setCodecLabel(null);
            }
        };

        setContainerLabel(inferContainer(file));
        setCodecLabel(null);
        detectCodec();

        return () => {
            cancelled = true;
        };
    }, [file]);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);

    useEffect(() => {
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
            console.error('[CreateVideo] Preview error:', err);
            setLinkPreview({ url, title: url, description: null, imageUrl: null });
            setLinkPreviewError('Preview unavailable');
        } finally {
            setLinkPreviewLoading(false);
        }
    };

    const transcodeForPreview = async (selectedFile: File) => {
        if (isTranscoding) return;
        setIsTranscoding(true);
        setTranscodeProgress(0);
        setFfmpegError(null);

        try {
            if (!ffmpegRef.current) {
                ffmpegRef.current = new FFmpeg();
            }
            const ffmpeg = ffmpegRef.current;
            if (!ffmpeg.loaded) {
                const coreBase = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
                await ffmpeg.load({
                    coreURL: `${coreBase}/ffmpeg-core.js`,
                    wasmURL: `${coreBase}/ffmpeg-core.wasm`,
                    workerURL: `${coreBase}/ffmpeg-core.worker.js`,
                });
            }

            const onProgress = ({ progress }: { progress: number }) => {
                const percent = Math.min(100, Math.round(progress * 100));
                setTranscodeProgress(percent);
            };

            ffmpeg.on('progress', onProgress);
            try {
                await ffmpeg.writeFile('input', await fetchFile(selectedFile));

                await ffmpeg.exec([
                    '-i', 'input',
                    '-c:v', 'libx264',
                    '-c:a', 'aac',
                    '-movflags', 'faststart',
                    'output.mp4',
                ]);

                const data = await ffmpeg.readFile('output.mp4');
                const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
                const blob = new Blob([bytes.slice().buffer], { type: 'video/mp4' });
                const url = URL.createObjectURL(blob);

                setPreviewUrl(url);
                setPreviewSource('transcoded');
                setPlaybackStatus('supported');
                setPlaybackDetails('Preview generated for this browser.');
            } finally {
                ffmpeg.off('progress', onProgress);
            }
        } catch (err: any) {
            console.error('[PreviewTranscode] Error:', err);
            setFfmpegError(err?.message || 'Failed to create preview');
        } finally {
            setIsTranscoding(false);
        }
    };

    useEffect(() => {
        if (!file || !preview) return;
        // If we are editing, don't try to transcode for preview yet
        if (isEditing) return;

        if (playbackStatus === 'unsupported' && !previewUrl && !isTranscoding && !ffmpegError) {
            transcodeForPreview(file);
        } else if (playbackStatus === 'supported' && !previewUrl && !previewSource) {
            // Check if we need to set previewSource to original (if not already handled)
            // But if previewUrl is null, the video element uses 'preview' (blob url) directly
        }
    }, [file, preview, playbackStatus, previewUrl, isTranscoding, ffmpegError, isEditing]);

    const getFileSizeLabel = (size: number) => {
        const mb = size / (1024 * 1024);
        return `${mb.toFixed(1)} MB`;
    };

    const getFileTypeLabel = (selectedFile: File) => {
        if (selectedFile.type) return selectedFile.type;
        const ext = selectedFile.name.split('.').pop();
        return ext ? `.${ext.toLowerCase()}` : 'Unknown type';
    };

    const uploadToMux = async (selectedFile: File) => {
        const response = await fetch('/api/mux/upload', { method: 'POST' });
        if (!response.ok) {
            const details = await response.text();
            throw new Error(`Failed to create upload URL.${details ? ` ${details}` : ''}`);
        }
        const data = await response.json();
        const url = data.url as string | undefined;
        const createdUploadId = data.uploadId as string | undefined;

        if (!url || !createdUploadId) {
            throw new Error('Invalid upload response');
        }

        setUploadId(createdUploadId);
        setUploadProgress(0);

        await new Promise<void>((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open('PUT', url, true);
            xhr.withCredentials = false;
            xhr.responseType = 'text';
            const fallbackTimer = window.setInterval(() => {
                setUploadProgress(prev => (prev < 95 ? prev + 1 : prev));
            }, 800);
            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable) {
                    const percent = Math.round((event.loaded / event.total) * 100);
                    setUploadProgress(percent);
                }
            };
            xhr.onload = () => {
                window.clearInterval(fallbackTimer);
                if (xhr.status >= 200 && xhr.status < 300) {
                    setUploadProgress(100);
                    resolve();
                } else {
                    const details = xhr.responseText ? ` ${xhr.responseText}` : '';
                    reject(new Error(`Upload failed (${xhr.status}).${details}`));
                }
            };
            xhr.onerror = () => {
                window.clearInterval(fallbackTimer);
                reject(new Error('Upload failed due to a network error.'));
            };
            xhr.setRequestHeader('Content-Type', selectedFile.type || 'application/octet-stream');
            xhr.send(selectedFile);
        });

        return createdUploadId;
    };

    const pollMuxPlaybackId = async (createdUploadId: string) => {
        const maxAttempts = 30;
        const delayMs = 2000;

        for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
            const response = await fetch(`/api/mux/asset?uploadId=${createdUploadId}`);
            if (response.ok) {
                const data = await response.json();
                if (data.ready && data.playbackId) {
                    return data.playbackId as string;
                }
            }
            await new Promise(resolve => setTimeout(resolve, delayMs));
        }

        throw new Error('Mux is still processing. Please try again in a minute.');
    };

    const handleSubmit = async () => {
        if (!file) {
            setError('Please select a video to upload');
            return;
        }

        const combinedText = [title.trim(), description.trim()].filter(Boolean).join(' ');
        const firstUrl = findFirstUrl(combinedText);
        const finalPreview = linkPreview && linkPreview.url === firstUrl ? linkPreview : null;

        setIsSubmitting(true);
        setUploadProgress(0);
        setError(null);

        try {
            const createdUploadId = await uploadToMux(file);
            const playbackId = await pollMuxPlaybackId(createdUploadId);
            const playbackUrl = `https://stream.mux.com/${playbackId}.m3u8`;

            const content = [title.trim(), description.trim()].filter(Boolean).join(' - ');
            const result = await createPost({
                content: content || 'Video post',
                type: 'video',
                visibility: 'public',
                mediaUrls: [playbackUrl],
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
            console.error('[CreateVideo] Error:', err);
            setError(err.message || 'An unexpected error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            {isEditing && file && (
                <VideoEditor
                    file={file}
                    onSave={handleSaveEdit}
                    onCancel={() => setIsEditing(false)}
                />
            )}

            <Link href="/dancer/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <Video className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Upload Video</h1>
                        <p className="text-sm text-gray-500">Share a performance or practice video</p>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-6">
                    <div
                        onDragEnter={() => setIsDragging(true)}
                        onDragOver={(e) => e.preventDefault()}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-4 transition-colors bg-gray-50 ${isDragging ? 'border-red-400 bg-red-50/40' : 'border-gray-200 hover:border-red-300'
                            }`}
                    >
                        {preview ? (
                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/5 group">
                                <video
                                    src={previewUrl || preview}
                                    controls
                                    className="w-full h-full object-contain"
                                    onLoadedMetadata={(e) => {
                                        const seconds = Math.floor(e.currentTarget.duration || 0);
                                        if (seconds > 0) {
                                            const mins = Math.floor(seconds / 60);
                                            const secs = String(seconds % 60).padStart(2, '0');
                                            setDuration(`${mins}:${secs}`);
                                        }
                                    }}
                                />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                        title="Trim Video"
                                    >
                                        <Scissors className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={handleRemoveVideo}
                                        className="p-1.5 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                                        title="Remove Video"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="absolute bottom-2 left-2 flex items-center gap-2">
                                    {duration && (
                                        <span className="px-2 py-1 text-[10px] font-medium bg-black/60 text-white rounded-full">
                                            {duration}
                                        </span>
                                    )}
                                    {file && (
                                        <span className="px-2 py-1 text-[10px] font-medium bg-black/60 text-white rounded-full">
                                            {getFileSizeLabel(file.size)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="flex flex-col items-center justify-center py-12 cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
                                    <Upload className="w-8 h-8 text-red-500" />
                                </div>
                                <h3 className="text-sm font-semibold text-gray-900">Click to upload video</h3>
                                <p className="text-xs text-gray-500 mt-1">Drag and drop also works</p>
                                <p className="text-[10px] text-gray-400 mt-1">MP4, WebM, OGG or MOV (max. 200MB)</p>
                            </div>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="video/*"
                            onChange={handleFileSelect}
                            className="hidden"
                        />
                        {file && (
                            <div className="mt-4 space-y-2 text-xs text-gray-600">
                                <div className="flex items-center justify-between">
                                    <span className="truncate">{file.name}</span>
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-[#C62828] font-medium hover:underline"
                                    >
                                        Replace video
                                    </button>
                                </div>
                                {isTranscoding && (
                                    <div className="flex items-center gap-3">
                                        <div className="h-1.5 flex-1 rounded-full bg-gray-200 overflow-hidden">
                                            <div
                                                className="h-full bg-amber-500 transition-all"
                                                style={{ width: `${transcodeProgress}%` }}
                                            />
                                        </div>
                                        <span className="text-[10px] text-gray-500">Preview {transcodeProgress}%</span>
                                    </div>
                                )}
                                {uploadId && (
                                    <div className="flex items-center gap-3">
                                        <div className="h-1.5 flex-1 rounded-full bg-gray-200 overflow-hidden">
                                            <div
                                                className="h-full bg-[#C62828] transition-all"
                                                style={{ width: `${uploadProgress}%` }}
                                            />
                                        </div>
                                        <span className="text-[10px] text-gray-500">{uploadProgress}%</span>
                                    </div>
                                )}
                                {ffmpegError && (
                                    <p className="text-[11px] text-red-600">Preview failed: {ffmpegError}</p>
                                )}
                                <div className="flex flex-wrap items-center gap-2 text-[10px]">
                                    <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">{getFileTypeLabel(file)}</span>
                                    {containerLabel && (
                                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">{containerLabel}</span>
                                    )}
                                    {codecLabel && (
                                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700">{codecLabel}</span>
                                    )}
                                    {previewSource && (
                                        <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                                            Preview: {previewSource}
                                        </span>
                                    )}
                                    <span
                                        className={`px-2 py-1 rounded-full ${playbackStatus === 'supported'
                                                ? 'bg-green-100 text-green-700'
                                                : playbackStatus === 'unsupported'
                                                    ? 'bg-amber-100 text-amber-700'
                                                    : 'bg-amber-100 text-amber-700'
                                            }`}
                                    >
                                        {playbackStatus === 'supported'
                                            ? 'Playable in Chrome'
                                            : playbackStatus === 'unsupported'
                                                ? 'Not playable in Chrome (preview transcoding)'
                                                : 'Checking playback'}
                                    </span>
                                </div>
                                {playbackDetails && (
                                    <p className="text-[11px] text-gray-500">{playbackDetails}</p>
                                )}
                                <p className="text-[11px] text-gray-400">
                                    Supported: MP4 (H.264/AAC), WebM (VP8/VP9), OGG (Theora/Vorbis).
                                </p>
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => {
                                const next = e.target.value;
                                setTitle(next);
                                if (linkPreviewTimerRef.current) {
                                    window.clearTimeout(linkPreviewTimerRef.current);
                                }
                                linkPreviewTimerRef.current = window.setTimeout(() => {
                                    const combined = [next.trim(), description.trim()].filter(Boolean).join(' ');
                                    void loadLinkPreview(combined);
                                }, 500);
                            }}
                            placeholder="Give your video a title"
                            disabled={isSubmitting}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-300 outline-none disabled:opacity-50"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => {
                                const next = e.target.value;
                                setDescription(next);
                                if (linkPreviewTimerRef.current) {
                                    window.clearTimeout(linkPreviewTimerRef.current);
                                }
                                linkPreviewTimerRef.current = window.setTimeout(() => {
                                    const combined = [title.trim(), next.trim()].filter(Boolean).join(' ');
                                    void loadLinkPreview(combined);
                                }, 500);
                            }}
                            placeholder="Describe your video..."
                            rows={3}
                            disabled={isSubmitting}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-300 outline-none resize-none disabled:opacity-50"
                        />
                    </div>

                    {(linkPreviewLoading || linkPreview) && (
                        <div className="border border-red-100 rounded-2xl overflow-hidden bg-red-50/40">
                            <div className="p-4">
                                <p className="text-[10px] uppercase tracking-wide text-red-400 mb-2">
                                    {linkPreviewLoading ? 'Loading preview...' : linkPreview?.url}
                                </p>
                                <h4 className="text-sm font-semibold text-gray-900 mb-1">
                                    {linkPreview?.title || linkPreview?.url || 'Fetching link preview'}
                                </h4>
                                {linkPreview?.description && (
                                    <p className="text-xs text-gray-500 line-clamp-2">{linkPreview.description}</p>
                                )}
                                {linkPreviewError && (
                                    <p className="text-[11px] text-red-500 mt-2">{linkPreviewError}</p>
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

                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting || !file}
                        className="w-full bg-[#C62828] text-white py-3 rounded-xl font-medium hover:bg-[#B71C1C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            'Upload Video'
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
