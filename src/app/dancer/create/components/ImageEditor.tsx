'use client';

import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Area } from 'react-easy-crop';
import { GripHorizontal, Minus, Plus, RotateCw, X, Check, Loader2 } from 'lucide-react';
import getCroppedImg from './canvasUtils';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

interface ImageEditorProps {
    imageSrc: string;
    onSave: (file: File) => void;
    onCancel: () => void;
}

const ASPECT_RATIOS = [
    { label: '1:1', value: 1 / 1 },
    { label: '4:5', value: 4 / 5 },
    { label: '16:9', value: 16 / 9 },
    { label: 'Free', value: undefined }, // Free form
];

export default function ImageEditor({ imageSrc, onSave, onCancel }: ImageEditorProps) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [aspect, setAspect] = useState<number | undefined>(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleSave = async () => {
        if (!croppedAreaPixels) return;
        setIsSaving(true);
        try {
            const blob = await getCroppedImg(imageSrc, croppedAreaPixels, rotation);
            if (blob) {
                const file = new File([blob], 'edited-image.jpg', { type: 'image/jpeg' });
                onSave(file);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsSaving(false);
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
                <span className="text-white font-medium">Edit Photo</span>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="p-2 text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2"
                >
                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Check className="w-6 h-6" />}
                </button>
            </div>

            {/* Cropper Area */}
            <div className="flex-1 relative bg-black">
                <Cropper
                    image={imageSrc}
                    crop={crop}
                    zoom={zoom}
                    rotation={rotation}
                    aspect={aspect}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                    onRotationChange={setRotation}
                    classes={{
                        containerClassName: "bg-black",
                        mediaClassName: "",
                        cropAreaClassName: "border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.7)]"
                    }}
                />
            </div>

            {/* Controls */}
            <div className="bg-zinc-900 border-t border-zinc-800 px-6 py-8 pb-12 space-y-6">

                {/* Aspect Ratio Selector */}
                <div className="flex justify-center gap-4">
                    {ASPECT_RATIOS.map((ratio) => (
                        <button
                            key={ratio.label}
                            onClick={() => setAspect(ratio.value)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${aspect === ratio.value
                                ? 'bg-white text-black'
                                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                                }`}
                        >
                            {ratio.label}
                        </button>
                    ))}
                </div>

                {/* Sliders */}
                <div className="space-y-6 max-w-md mx-auto">
                    {/* Zoom */}
                    <div className="flex items-center gap-4">
                        <Minus className="w-4 h-4 text-zinc-500" />
                        <div className="flex-1">
                            <Slider
                                min={1}
                                max={3}
                                step={0.1}
                                value={zoom}
                                onChange={(val) => setZoom(val as number)}
                                trackStyle={{ backgroundColor: '#3b82f6' }}
                                handleStyle={{ borderColor: '#3b82f6', backgroundColor: '#3b82f6', opacity: 1 }}
                                railStyle={{ backgroundColor: '#3f3f46' }}
                            />
                        </div>
                        <Plus className="w-4 h-4 text-zinc-500" />
                    </div>

                    {/* Rotation */}
                    <div className="flex items-center gap-4">
                        <RotateCw className="w-4 h-4 text-zinc-500" />
                        <div className="flex-1">
                            <Slider
                                min={0}
                                max={360}
                                step={1}
                                value={rotation}
                                onChange={(val) => setRotation(val as number)}
                                trackStyle={{ backgroundColor: '#3b82f6' }}
                                handleStyle={{ borderColor: '#3b82f6', backgroundColor: '#3b82f6', opacity: 1 }}
                                railStyle={{ backgroundColor: '#3f3f46' }}
                            />
                        </div>
                        <span className="text-xs text-zinc-500 w-8 text-right">{rotation}°</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
