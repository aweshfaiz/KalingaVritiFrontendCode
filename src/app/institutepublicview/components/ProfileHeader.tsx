"use client";

import { useRouter } from "next/navigation";
import {
  Bell,
  MapPin,
  Users,
  UserPlus,
  MessageCircle,
  Share2,
} from "lucide-react";

export default function ProfileHeader() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/showcasepublicview/network")}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition"
    >
      {/* COVER */}
      <div className="h-32 sm:h-40 md:h-44 bg-gradient-to-r from-[#2a0000] via-[#5b0a0a] to-[#7a0f12]" />

      <div className="px-4 sm:px-6 md:px-10 pb-6">
        {/* AVATAR */}
        <div className="-mt-16 mb-4">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#4b0000] border-[5px] border-white shadow-md" />
        </div>

        {/* NAME + BELL */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
              ABC Event Company
            </h2>
            <p className="text-gray-500 text-sm sm:text-[15px] mt-1">
              Preserving tradition through movement and expression
            </p>
          </div>

          <Bell
            size={20}
            className="text-gray-500 self-start sm:mt-2"
          />
        </div>

        {/* STATS */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-gray-400 text-sm">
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

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button className="flex items-center gap-2 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm">
            <UserPlus size={16} />
            Follow
          </button>

          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm">
            <MessageCircle size={16} />
            Message
          </button>

          <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg text-sm">
            <Share2 size={16} />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
