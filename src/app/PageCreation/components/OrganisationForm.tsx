'use client';

import { useState, useEffect, useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import UploadBox from './UploadBox';
import { createOrganizationAction, type CreateOrgFormState } from '@/lib/actions/organizations';
import { createClient } from '@/lib/supabase/client';

const ORG_TYPES = [
  { value: 'institution', label: 'Institution' },
  { value: 'Event organiser', label: 'Event Organiser' },
  { value: 'NGO', label: 'NGO' },
  { value: 'production house', label: 'Production House' },
] as const;
const ORG_SIZES = [
  '0-1 employees',
  '2-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-500 employees',
  '501-1,000 employees',
  '1,001-5,000 employees',
  '5,001-10,000 employees',
  '10,000+ employees',
] as const;

export default function OrganizationForm() {
  const router = useRouter();
  const supabase = createClient();
  const [state, formAction, isPending] = useActionState(
    createOrganizationAction,
    null
  );

  // Form state for live preview
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [logoStatus, setLogoStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [coverStatus, setCoverStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  // Auto-generate slug from name
  useEffect(() => {
    const generated = name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 50);
    setSlug(generated);
  }, [name]);

  // Redirect on success
  useEffect(() => {
    if (state?.success && state.orgSlug) {
      router.push(`/o/${state.orgSlug}`);
    }
  }, [state, router]);

  const uploadImage = async (
    file: File,
    folder: 'logos' | 'covers',
    setStatus: (status: 'idle' | 'uploading' | 'success' | 'error') => void
  ) => {
    setStatus('uploading');

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setStatus('error');
      throw new Error('Not authenticated');
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `${user.id}/${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      setStatus('error');
      throw new Error('Upload failed');
    }

    const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
    setStatus('success');
    return data.publicUrl;
  };

  return (
    <div className="bg-[#f9f4ee] min-h-screen py-14 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

        {/* LEFT FORM */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Create Your Page
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Fill in the essential details. You can edit everything later.
            </p>
          </div>

          <form
            action={async (formData) => {
              try {
                if (!logoFile || !coverFile) {
                  alert('Please upload logo and cover image');
                  return;
                }

                const [uploadedLogo, uploadedCover] = await Promise.all([
                  uploadImage(logoFile, 'logos', setLogoStatus),
                  uploadImage(coverFile, 'covers', setCoverStatus),
                ]);

                formData.set('logoUrl', uploadedLogo);
                formData.set('coverUrl', uploadedCover);

                formAction(formData);
              } catch (error) {
                console.error(error);
                alert('Failed to upload images');
              }
            }}
            className="space-y-5"
          >
            {/* Global Error */}
            {state?.error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <p className="text-sm text-red-700">{state.error}</p>
              </div>
            )}

            {/* Success Message (brief before redirect) */}
            {state?.success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                <p className="text-sm text-green-700">Organization created! Redirecting...</p>
              </div>
            )}

            {/* Organization Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Organization Name <span className="text-orange-500">*</span>
              </label>
              <input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors placeholder:text-gray-400"
                placeholder="Enter organization name"
                required
                maxLength={100}
              />
              <FieldError errors={state?.fieldErrors?.name} />
            </div>

            {/* Public Page URL (Slug) */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Public Page URL <span className="text-orange-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">kalingavriti.com/o/</span>
                <input
                  name="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="border-2 rounded-lg border-gray-200 px-3 py-3 flex-1 text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors placeholder:text-gray-400"
                  placeholder="your-org-url"
                  required
                  maxLength={50}
                  pattern="^[a-z0-9\-]+$"
                />
              </div>
              <FieldError errors={state?.fieldErrors?.slug} />
            </div>

            {/* Organization Type */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Organization Type <span className="text-orange-500">*</span>
              </label>
              <select
                name="type"
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors"
                required
                defaultValue=""
              >
                <option value="" disabled>Select type...</option>
                {ORG_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
              <FieldError errors={state?.fieldErrors?.type} />
            </div>
            {/* Organization Size */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Organization Size <span className="text-orange-500">*</span>
              </label>
              <select
                name="size"
                required
                defaultValue=""
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors"
              >
                <option value="" disabled>
                  Select size
                </option>
                {ORG_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <FieldError errors={state?.fieldErrors?.size} />
            </div>

            {/* Website */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Website
              </label>
              <input
                name="website"
                type="url"
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors placeholder:text-gray-400"
                placeholder="https://your-website.com"
              />
              <FieldError errors={state?.fieldErrors?.website} />
            </div>

            {/* Tagline */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                TagLine
              </label>
              <textarea
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-amber-400 focus:outline-none transition-colors resize-none placeholder:text-gray-400"
                placeholder="Briefly describe what you do..."
                rows={3}
                maxLength={1000}
              />
            </div>

            {/* Confirmation Checkbox */}
            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="accent-[#b87400] mt-1"
                required
              />
              <p className="text-sm text-gray-600">
                I confirm that I am authorized to create and manage this page on behalf of this organization.
              </p>
            </div>

            {/* Logo upload */}
            <UploadBox
              label="Logo"
              name="logo"
              required
              onFileChange={setLogoFile}
              onUploadStatus={setLogoStatus}
            />

            <UploadBox
              label="Cover image"
              name="cover"
              required
              onFileChange={setCoverFile}
              onUploadStatus={setCoverStatus}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={
                isPending ||
                !confirmed ||
                logoStatus === 'uploading' ||
                coverStatus === 'uploading'
              }
              className="w-full bg-gradient-to-r from-[#b87400] to-[#d89a1c] text-white py-3 rounded-xl shadow-md hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-opacity"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Page'
              )}
            </button>
          </form>
        </div>

        {/* RIGHT PREVIEW */}
        <div className="flex justify-center h-full items-start mt-10 md:mt-0">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md sticky top-8">
            <h3 className="text-sm font-semibold text-gray-600 mb-4">
              Live Preview
            </h3>

            <div className="border border-gray-100 rounded-xl p-8 text-center">
              <div className="w-24 h-24 bg-[#b87400] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <Building2 size={42} />
              </div>

              <h4 className="font-semibold mt-4 text-gray-900">
                {name || 'Your Organization'}
              </h4>
              <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                {description || 'Your organization description will appear here'}
              </p>

              {slug && (
                <p className="text-xs text-amber-600 mt-2">
                  kalingavriti.com/o/{slug}
                </p>
              )}

              <div className="flex justify-center gap-12 text-xs text-gray-500 mt-6">
                <Stat label="Posts" />
                <Stat label="Followers" />
                <Stat label="Following" />
              </div>
            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
              This is how your page will appear
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p className="text-xs text-red-500 mt-1">{errors[0]}</p>
  );
}

function Stat({ label }: { label: string }) {
  return (
    <div>
      <div className="text-gray-900 font-semibold">0</div>
      {label}
    </div>
  );
}

