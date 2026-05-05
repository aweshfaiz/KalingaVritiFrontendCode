// // // src/app/Institution_Module/components/Header.tsx
// // import React from 'react';
// // import { Share2, PenLine, Globe, Eye } from 'lucide-react';

// // export default function Header() {
// //     return (
// //         <header className="relative">
// //             {/* Part 1: Dark Maroon Gradient Banner */}
// //             <div className="h-24 sm:h-28 md:h-36 w-full bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E]"></div>

// //             {/* Part 2: White Profile Info Section */}
// //             <div className="bg-white pb-4 sm:pb-6">
// //                 <div className="px-4 sm:px-6 md:px-8 relative">
// //                     {/* Profile Circle - Overlapping */}
// //                     <div className="absolute -top-12 sm:-top-14 md:-top-16 left-4 sm:left-6 md:left-8">
// //                         <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border-4 border-white bg-[#4A0E0E] shadow-lg"></div>
// //                     </div>

// //                     {/* Action Buttons - Right aligned */}
// //                     <div className="flex justify-end pt-3 sm:pt-4 gap-2 sm:gap-3 flex-wrap">
// //                         <button className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
// //                             <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
// //                             <span>Share</span>
// //                         </button>
// //                         {/* <button className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
// //                             <Eye className="w-4 h-4" />
// //                             <span>View as Public</span>
// //                         </button> */}
// //                         <button className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
// //                             <PenLine className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
// //                             <span>Edit Page</span>
// //                         </button>
// //                     </div>

// //                     {/* Profile Info */}
// //                     <div className="    pb-2">
// //                         <h1 className="text-lg sm:text-2xl   text-gray-900">Organisation/Company Name</h1>
// //                         <p className="text-xs sm:text-sm text-gray-500 mt-1">Short Description</p>
// //                         <div className="flex items-center space-x-1 text-xs sm:text-sm text-red-600 mt-1.5 sm:mt-2 font-medium">
// //                             <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
// //                             <span>www.nrityautsav.org</span>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>
// //         </header>
// //     );
// // }


// // src/features/organization/components/Header.tsx

// import { Share2, PenLine, Globe } from 'lucide-react';

// interface HeaderProps {
//   org: {
//     id: string;
//     slug: string;
//     name: string;
//     description?: string | null;
//     website?: string | null;
//     logo_url?: string | null;
//     cover_url?: string | null;
//   };
// }

// export default function Header({ org }: HeaderProps) {
//   return (
//     <header className="relative">
//       {/* Cover Banner */}
//       <div className="h-24 sm:h-28 md:h-36 w-full bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E]">
//         {org.cover_url && (
//           <img
//             src={org.cover_url}
//             alt=""
//             className="w-full h-full object-cover"
//           />
//         )}
//       </div>

//       {/* White Profile Section */}
//       <div className="bg-white pb-4 sm:pb-6">
//         <div className="px-4 sm:px-6 md:px-8 relative">

//           {/* Logo */}
//           <div className="absolute -top-12 sm:-top-14 md:-top-16 left-4 sm:left-6 md:left-8">
//             <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border-4 border-white bg-[#4A0E0E] shadow-lg overflow-hidden flex items-center justify-center text-white text-xl font-bold">
//               {org.logo_url ? (
//                 <img
//                   src={org.logo_url}
//                   alt={org.name}
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 org.name.slice(0, 2).toUpperCase()
//               )}
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex justify-end pt-3 sm:pt-4 gap-2 sm:gap-3 flex-wrap">
//             <button className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
//               <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
//               <span>Share</span>
//             </button>

//             <a
//               href={`/o/${org.slug}-${org.id}/settings`}
//               className="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white border border-gray-200 rounded-full text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
//             >
//               <PenLine className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
//               <span>Edit Page</span>
//             </a>
//           </div>

//           {/* Org Info */}
//           <div className="pb-2">
//             <h1 className="text-lg sm:text-2xl text-gray-900">
//               {org.name}
//             </h1>

//             {org.description && (
//               <p className="text-xs sm:text-sm text-gray-500 mt-1">
//                 {org.description}
//               </p>
//             )}

//             {org.website && (
//               <div className="flex items-center space-x-1 text-xs sm:text-sm text-red-600 mt-1.5 sm:mt-2 font-medium">
//                 <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
//                 <a
//                   href={org.website}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:underline"
//                 >
//                   {org.website}
//                 </a>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </header>
//   );
// }
'use client';

