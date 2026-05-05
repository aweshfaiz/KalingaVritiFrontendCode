'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Cropper, { Area } from 'react-easy-crop'
import { Minus, Plus, X, Check, Loader2 } from 'lucide-react'
import Slider from 'rc-slider'
import 'rc-slider/assets/index.css'
import { getCroppedImageBlob, type OutputImageType } from '@/lib/utils/imageProcessing'

interface ImageCropModalProps {
    isOpen: boolean
    imageSrc: string | null
    aspect: number
    title: string
    subtitle: string
    targetWidth: number
    targetHeight: number
    maxZoom?: number
    outputType?: OutputImageType
    quality?: number
    roundedPreview?: boolean
    onCancel: () => void
    onSave: (file: File) => void
}

export default function ImageCropModal({
    isOpen,
    imageSrc,
    aspect,
    title,
    subtitle,
    targetWidth,
    targetHeight,
    maxZoom = 3,
    outputType = 'image/webp',
    quality = 0.9,
    roundedPreview = false,
    onCancel,
    onSave
}: ImageCropModalProps) {
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1)
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
    const [isSaving, setIsSaving] = useState(false)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [isPreviewing, setIsPreviewing] = useState(false)

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl)
        }
    }, [previewUrl])

    useEffect(() => {
        if (!isOpen) {
            setCrop({ x: 0, y: 0 })
            setZoom(1)
            setCroppedAreaPixels(null)
            setIsSaving(false)
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl)
                setPreviewUrl(null)
            }
        }
    }, [isOpen, previewUrl])

    const onCropComplete = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }, [])

    useEffect(() => {
        if (!imageSrc || !croppedAreaPixels) return
        let isActive = true
        setIsPreviewing(true)
        const timer = window.setTimeout(async () => {
            try {
                const blob = await getCroppedImageBlob({
                    imageSrc,
                    pixelCrop: croppedAreaPixels,
                    targetWidth,
                    targetHeight,
                    outputType,
                    quality
                })
                if (!isActive) return
                const objectUrl = URL.createObjectURL(blob)
                setPreviewUrl((prev) => {
                    if (prev) URL.revokeObjectURL(prev)
                    return objectUrl
                })
            } catch (error) {
                console.error('[ImageCropModal] Preview update failed:', error)
            } finally {
                if (isActive) setIsPreviewing(false)
            }
        }, 250)

        return () => {
            isActive = false
            window.clearTimeout(timer)
        }
    }, [croppedAreaPixels, imageSrc, outputType, quality, targetHeight, targetWidth])

    const handleSave = async () => {
        if (!imageSrc || !croppedAreaPixels) return
        setIsSaving(true)
        try {
            const blob = await getCroppedImageBlob({
                imageSrc,
                pixelCrop: croppedAreaPixels,
                targetWidth,
                targetHeight,
                outputType,
                quality
            })
            const fileExt = outputType === 'image/webp' ? 'webp' : 'jpg'
            const file = new File([blob], `cropped-${targetWidth}x${targetHeight}.${fileExt}`, { type: outputType })
            const objectUrl = URL.createObjectURL(blob)
            setPreviewUrl((prev) => {
                if (prev) URL.revokeObjectURL(prev)
                return objectUrl
            })
            onSave(file)
        } catch (error) {
            console.error('[ImageCropModal] Failed to crop image:', error)
        } finally {
            setIsSaving(false)
        }
    }

    const previewSize = useMemo(() => {
        if (aspect >= 1) return { width: 220, height: Math.round(220 / aspect) }
        return { width: Math.round(160 * aspect), height: 160 }
    }, [aspect])

    if (!isOpen || !imageSrc) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-5xl rounded-2xl bg-white shadow-xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                        <p className="text-xs text-gray-500">{subtitle}</p>
                    </div>
                    <button
                        onClick={onCancel}
                        className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr]">
                    <div className="relative bg-black min-h-[320px] lg:min-h-[460px]">
                        <Cropper
                            image={imageSrc}
                            crop={crop}
                            zoom={zoom}
                            aspect={aspect}
                            onCropChange={setCrop}
                            onCropComplete={onCropComplete}
                            onZoomChange={setZoom}
                            classes={{
                                containerClassName: 'bg-black',
                                cropAreaClassName: 'border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.6)]'
                            }}
                            restrictPosition
                        />
                    </div>

                    <div className="p-6 flex flex-col gap-6">
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Preview</p>
                            <div className="mt-3 flex items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-4 relative">
                                {previewUrl ? (
                                    <img
                                        src={previewUrl}
                                        alt="Cropped preview"
                                        className={roundedPreview ? 'rounded-2xl object-cover' : 'rounded-lg object-cover'}
                                        style={{ width: previewSize.width, height: previewSize.height }}
                                    />
                                ) : (
                                    <div
                                        className={roundedPreview ? 'rounded-2xl bg-white shadow-inner' : 'rounded-lg bg-white shadow-inner'}
                                        style={{ width: previewSize.width, height: previewSize.height }}
                                    />
                                )}
                                {isPreviewing && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setZoom((prev) => Math.max(1, Number((prev - 0.1).toFixed(2))))}
                                    className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                                    aria-label="Zoom out"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <div className="flex-1">
                                    <Slider
                                        min={1}
                                        max={maxZoom}
                                        step={0.05}
                                        value={zoom}
                                        onChange={(val) => setZoom(val as number)}
                                        trackStyle={{ backgroundColor: '#8B1E1E' }}
                                        handleStyle={{ borderColor: '#8B1E1E', backgroundColor: '#8B1E1E', opacity: 1 }}
                                        railStyle={{ backgroundColor: '#e5e7eb' }}
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setZoom((prev) => Math.min(maxZoom, Number((prev + 0.1).toFixed(2))))}
                                    className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                                    aria-label="Zoom in"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-xs text-gray-500">
                                Drag to reposition. Use the slider to zoom for precise framing.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={onCancel}
                                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                                disabled={isSaving}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex-1 px-4 py-2.5 rounded-lg bg-[#8B1E1E] text-white text-sm font-medium hover:bg-[#7A1A1A] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                                disabled={isSaving}
                            >
                                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
