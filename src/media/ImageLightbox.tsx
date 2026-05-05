'use client';

import React, { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Download, X } from 'lucide-react';

interface ImageLightboxProps {
    imageUrl: string;
    alt?: string;
    onClose: () => void;
}

function toDownloadUrl(url: string) {
    return `/api/download?url=${encodeURIComponent(url)}`;
}

/**
 * Fullscreen image lightbox component.
 * Closes on Escape key, backdrop click, or close button.
 */
export default function ImageLightbox({ imageUrl, alt = 'Full size image', onClose }: ImageLightboxProps) {
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [handleKeyDown]);

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            className="fixed inset-0 z-50 flex items-center justify-center"
            onClick={handleBackdropClick}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/90 animate-fade-in" />

            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close image viewer"
            >
                <X className="w-6 h-6" />
            </button>

            {/* Download button */}
            <a
                href={toDownloadUrl(imageUrl)}
                download
                onClick={(event) => event.stopPropagation()}
                className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                aria-label="Download image"
            >
                <Download className="w-4 h-4" />
                Download
            </a>

            {/* Image container */}
            <div className="relative z-10 w-full h-full max-w-[90vw] max-h-[90vh] flex items-center justify-center p-4">
                <Image
                    src={imageUrl}
                    alt={alt}
                    fill
                    unoptimized
                    className="object-contain media-protect"
                    sizes="90vw"
                    priority
                    draggable={false}
                    onContextMenu={(event) => event.preventDefault()}
                />
            </div>
        </div>
    );
}
