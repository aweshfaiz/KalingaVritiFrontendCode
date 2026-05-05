"use client";
import { useRouter } from "next/navigation";

export default function ImageGrid() {
  const router = useRouter();

  return (
    <div>
      {/* HEADER ROW */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Photos</h3>
        <button
          onClick={() => router.push("/institutepublicview/post")}
          className="text-[#7a0f12] text-sm font-medium"
        >
          View More →
        </button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-200 h-40 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
