'use client';

import { useState } from 'react';
import {
  Image as ImageIcon,
  Video,
  FileText,
  Megaphone,
  Send,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { createPost } from '@/lib/actions/posts';

export default function PostsClient({ orgId }: { orgId: string }) {
  const [activePostType, setActivePostType] = useState<
    null | 'photo' | 'video' | 'update' | 'announcement'
  >(null);

  return (
    <div className="px-8 py-8 space-y-10">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        {!activePostType && (
          <>
            <h4 className="text-xs font-semibold text-gray-600 mb-4">
              Create a Post
            </h4>

            <div className="grid grid-cols-4 gap-3">
              <CreateBtn
                icon={<ImageIcon className="w-8 h-8 text-red-500" />}
                label="Photo"
                onClick={() => setActivePostType('photo')}
              />
              <CreateBtn
                icon={<Video className="w-8 h-8 text-green-500" />}
                label="Video"
                onClick={() => setActivePostType('video')}
              />
              <CreateBtn
                icon={<FileText className="w-8 h-8 text-yellow-500" />}
                label="Update"
                onClick={() => setActivePostType('update')}
              />
              <CreateBtn
                icon={<Megaphone className="w-8 h-8 text-purple-500" />}
                label="Announcement"
                onClick={() => setActivePostType('announcement')}
              />
            </div>
          </>
        )}

        {activePostType && (
          <PostForm
            type={activePostType}
            orgId={orgId}
            onCancel={() => setActivePostType(null)}
          />
        )}
      </div>
    </div>
  );
}

/* ===================== POST FORM ===================== */

function PostForm({
  type,
  orgId,
  onCancel,
}: {
  type: 'photo' | 'video' | 'update' | 'announcement';
  orgId: string;
  onCancel: () => void;
}) {
  const supabase = createClient();
  const isMedia = type === 'photo' || type === 'video';

  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);

    if (type === 'photo') {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selected);
    } else {
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content && !file) {
      alert('Please add content or media');
      return;
    }

    setLoading(true);

    let uploadedUrl: string | null = null;

    if (file) {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          alert('Not authenticated');
          return;
        }

        const fileExt = file.name.split('.').pop();
        const fileName = `post-${Date.now()}-${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('post-media')
          .upload(filePath, file);

        if (uploadError) {
          alert('Failed to upload media');
          return;
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from('post-media').getPublicUrl(filePath);

        uploadedUrl = publicUrl;
      } catch (error) {
        console.error(error);
        alert('Failed to upload media');
        return;
      }
    }

    try {
      await createPost({
        content,
        type:
          type === 'update'
            ? 'thought'
            : type === 'announcement'
            ? 'thought'
            : type,
        visibility: 'public',
        mediaUrls: uploadedUrl ? [uploadedUrl] : [],
        orgId: orgId || undefined,
      });

      setContent('');
      setFile(null);
      setPreviewUrl(null);
      onCancel();
    } catch (error) {
      console.error(error);
      alert('Failed to create post');
    } finally {
      setLoading(false);
    }
  };


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold capitalize">
          {type} Post
        </h3>
        <button type="button" onClick={onCancel}>
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      <div className="text-xs text-gray-500">
        Posting as: Organization
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What would you like to share?"
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm
                   min-h-[100px] outline-none"
      />

      {isMedia && (
        <label className="border-2 border-dashed border-gray-300 rounded-xl h-40
               flex flex-col items-center justify-center
               text-gray-400 text-xs cursor-pointer overflow-hidden">
          {previewUrl ? (
            type === 'photo' ? (
              <img
                src={previewUrl}
                alt="Preview"
                className="h-full object-contain"
              />
            ) : (
              <video
                src={previewUrl}
                controls
                className="h-full object-contain"
              />
            )
          ) : (
            <>
              {type === 'photo'
                ? 'Click to upload photo'
                : 'Click to upload video'}
            </>
          )}

          <input
            type="file"
            accept={type === 'photo' ? 'image/*' : 'video/*'}
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[#8B1E1E] text-white px-6 py-2 rounded-xl text-sm flex gap-2 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          {loading ? 'Publishing...' : 'Publish'}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="border border-gray-200 px-6 py-2 rounded-xl text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

/* ===================== CREATE BUTTON ===================== */

function CreateBtn({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="border-2 border-gray-300 rounded-xl py-8 text-xs flex flex-col items-center gap-1 hover:bg-gray-50"
    >
      {icon}
      {label}
    </button>
  );
}


