// 'use client';

// import { useState } from 'react';
// import {
//   Image as ImageIcon,
//   Video,
//   FileText,
//   Megaphone,
//   Send,
//   X,
//   Heart,
//   MessageCircle,
//   Share2,
//   Play,
// } from 'lucide-react';

// export default function PostsPage({
//   params,
// }: {
//   params: { slug: string };
// }) {

//   const [activePostType, setActivePostType] = useState<
//     null | 'photo' | 'video' | 'update' | 'announcement'
//   >(null);
// const orgId = params.slug.slice(-36);

//   return (
//     <div className="px-8 py-8 space-y-10">

//       {/* ================= CREATE / FORM AREA ================= */}
//       <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">

//         {/* ---------- CREATE POST BUTTONS ---------- */}
//         {!activePostType && (
//           <>
//             <h4 className="text-xs font-semibold text-gray-600 mb-4">
//               Create a Post
//             </h4>

//             <div className="grid grid-cols-4  gap-3">
//               <CreateBtn  
//                 icon={<ImageIcon className="w-8 h-8 text-red-500" />}
//                 label="Photo"
//                 onClick={() => setActivePostType('photo')}
//               />
//               <CreateBtn
//                 icon={<Video className="w-8 h-8 text-green-500" />}
//                 label="Video"
//                 onClick={() => setActivePostType('video')}
//               />
//               <CreateBtn
//                 icon={<FileText className="w-8 h-8 text-yellow-500" />}
//                 label="Update"
//                 onClick={() => setActivePostType('update')}
//               />
//               <CreateBtn
//                 icon={<Megaphone className="w-8 h-8 text-purple-500" />}
//                 label="Announcement"
//                 onClick={() => setActivePostType('announcement')}
//               />
//             </div>
//           </>
//         )}

//         {/* ---------- FORM AREA (INLINE) ---------- */}
//         {activePostType && (
//           <PostForm
//   type={activePostType}
//   orgId={orgId} // later pass real orgId
//   onCancel={() => setActivePostType(null)}
// />

//         )}
//       </div>

//       {/* ================= FEED (STATIC DEMO) ================= */}
//       {!activePostType && (
//         <>
//           <Section title="Photos" grid="grid-cols-4">
//             {[1, 2, 3, 4].map((i) => (
//               <PhotoCard key={i} />
//             ))}
//           </Section>

//           <Section title="Videos" grid="grid-cols-3">
//             <VideoCard title="Festival Highlights" duration="3:45" />
//             <VideoCard title="Artist Showcase" duration="2:10" />
//             <VideoCard title="Behind the Scenes" duration="2:15" />
//           </Section>

//           <Section title="Updates" grid="grid-cols-5">
//             <TextPost text="Registration is now open for our annual classical dance festival." />
//             <TextPost text="Padma Shri Ananya Mohanty announced as chief guest." />
//             <TextPost text="Venue confirmed: Rabindra Mandap, Bhubaneswar." />
//           </Section>

//           <Section title="Announcements" grid="grid-cols-5">
//             <TextPost highlight text="Early bird discounts end this Friday!"  />
//             <TextPost highlight text="Artist applications extended till Jan 31." />
//           </Section>
//         </>
//       )}
//     </div>
//   );
// }

// /* ===================== INLINE FORM ===================== */

// function PostForm({
//   type,
//   orgId,   // 👈 add this
//   onCancel,
// }: {
//   type: 'photo' | 'video' | 'update' | 'announcement';
//   orgId?: string;
//   onCancel: () => void;
// }) 
//  {
//   const isMedia = type === 'photo' || type === 'video';

//   return (
//     <div className="space-y-4">

//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h3 className="text-sm font-semibold">
//           {type === 'photo' && 'Add Photo'}
//           {type === 'video' && 'Add Video'}
//           {type === 'update' && 'Write Update'}
//           {type === 'announcement' && 'Create Announcement'}
//         </h3>
//         <button onClick={onCancel} className="text-gray-400">
//           <X className="w-4 h-4" />
//         </button>
//       </div>
//      {/* 👇 ADD THIS HERE */}
//       <div className="text-xs text-gray-500">
//         Posting as: {orgId ? "Organization" : "Sipra Panda"}
//       </div>
 
