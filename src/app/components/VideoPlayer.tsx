"use client";

import { useRef, useEffect, useCallback } from "react";

/**
 * Module-level set of all mounted video elements.
 * When any video starts playing, all others are paused.
 *
 * Complexity: O(n) per play event where n = number of mounted videos.
 * n is bounded by the number of video posts in the DOM (typically < 20).
 */
const activeVideos = new Set<HTMLVideoElement>();

function pauseAllExcept(current: HTMLVideoElement) {
    for (const video of activeVideos) {
        if (video !== current && !video.paused) {
            video.pause();
        }
    }
}

interface VideoPlayerProps {
    src: string;
    className?: string;
    poster?: string;
}

export default function VideoPlayer({ src, className = "", poster }: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;

        activeVideos.add(el);

        const handlePlay = () => pauseAllExcept(el);

        el.addEventListener("play", handlePlay);

        return () => {
            el.removeEventListener("play", handlePlay);
            activeVideos.delete(el);
        };
    }, []);

    return (
        <video
            ref={videoRef}
            src={src}
            controls
            poster={poster}
            className={className}
            preload="metadata"
        />
    );
}
