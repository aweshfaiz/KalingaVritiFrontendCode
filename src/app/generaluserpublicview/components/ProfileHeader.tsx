// "use client";

// import { useRouter } from "next/navigation";
// import {
//   Bell,
//   MapPin,
//   Users,
//   UserPlus,
//   MessageCircle,
//   Share2,
// } from "lucide-react";

// export default function ProfileHeader() {
//   const router = useRouter();

//   return (
//     <div
//       onClick={() => router.push("/showcasepublicview/network")}
//       className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition"
//     >
//       {/* COVER */}
//       <div className="h-32 sm:h-40 md:h-44 bg-gradient-to-r from-[#2a0000] via-[#5b0a0a] to-[#7a0f12]" />

//       <div className="px-4 sm:px-6 md:px-10 pb-6">
//         {/* AVATAR */}
//         <div className="-mt-16 mb-4">
//           <div className="w-28 h-36 sm:w-32 sm:h-36   bg-[#4b0000] border-[5px] border-white shadow-md" />
//         </div>

//         {/* NAME + BELL */}
//         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
//           <div>
//             <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
//               Ananya Das
//             </h2>
//             <p className="text-gray-500 text-sm sm:text-[15px] mt-1">
// Odissi Dancer & Instructor            </p>
//           </div>

//           <Bell
//             size={20}
//             className="text-gray-500 self-start sm:mt-2"
//           />
//         </div>

//         {/* STATS */}
//         <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-gray-400 text-sm">
//           <span>2,845 followers</span>

//           <span className="flex items-center gap-1.5">
//             <MapPin size={14} />
//             Bhubaneswar, Odisha
//           </span>

          
//         </div>

//         {/* ACTION BUTTONS */}
//         <div className="flex flex-wrap gap-3 mt-6">
//           <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm">
//             <UserPlus size={16} />
//             Connect
//           </button>

//           <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm">
//             <MessageCircle size={16} />
//             Message
//           </button>

//           <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm">
//             <Share2 size={16} />
//             Share
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import Image from "next/image";
import {
  Bell,
  MapPin,
  Users,
  UserPlus,
  MessageCircle,
  Share2,
} from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  designation: string;
  location?: string;
  followersCount?: number;
  coverUrl?: string;
  avatarUrl?: string;
  isOwner?: boolean;
}

export default function ProfileHeader({
  name,
  designation,
  location,
  followersCount = 0,
  coverUrl,
  avatarUrl,
  isOwner = false,
}: ProfileHeaderProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      
      {/* COVER IMAGE */}
      <div className="relative w-full aspect-[4/1]">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt="Cover"
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-[#2a0000] via-[#5b0a0a] to-[#7a0f12]" />
        )}
      </div>

      <div className="px-6 md:px-10 pb-6 relative">

        {/* AVATAR */}
        <div className="-mt-16 mb-4">
          <div className="relative w-32 h-40 rounded-xl overflow-hidden border-[5px] border-white shadow-lg bg-gray-200">
            {avatarUrl && (
              <Image
                src={avatarUrl}
                alt="Avatar"
                fill
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* NAME + BELL */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              {name}
            </h2>

            <p className="text-gray-500 mt-1">
              {designation}
            </p>

            <div className="flex items-center gap-5 text-gray-500 text-sm mt-3">
              {location && (
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {location}
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <Users size={14} />
                {followersCount.toLocaleString()} Followers
              </div>
            </div>
          </div>

          {!isOwner && (
            <Bell size={20} className="text-gray-500 mt-2 cursor-pointer" />
          )}
        </div>

        {/* ACTION BUTTONS */}
        {!isOwner && (
          <div className="flex gap-4 mt-6 flex-wrap">

            <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2.5 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition">
              <UserPlus size={16} />
              Connect
            </button>

            <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2.5 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition">
              <MessageCircle size={16} />
              Message
            </button>

            <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2.5 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition">
              <Share2 size={16} />
              Share
            </button>

          </div>
        )}
      </div>
    </div>
  );
}