//       {/* Text */}
//       <textarea
//         placeholder="What would you like to share?"
//         className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm
//                    min-h-[100px] outline-none focus:ring-0 focus:border-gray-200"
//       />

//       {/* Upload Area */}
//       {isMedia && (
//         <div
//           className="border-2 border-dashed border-gray-300 rounded-xl h-40
//                      flex flex-col items-center justify-center
//                      text-gray-400 text-xs"
//         >
//           {type === 'photo'
//             ? 'Click to upload photos'
//             : 'Click to upload video'}
//         </div>
//       )}

//       {/* Actions */}
//       <div className="flex gap-3 pt-2">
//         <button className="bg-[#8B1E1E] text-white px-6 py-2 rounded-xl text-sm flex gap-2">
//           <Send className="w-4 h-4" />
//           Publish
//         </button>
//         <button
//           onClick={onCancel}
//           className="border border-gray-200 px-6 py-2 rounded-xl text-sm"
//         >
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ===================== SMALL UI ===================== */

// function CreateBtn({
//   icon,
//   label,
//   onClick,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   onClick: () => void;
// }) {
//   return (
//     <button
//       onClick={onClick}
//       className="border-2 border-gray-300 rounded-xl py-8 text-xs flex flex-col items-center gap-1 hover:bg-gray-50"
//     >
//       {icon}
//       {label}
//     </button>
//   );
// }

// function Section({
//   title,
//   grid,
//   children,
// }: {
//   title: string;
//   grid: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div>
//       <div className="flex justify-between items-center mb-4">
//         <h3 className="text-sm font-semibold">{title}</h3>
//         <button className="text-xs text-red-600">View More</button>
//       </div>
//       <div className={`grid ${grid} gap-4`}>{children}</div>
//     </div>
//   );
// }

// function PhotoCard() {
//   return (
//     <div className="border-2 border-gray-100 rounded-xl overflow-hidden">
//       <div className="bg-gray-300 h-40" />
//       <PostActions />
//     </div>
//   );
// }

// function VideoCard({ title, duration }: { title: string; duration: string }) {
//   return (
//     <div className="border-2 border-gray-100 rounded-xl overflow-hidden">
//       <div className="bg-gray-400 h-40 flex items-center justify-center">
//         <Play className="w-8 h-8 text-white" />
//       </div>
//       <div className="p-3 text-xs">
//         <p className="font-medium">{title}</p>
//         <p className="text-gray-500">{duration}</p>
//       </div>
//       <PostActions />
//     </div>
//   );
// }

// function TextPost({
//   text,
//   highlight,
// }: {
//   text: string;
//   highlight?: boolean;
// }) {
//   return (
//     <div
//       className={`rounded-xl p-4 text-xs h-28 w-56 bg-white border border-gray-200
//         ${highlight ? 'border-l-4 border-l-red-800' : ''}`}
//     >
//       <p className="mb-8">{text}</p>
//       <PostActions />
//     </div>
//   );
// }


// function PostActions() {
//   return (
//     <div className="flex gap-4 text-[11px] text-gray-400 border-t p-2">
//       <span className="flex gap-1">
//         <Heart className="w-3 h-3" /> 124
//       </span>
//       <span className="flex gap-1">
//         <MessageCircle className="w-3 h-3" /> 24
//       </span>
//       <span className="flex gap-1">
//         <Share2 className="w-3 h-3" /> 12
//       </span>
//     </div>
//   );
// }



import { notFound } from 'next/navigation';
import { parseOrgSlug } from '@/lib/utils/routing';
import { getOrganization, getOrganizationBySlug } from '@/lib/services/organizations';
import PostsClient from './PostsClient';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;

  if (!resolvedParams?.slug) {
    notFound();
  }

  const parsed = parseOrgSlug(resolvedParams.slug);
  if (!parsed) {
    notFound();
  }

  let org = null;

  if (parsed.id) {
    org = await getOrganization(parsed.id);
  }

  if (!org && parsed.slug) {
    org = await getOrganizationBySlug(parsed.slug);
  }

  if (!org) {
    notFound();
  }

  return <PostsClient orgId={org.id} />;
}

// export default function Test() {
//   return <div>POSTS ROUTE WORKING</div>;
// }

