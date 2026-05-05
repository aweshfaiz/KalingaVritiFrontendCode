/**
 * Profile Image Uploader Component
 * 
 * Handles file selection, validation, and upload to Supabase Storage.
 * @module app/dancer/profile/components/ProfileImageUploader
 */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { updateProfileImage } from '@/lib/actions/profile';
import ImageCropModal from './ImageCropModal';
import { ALLOWED_IMAGE_TYPES, getOutputExtension } from '@/lib/utils/imageProcessing';

interface ProfileImageUploaderProps {
    currentUrl: string | null;
    displayName: string;
    onUploadComplete: (newUrl: string) => void;
    onCancel: () => void;
}

export default function ProfileImageUploader({
    currentUrl,
    displayName,
    onUploadComplete,
    onCancel
}: ProfileImageUploaderProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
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

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            setError('Image size must be less than 5MB');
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
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `${user.id}/${fileName}`;


            // Upload to Supabase Storage
            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) {
                console.error('[ProfileImageUploader] Upload error:', uploadError);
                throw new Error(`Storage upload failed: ${uploadError.message}`);
            }


            // Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);


            // Update Profile in DB
            const result = await updateProfileImage(publicUrl);

            if (!result.success) {
                throw new Error(result.error || 'Failed to update profile');
            }

            onUploadComplete(publicUrl);
            setSelectedImage(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        } catch (err: any) {
            console.error('[ProfileImageUploader] Error:', err);
            const errorMsg = err.message || 'Failed to upload image';
            setError(errorMsg);
            alert('Upload Error: ' + errorMsg);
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
            <div className="absolute inset-0 cursor-pointer z-20 group">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 flex flex-col items-center justify-center transition-all rounded-2xl opacity-0 group-hover:opacity-100">
                    <Camera className="w-6 h-6 text-white mb-1" />
                    <span className="text-[10px] text-white font-medium">Change Photo</span>
                </div>

                {/* Hidden Input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                    disabled={isUploading}
                />

                {/* Loading Overlay */}
                {isUploading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-30 rounded-2xl">
                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                    </div>
                )}

                {/* Error Display */}
                {error && (
                    <div className="absolute -bottom-8 left-0 right-0 z-40">
                        <p className="text-[10px] text-red-600 bg-red-50 px-2 py-1 rounded text-center truncate">
                            {error}
                        </p>
                    </div>
                )}
            </div>

            <ImageCropModal
                isOpen={Boolean(selectedImage)}
                imageSrc={selectedImage}
                aspect={3 / 4}
                title="Edit profile photo"
                subtitle="Recommended 400 x 550px. Final size 400 x 550px."
                targetWidth={400}
                targetHeight={550}
                maxZoom={4}
                outputType="image/webp"
                quality={0.9}
                roundedPreview
                onCancel={handleCropCancel}
                onSave={handleCropSave}
            />
        </>
    );
}

