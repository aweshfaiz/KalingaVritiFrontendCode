'use client';

import { useState, useEffect, useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { UserSquare2, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { createOrganizationAction, type CreateOrgFormState } from '@/lib/actions/organizations';

export default function ShowcaseForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    createOrganizationAction,
    null
  );

  // Form state for live preview
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [confirmed, setConfirmed] = useState(false);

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

  return (
    <div className="bg-[#f9f4ee] min-h-screen py-14 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

        {/* LEFT FORM */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Create Your Showcase Page
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Highlight your individual artistry and performances. You can edit everything later.
            </p>
          </div>

          <form action={formAction} className="space-y-5">
            {/* Hidden type field - preset to production house for showcase/personal brand */}
            <input type="hidden" name="type" value="production house" />

            {/* Global Error */}
            {state?.error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <p className="text-sm text-red-700">{state.error}</p>
              </div>
            )}

            {/* Success Message */}
            {state?.success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                <p className="text-sm text-green-700">Showcase page created! Redirecting...</p>
              </div>
            )}

            {/* Showcase Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Showcase Name <span className="text-red-500">*</span>
              </label>
              <input
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-red-400 focus:outline-none transition-colors placeholder:text-gray-400"
                placeholder="Enter showcase or project name"
                required
                maxLength={100}
              />
              <FieldError errors={state?.fieldErrors?.name} />
            </div>

            {/* Public Page URL (Slug) */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Public Page URL <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">kalingavriti.com/o/</span>
                <input
                  name="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="border-2 rounded-lg border-gray-200 px-3 py-3 flex-1 text-gray-900 bg-white focus:border-red-400 focus:outline-none transition-colors placeholder:text-gray-400"
                  placeholder="your-showcase-url"
                  required
                  maxLength={50}
                  pattern="^[a-z0-9-]+$"
                />
              </div>
              <FieldError errors={state?.fieldErrors?.slug} />
            </div>

            {/* Website / External Link */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Website / External Link
              </label>
              <input
                name="website"
                type="url"
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-red-400 focus:outline-none transition-colors placeholder:text-gray-400"
                placeholder="https://your-website.com"
              />
              <FieldError errors={state?.fieldErrors?.website} />
            </div>

            {/* Location */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Location
              </label>
              <input
                name="location"
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-red-400 focus:outline-none transition-colors placeholder:text-gray-400"
                placeholder="City, State, Country"
                maxLength={200}
              />
            </div>

            {/* Short Description */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Short Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 120))}
                className="border-2 rounded-lg border-gray-200 px-3 py-3 w-full text-gray-900 bg-white focus:border-red-400 focus:outline-none transition-colors resize-none placeholder:text-gray-400"
                placeholder="Briefly describe this showcase (max 120 characters)"
                rows={3}
                maxLength={120}
                required
              />
              <p className="text-xs text-gray-400 mt-1">{description.length}/120 characters</p>
            </div>

            {/* Confirmation Checkbox */}
            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="accent-[#8B1E1E] mt-1"
                required
              />
              <p className="text-sm text-gray-600">
                I confirm that I am authorized to create and manage this page.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending || !confirmed}
              className="w-full bg-gradient-to-r from-[#7d0f0f] to-[#a01818] text-white py-3 rounded-xl shadow-md hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-opacity"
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
              <div className="w-24 h-24 bg-[#8B1E1E] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <UserSquare2 size={42} />
              </div>

              <h4 className="font-semibold mt-4 text-gray-900">
                {name || 'Your Showcase'}
              </h4>
              <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                {description || 'Your showcase description will appear here'}
              </p>

              {slug && (
                <p className="text-xs text-[#8B1E1E] mt-2">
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