import { useRef, useState } from 'react';
import { Share2, PenLine, Globe, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import {  useEffect } from 'react';
interface HeaderProps {
  org: {
    id: string;
    slug: string;
    name: string;
    description?: string | null;
    website?: string | null;
    logo_url?: string | null;
    cover_url?: string | null;
  };
  currentUserId?: string;
  canEdit?: boolean;
}

export default function Header({ org, currentUserId, canEdit }: HeaderProps) {
  const supabase = createClient();
  const router = useRouter();

  const logoInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);
   // ==============================
  // CHECK IF USER CAN EDIT
  // ==============================

  const [canEditState, setCanEditState] = useState<boolean>(false);

 useEffect(() => {
  if (canEdit !== undefined || !currentUserId) return;

  const checkPermission = async () => {
    const { data, error } = await supabase
      .from('memberships')
      .select('role')
      .eq('org_id', org.id)
      .eq('user_id', currentUserId)
      .single();

    if (error) {
      console.log("Permission error:", error);
      return;
    }

    if (data && (data.role === 'owner' || data.role === 'admin')) {
      setCanEditState(true);
    }
  };

  checkPermission();
}, [canEdit, currentUserId, org.id]);

  // ==============================
  // UPLOAD FUNCTION
  // ==============================

  const uploadImage = async (
    file: File,
    type: 'logo' | 'cover'
  ) => {
    try {
      if (!(canEdit ?? canEditState)) return;

      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('Max file size is 5MB.');
        return;
      }

      setUploading(true);
const { data: { user } } = await supabase.auth.getUser();

if (!user) {
  alert('Not authenticated');
  return;
}
      // const fileName = `${type}-${org.id}-${Date.now()}`;
const fileName = `${user.id}/${type}-${org.id}-${Date.now()}`;
      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, {
          upsert: true,
        });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      const imageUrl = data.publicUrl;

      // Update organization
      const { error: updateError } = await supabase
        .from('organizations')
        .update({
          [type === 'logo' ? 'logo_url' : 'cover_url']: imageUrl,
        })
        .eq('id', org.id);

      if (updateError) throw updateError;

      router.refresh();
    } catch (err: any) {
  console.error("FULL ERROR:", err);
  alert(err?.message || 'Upload failed');
} finally {
      setUploading(false);
    }
  };

  return (
    <header className="relative">

      {/* ================= COVER ================= */}

      <div
        className={`h-24 sm:h-28 md:h-36 w-full bg-gradient-to-b from-[#4A0E0E] to-[#8B1E1E] relative ${
          (canEdit ?? canEditState) ? 'cursor-pointer group' : ''
        }`}
        onClick={() => (canEdit ?? canEditState) && coverInputRef.current?.click()}
      >
        {org.cover_url && (
          <img
            src={org.cover_url}
            className="w-full h-full object-cover"
            alt=""
          />
        )}

        {(canEdit ?? canEditState) && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center text-white text-sm opacity-0 group-hover:opacity-100">
            {uploading ? <Loader2 className="animate-spin" /> : 'Change Cover'}
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          ref={coverInputRef}
          className="hidden"
          onChange={(e) =>
            e.target.files && uploadImage(e.target.files[0], 'cover')
          }
        />
      </div>

      {/* ================= PROFILE SECTION ================= */}

      <div className="bg-white pb-4 sm:pb-6">
        <div className="px-4 sm:px-6 md:px-8 relative">

          {/* ================= LOGO ================= */}

          <div
            className={`absolute -top-12 sm:-top-14 md:-top-16 left-4 sm:left-6 md:left-8 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border-4 border-white bg-[#4A0E0E] shadow-lg overflow-hidden flex items-center justify-center text-white text-xl font-bold ${
              (canEdit ?? canEditState) ? 'cursor-pointer group' : ''
            }`}
            onClick={() => (canEdit ?? canEditState) && logoInputRef.current?.click()}
          >
            {org.logo_url ? (
              <img
                src={org.logo_url}
                className="w-full h-full object-cover"
                alt={org.name}
              />
            ) : (
              org.name.slice(0, 2).toUpperCase()
            )}

            {(canEdit ?? canEditState) && uploading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Loader2 className="animate-spin text-white" />
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              ref={logoInputRef}
              className="hidden"
              onChange={(e) =>
                e.target.files && uploadImage(e.target.files[0], 'logo')
              }
            />
          </div>

          {/* ================= ACTION BUTTONS ================= */}

          <div className="flex justify-end pt-3 sm:pt-4 gap-2 sm:gap-3 flex-wrap">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            {(canEdit ?? canEditState) && (
              <a
                href={`/o/${org.slug}-${org.id}/settings`}
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
              >
                <PenLine className="w-4 h-4" />
                <span>Edit Page</span>
              </a>
            )}
          </div>

          {/* ================= INFO ================= */}

          <div className="pb-2">
            <h1 className="text-lg sm:text-2xl text-gray-900">
              {org.name}
            </h1>

            {org.description && (
              <p className="text-sm text-gray-500 mt-1">
                {org.description}
              </p>
            )}

            {org.website && (
              <div className="flex items-center space-x-1 text-sm text-red-600 mt-2 font-medium">
                <Globe className="w-4 h-4" />
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {org.website}
                </a>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}

