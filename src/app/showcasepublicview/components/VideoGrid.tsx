import { Heart, MessageCircle, Share2, Bookmark, Play } from "lucide-react";

export default function VideoGrid() {
  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex gap-6 text-[15px] font-medium">
          <span className="text-[#7a0f12] border-b-2 border-[#7a0f12] pb-1">
            Videos
          </span>
        </div>

        <button className="text-[#c1121f] text-sm font-medium flex items-center gap-1">
          View More
          <span className="text-lg">›</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
          >
            {/* Thumbnail */}
            <div className="relative h-40 bg-gray-300">
              {/* Dark Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 w-12 h-12 rounded-full flex items-center justify-center shadow">
                  <Play size={18} className="text-[#c1121f]" />
                </div>
              </div>

              {/* Duration */}
              <span className="absolute bottom-2 left-2 text-xs text-white bg-black/60 px-2 py-0.5 rounded">
                4:32
              </span>
            </div>

            {/* Footer Stats */}
            <div className="flex items-center justify-between px-4 py-3 text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <Heart size={16} />
                248
              </div>

              <div className="flex items-center gap-1">
                <MessageCircle size={16} />
                35
              </div>

              <div className="flex items-center gap-1">
                <Share2 size={16} />
                28
              </div>

              <div className="flex items-center gap-1">
                <Bookmark size={16} />
                35
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
