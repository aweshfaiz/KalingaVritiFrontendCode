'use client';

import { Upload } from 'lucide-react';
import { useState } from 'react';

interface UploadBoxProps {
  label: string;
  name: string;
  required?: boolean;
  onFileChange: (file: File | null) => void;
  onUploadStatus?: (status: 'idle' | 'uploading' | 'success' | 'error') => void;
}

export default function UploadBox({
  label,
  name,
  required,
  onFileChange,
  onUploadStatus,
}: UploadBoxProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    if (!['image/png', 'image/jpeg'].includes(file.type)) {
      alert('Only PNG/JPG allowed');
      onUploadStatus?.('error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Max size 5MB');
      onUploadStatus?.('error');
      return;
    }

    setPreview(URL.createObjectURL(file));
    onUploadStatus?.('idle');
    onFileChange(file);
  };

  return (
    <div>
      <label className="text-sm font-medium text-gray-700 block mb-1">
        {label} {required && <span className="text-orange-500">*</span>}
      </label>

      <label
        htmlFor={name}
        className="border-2 border-dashed rounded-xl p-8 text-center block cursor-pointer text-gray-500 bg-white hover:bg-gray-50 transition"
      >
        {preview ? (
          <img src={preview} className="h-28 mx-auto object-contain" alt="" />
        ) : (
          <>
            <Upload className="mx-auto mb-2 text-gray-400" size={22} />
            Upload an image to represent this showcase
            <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
          </>
        )}
      </label>

      <input
        id={name}
        type="file"
        name={name}
        accept="image/png, image/jpeg"
        required={required}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
