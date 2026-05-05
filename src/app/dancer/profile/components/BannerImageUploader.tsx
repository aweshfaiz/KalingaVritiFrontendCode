/**
 * Banner Image Uploader Component
 * 
 * Handles file selection, validation, and upload to Supabase Storage for profile covers.
 * @module app/dancer/profile/components/BannerImageUploader
 */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { updateCoverImage } from '@/lib/actions/profile';
import ImageCropModal from './ImageCropModal';
import { ALLOWED_IMAGE_TYPES, getOutputExtension } from '@/lib/utils/imageProcessing';

interface BannerImageUploaderProps {
    currentUrl: string | null;
    onUploadComplete: (newUrl: string) => void;
}

export default function BannerImageUploader({
    currentUrl,
    onUploadComplete,
}: BannerImageUploaderProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const supabase = createClient();

    useEffect(() => {
        return () => {
            if (selectedImage) URL.revokeObjectURL(selectedImage);
        };
    }, [selectedImage]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validation
        if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
            setError('Please upload an image file (JPG, PNG)');
            return;
        }

        if (file.size > 10 * 1024 * 1024) { // 10MB limit for banners
            setError('Image size must be less than 10MB');
            return;
        }

        setError(null);
        const objectUrl = URL.createObjectURL(file);
        if (selectedImage) URL.revokeObjectURL(selectedImage);
        setSelectedImage(objectUrl);
    };

    const handleUpload = async (file: File) => {
        setIsUploading(true);
        setError(null);

        try {
            // Get current user ID for path prefix (required by RLS policy)
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                throw new Error('Not authenticated');
            }

            const fileExt = getOutputExtension(file.type === 'image/webp' ? 'image/webp' : 'image/jpeg');
            const fileName = `cover_${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${user.id}/${fileName}`;


            // Upload to Supabase Storage (using avatars bucket for now)
            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) {
                console.error('[BannerImageUploader] Upload error:', uploadError);
                throw new Error(`Storage upload failed: ${uploadError.message}`);
            }


            // Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);


            // Update Profile in DB
            const result = await updateCoverImage(publicUrl);

            if (!result.success) {
                throw new Error(result.error || 'Failed to update profile');
            }

            onUploadComplete(publicUrl);
            setSelectedImage(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        } catch (err: any) {
            console.error('[BannerImageUploader] Error:', err);
            const errorMsg = err.message || 'Failed to upload image';
            setError(errorMsg);
        } finally {
            setIsUploading(false);
        }
    };

    const handleCropSave = async (file: File) => {
        await handleUpload(file);
    };

    const handleCropCancel = () => {
        setSelectedImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <>
            <div className="absolute bottom-4 right-4 z-10 group">
                <label
                    htmlFor="banner-upload"
                    className={`
                        flex items-center justify-center p-2
                        bg-white/80 backdrop-blur-sm text-gray-600
                        hover:bg-white hover:text-gray-900 rounded-full cursor-pointer
                        shadow-sm transition-all
                        ${isUploading ? 'opacity-50 cursor-wait' : ''}
                    `}
                    title="Edit Banner"
                >
                    {isUploading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                        <Camera className="w-4 h-4" />
                    )}
                </label>

                <input
                    id="banner-upload"
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={isUploading}
                />

                {error && (
                    <div className="absolute top-full mt-2 right-0 z-40">
                        <p className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded whitespace-nowrap">
                            {error}
                        </p>
                    </div>
                )}
            </div>

            <ImageCropModal
                isOpen={Boolean(selectedImage)}
                imageSrc={selectedImage}
                aspect={4 / 1}
                title="Edit cover photo"
                subtitle="Recommended 1200 x 300px. Final size 1200 x 300px."
                targetWidth={1200}
                targetHeight={300}
                maxZoom={3}
                outputType="image/webp"
                quality={0.9}
                onCancel={handleCropCancel}
                onSave={handleCropSave}
            />
        </>
    );
}

