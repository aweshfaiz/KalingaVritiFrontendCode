'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, X, Check, Loader2 } from 'lucide-react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';

interface VideoEditorProps {
    file: File;
    onSave: (file: File) => void;
    onCancel: () => void;
}

export default function VideoEditor({ file, onSave, onCancel }: VideoEditorProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const [range, setRange] = useState<number[]>([0, 100]); // Percentage 0-100
    const [isProcessing, setIsProcessing] = useState(false);
    const ffmpegRef = useRef<FFmpeg | null>(null);
    const [progress, setProgress] = useState(0);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    useEffect(() => {
        loadFFmpeg();
    }, []);

    const loadFFmpeg = async () => {
        try {
            const ffmpeg = new FFmpeg();
            ffmpegRef.current = ffmpeg;

            // Log progress
            ffmpeg.on('progress', ({ progress }) => {
                const percent = Math.round(progress * 100);
                setProgress(percent);
            });

        } catch (e: any) {
            console.error('[FFmpeg] Init Error:', e);
            setError(`Failed to initialize video processor: ${e.message}`);
        }
    };

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const time = videoRef.current.currentTime;
            setCurrentTime(time);

            const end = (range[1] / 100) * duration;
            if (time >= end) {
                videoRef.current.pause();
                setIsPlaying(false);
                videoRef.current.currentTime = (range[0] / 100) * duration;
            }
        }
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleRangeChange = (val: number | number[]) => {
        if (Array.isArray(val)) {
            setRange(val);
            if (videoRef.current) {
                // Seek to start when dragging start handle
                const start = (val[0] / 100) * duration;
                videoRef.current.currentTime = start;
                setCurrentTime(start);
            }
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleSave = async () => {
        if (isProcessing) return;
        setIsProcessing(true);
        setError(null);
        setProgress(0);


        try {
            const ffmpeg = ffmpegRef.current;
            if (!ffmpeg) {
                throw new Error('FFmpeg not initialized');
            }

            if (!ffmpeg.loaded) {
                // Use jsDelivr as it is often more reliable than unpkg
                const baseURL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd';
                try {
                    await ffmpeg.load({
                        coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
                        wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
                    });
                } catch (loadErr: any) {
                    console.error('[VideoEditor] FFmpeg Load Error:', loadErr);
                    throw new Error(`Failed to load FFmpeg: ${loadErr.message || 'Network error'}`);
                }
            }

            await ffmpeg.writeFile('input.mp4', await fetchFile(file));

            const startTime = (range[0] / 100) * duration;
            const endTime = (range[1] / 100) * duration;
            const newDuration = endTime - startTime;


            // Trim command
            // Note: -ss before -i is significantly faster
            await ffmpeg.exec([
                '-ss', startTime.toFixed(3),
                '-i', 'input.mp4',
                '-t', newDuration.toFixed(3),
                '-c:v', 'libx264', '-preset', 'ultrafast', // Re-encode for precision
                '-c:a', 'aac',
                'output.mp4'
            ]);

            const data = await ffmpeg.readFile('output.mp4');

            // Fix for SharedArrayBuffer/ArrayBuffer mismatch in strict TS
            const safeData = typeof data === 'string'
                ? new TextEncoder().encode(data)
                : new Uint8Array(data);

            if (safeData.length === 0) {
                throw new Error('Output video is empty');
            }

            const blob = new Blob([safeData], { type: 'video/mp4' });

            const trimmedFile = new File([blob], 'trimmed-video.mp4', { type: 'video/mp4' });

            onSave(trimmedFile);
        } catch (error: any) {
            console.error('[VideoEditor] Save Error:', error);
            setError(error.message || 'Failed to trim video');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-black/50 backdrop-blur-md absolute top-0 left-0 right-0 z-10">
                <button
                    onClick={onCancel}
                    className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-white font-medium">Trim Video</span>
                    {error && <span className="text-red-400 text-xs mt-0.5">{error}</span>}
                </div>
                <button

                    onClick={handleSave}
                    disabled={isProcessing}
                    className="p-2 text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2"
                >
                    {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Check className="w-6 h-6" />}
                </button>
            </div>

            {/* Video Preview */}
            <div className="flex-1 relative bg-black flex items-center justify-center p-4 overflow-hidden min-h-0">
                <video
                    ref={videoRef}
                    src={previewUrl || undefined}
                    className="max-h-full max-w-full object-contain"
                    onLoadedMetadata={handleLoadedMetadata}
                    onTimeUpdate={handleTimeUpdate}
                    onClick={togglePlay}
                />
                {!isPlaying && (
                    <button
                        onClick={togglePlay}
                        className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors group"
                    >
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                        </div>
                    </button>
                )}
            </div>

            {/* Controls */}
            <div className="z-30 bg-zinc-900 border-t border-zinc-800 px-6 py-8 pb-12 space-y-6 shrink-0">
                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                    <span>{formatTime((range[0] / 100) * duration)}</span>
                    <span className="text-zinc-500">Duration: {formatTime(((range[1] - range[0]) / 100) * duration)}</span>
                    <span>{formatTime((range[1] / 100) * duration)}</span>
                </div>

                <div className="px-2 relative h-10 flex items-center select-none group">
                    {/* Track Background */}
                    <div className="absolute w-full h-1 bg-zinc-800 rounded-full overflow-hidden"></div>

                    {/* Active Range (Red) */}
                    <div
                        className="absolute h-1 bg-red-500 rounded-full"
                        style={{
                            left: `${range[0]}%`,
                            right: `${100 - range[1]}%`
                        }}
                    ></div>

                    {/* Left Thumb Input */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={range[0]}
                        onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            const newStart = Math.min(val, range[1] - 1); // Min 1% gap
                            handleRangeChange([newStart, range[1]]);
                        }}
                        className="absolute w-full h-full opacity-0 cursor-pointer pointer-events-none z-20"
                        style={{
                            // Only allow pointer events on the thumb itself (hack via z-index usually needed, but opacity-0 overlay works if we use custom visible thumbs)
                            // Actually, for dual range with native inputs, we need pointer-events-none on input and auto on webkit-slider-thumb
                        }}
                    />

                    {/* Right Thumb Input */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={range[1]}
                        onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            const newEnd = Math.max(val, range[0] + 1); // Min 1% gap
                            handleRangeChange([range[0], newEnd]);
                        }}
                        className="absolute w-full h-full opacity-0 cursor-pointer pointer-events-none z-20"
                    />

                    {/* Visual Thumbs (positioned by JS) */}
                    {/* To make native inputs work for dual range, the best cross-browser way is:
                        1. Inputs transparent, stacked.
                        2. pointer-events: none on inputs.
                        3. pointer-events: auto on ::-webkit-slider-thumb (via global CSS or style tag).
                        4. Z-index management to let them pass each other.
                        
                        Since adding global CSS is annoying here, let's try a simpler Click/Drag approach or just use the inputs as "Interaction Layers" 
                        and Visual Thumbs as ... visuals. 
                        
                        Actually, let's keep it simple. Standard input range is full width.
                        If we use two inputs, the one on top blocks the one below.
                        
                        Better approach for reliability without complex CSS:
                        Just render two draggable buttons on a track.
                        
                        OR: Use the standard "Two Inputs" CSS trick:
                    */}
                    <style jsx global>{`
                        input[type=range]::-webkit-slider-thumb {
                            pointer-events: auto;
                            width: 20px;
                            height: 20px;
                            -webkit-appearance: none;
                            background: #ef4444;
                            border-radius: 50%;
                            cursor: pointer;
                            border: 2px solid white;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                        }
                        input[type=range]::-moz-range-thumb {
                            pointer-events: auto;
                            width: 20px;
                            height: 20px;
                            border: none;
                            background: #ef4444;
                            border-radius: 50%;
                            cursor: pointer;
                            border: 2px solid white;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                        }
                    `}</style>

                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={range[0]}
                        onChange={(e) => {
                            const val = Math.min(parseFloat(e.target.value), range[1] - 1);
                            handleRangeChange([val, range[1]]);
                        }}
                        className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20"
                    />
                    <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={range[1]}
                        onChange={(e) => {
                            const val = Math.max(parseFloat(e.target.value), range[0] + 1);
                            handleRangeChange([range[0], val]);
                        }}
                        className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20"
                    />
                </div>

                {isProcessing && (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-zinc-400">
                            <span>Processing...</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
