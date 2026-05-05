"use client";

import { useState } from "react";
import Link from "next/link";
import PostPreviewGrid from "../components/PostPreviewGrid";

type FeedType = "photos" | "videos" | "thoughts";

export default function PostSection() {
  const [subTab, setSubTab] = useState<FeedType>("photos");

  return (
    <div className="bg-white rounded-xl shadow p-5">
      {/* HEADER ROW */}
      <div className="flex justify-between items-center mb-4">
        {/* SUB TABS */}
        <div className="flex gap-3">
          {(["photos", "videos", "thoughts"] as FeedType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setSubTab(tab)}
              className={`px-3 py-1 rounded-md text-sm capitalize transition ${
                subTab === tab
                  ? "bg-[#7a0f12] text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* VIEW MORE BUTTON */}
        <Link
          href={`/organisationpublicview/post/${subTab}`}
          className="text-sm font-medium text-[#7a0f12] hover:underline"
        >
          View More →
        </Link>
      </div>

      {/* GRID PREVIEW */}
      <PostPreviewGrid type={subTab} />
    </div>
  );
}
