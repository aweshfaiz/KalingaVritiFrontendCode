type Props = {
  type: "photos" | "videos" | "thoughts";
};

export default function PostPreviewGrid({ type }: Props) {
  // Fake data (later comes from API)
  const items = {
    photos: [1, 2, 3, 4],
    videos: [1, 2, 3, 4],
    thoughts: [1, 2, 3, 4],
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items[type].map((i) => (
        <div key={i} className="bg-white rounded-xl shadow overflow-hidden">
          
          {/* THUMBNAIL AREA */}
          {type === "photos" && (
            <div className="h-36 bg-gray-300" />
          )}

          {type === "videos" && (
            <div className="h-36 bg-black flex items-center justify-center text-white text-xl">
              ▶
            </div>
          )}

          {type === "thoughts" && (
            <div className="h-36 bg-gray-100 p-3 text-sm text-gray-700 flex items-center">
              "Dance is the hidden language of the soul."
            </div>
          )}

          {/* ACTIONS (common) */}
          <div className="flex justify-between text-xs text-gray-500 px-3 py-2">
            <span>♡ 248</span>
            <span>💬 35</span>
            <span>🔖 28</span>
          </div>
        </div>
      ))}
    </div>
  );
}
