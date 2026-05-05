type FeedType = "photos" | "videos" | "thoughts";

interface User {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

interface Post {
  id: string;
  type: FeedType;
  user: User;
  createdAt: string;
  likes: number;
  comments: number;
  saves: number;
  caption?: string;
}

interface FullPostFeedProps {
  type?: FeedType;
  limit?: number;
}

const mockPosts: Post[] = [
  {
    id: "1",
    type: "photos",
    user: {
      id: "u1",
      name: "Sharmila Das",
      role: "Odissi Dancer",
    },
    createdAt: "2h ago",
    likes: 247,
    comments: 18,
    saves: 44,
    caption:
      "Mesmerizing performance at the Navras Festival. The energy from the audience was incredible 🙏",
  },
  {
    id: "2",
    type: "photos",
    user: {
      id: "u2",
      name: "Ravi Kumar",
      role: "Choreographer",
    },
    createdAt: "5h ago",
    likes: 189,
    comments: 12,
    saves: 31,
    caption: "Practice makes perfection. Never stop refining your art.",
  },
  {
    id: "3",
    type: "videos",
    user: {
      id: "u3",
      name: "Ananya Mishra",
      role: "Classical Dancer",
    },
    createdAt: "1d ago",
    likes: 321,
    comments: 26,
    saves: 72,
  },
  {
    id: "4",
    type: "thoughts",
    user: {
      id: "u4",
      name: "Sanjay Patra",
      role: "Guru",
    },
    createdAt: "2d ago",
    likes: 98,
    comments: 9,
    saves: 15,
    caption:
      "Abhinaya is not about expression alone, it is about feeling every movement from within.",
  },
];

export default function FullPostFeed({
  type = "photos",
  limit = 6,
}: FullPostFeedProps) {
  const posts = mockPosts
    .filter((post) => post.type === type)
    .slice(0, limit);

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
        >
          {/* USER HEADER */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#7a0f12] rounded-full shrink-0" />
            <div>
              <p className="font-medium text-sm text-gray-900">
                {post.user.name}
              </p>
              <p className="text-xs text-gray-500">
                {post.user.role} · {post.createdAt}
              </p>
            </div>
          </div>

          {/* POST CONTENT */}
          {post.type === "videos" ? (
            <div className="h-80 bg-gray-200 rounded-lg mb-3 flex items-center justify-center text-gray-600 text-sm">
              ▶ Video Content
            </div>
          ) : post.type === "photos" ? (
            <div className="h-80 bg-gray-200 rounded-lg mb-3" />
          ) : null}

          {/* ACTION STATS */}
          <div className="flex gap-6 text-sm text-gray-500 mb-2">
            <span>❤️ {post.likes}</span>
            <span>💬 {post.comments}</span>
            <span>🔖 {post.saves}</span>
          </div>

          {/* CAPTION / THOUGHT */}
          {post.caption && (
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-medium">{post.user.name}</span>{" "}
              {post.caption}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
