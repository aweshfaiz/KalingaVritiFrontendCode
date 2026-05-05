"use client";
import { useState } from "react";
import ImageGrid from "./ImageGrid";
import ThoughtList from "./ThoughtList";
import VideoGrid from "./VideoGrid";
export default function TabsSection() {
  const [tab, setTab] = useState("images");

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex gap-6 border-b pb-2 mb-4">
        {["images", "videos", "thoughts"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`capitalize ${
              tab === t
                ? "text-[#7a0f12] border-b-2 border-[#7a0f12]"
                : "text-gray-500"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "images" && <ImageGrid />}

      {tab === "videos" && <VideoGrid />}
      
      {tab === "thoughts" && <ThoughtList />}
    </div>
  );
}
