import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";

export default function ImageGrid() {
  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex gap-6 text-[15px] font-medium">
          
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
            {/* Image Placeholder */}
            <div className="h-40 bg-gray-300" />

            {/* Footer */}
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
