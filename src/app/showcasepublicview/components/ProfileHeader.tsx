"use client";

import { useRouter } from "next/navigation";
import { Bell, MapPin, Users, UserPlus, MessageCircle, Share2 } from "lucide-react";

export default function ProfileHeader() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/showcasepublicview/network")}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition"
    >
      {/* COVER */}
      <div className="h-44 bg-gradient-to-r from-[#2a0000] via-[#5b0a0a] to-[#7a0f12] rounded-t-2xl" />

      <div className="px-10 pb-6">
        {/* AVATAR */}
        <div className="-mt-16 mb-4">
          <div className="w-32 h-32 rounded-full bg-[#4b0000] border-[6px] border-white shadow-md" />
        </div>

        {/* NAME + TAGLINE */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-[26px] font-semibold text-gray-900">
              Ananya Das
            </h2>
            <p className="text-gray-500 text-[15px] mt-1">
              Preserving tradition through movement and expression
            </p>
          </div>

          <Bell size={20} className="text-gray-500 mt-2" />
        </div>

        {/* STATS + BUTTONS */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-8 text-gray-400 text-[14px]">
            <span>2,845 followers</span>

            <span className="flex items-center gap-1.5">
              <MapPin size={14} />
              Bhubaneswar, Odisha
            </span>

            <span className="flex items-center gap-1.5">
              <Users size={14} />
              2–10 members
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2.5 rounded-lg text-[14px] font-medium shadow-sm">
              <UserPlus size={16} />
              Follow
            </button>

            <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg text-[14px]">
              <MessageCircle size={16} />
              Message
            </button>

            <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg text-[14px]">
              <Share2 size={16} />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
