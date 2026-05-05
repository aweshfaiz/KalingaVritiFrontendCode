export default function ActivityPage() {
  const activities = [
    {
      name: "Ananya Das",
      action: "started following your page",
      sub: null,
      time: "2 hours ago",
      type: "follow",
      initials: "AD",
    },
    {
      name: "Rahul Mohanty",
      action: "liked your post",
      sub: "Tribute to an extraordinary evening featuring renowned Odissi maestro...",
      time: "6 hours ago",
      type: "like",
      initials: "RM",
    },
    {
      name: "Priya Sharma",
      action: "commented on your post",
      sub: `"This was amazing! Can't wait to attend the festival."`,
      time: "8 hours ago",
      type: "comment",
      initials: "PS",
    },
    {
      name: "Vikram Patel",
      action: "shared your post",
      sub: "Registration is now open for our 3-day intensive workshop...",
      time: "9 hours ago",
      type: "share",
      initials: "VP",
    },
    {
      name: "Meera Krishna",
      action: "started following your page",
      sub: null,
      time: "12 hours ago",
      type: "follow",
      initials: "MK",
    },
    {
      name: "Aditya Verma",
      action: "liked your post",
      sub: "Meet our panel of esteemed jury members for Nritya Utsav 2024...",
      time: "1 day ago",
      type: "like",
      initials: "AV",
    },
    {
      name: "Kavita Nair",
      action: "commented on your post",
      sub: `"Wonderful initiative! Looking forward to participating."`,
      time: "1 day ago",
      type: "comment",
      initials: "KN",
    },
    {
      name: "Arjun Reddy",
      action: "shared your post",
      sub: "An unforgettable performance celebrating tradition and innovation...",
      time: "2 days ago",
      type: "share",
      initials: "AR",
    },
    {
      name: "Deepika Iyer",
      action: "started following your page",
      sub: null,
      time: "2 days ago",
      type: "follow",
      initials: "DI",
    },
    {
      name: "Sanjay Kumar",
      action: "liked your post",
      sub: "Behind the scenes: Our technical team is working hard for the show...",
      time: "3 days ago",
      type: "like",
      initials: "SK",
    },
  ];

  const iconMap = {
    follow: { icon: "➕", color: "text-green-600" },
    like: { icon: "♡", color: "text-red-500" },
    comment: { icon: "💬", color: "text-yellow-500" },
    share: { icon: "🔁", color: "text-blue-500" },
  };

  return (
    <div className="bg-white rounded-2xl shadow py-6 pl-5 ml-6 mt-7 w-[1200px] overflow-y-hidden  ">
      <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>

      <div className="space-y-3">
        {activities.map((a, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition"
          >
            {/* Avatar */}
            <div className="h-9 w-9 rounded-full bg-red-800 text-white flex items-center justify-center text-xs font-semibold">
              {a.initials}
            </div>

            {/* Content */}
            <div className="flex-1">
              <p className="text-sm text-gray-800">
                <span className="font-medium">{a.name}</span>{" "}
                <span className="text-gray-600">{a.action}</span>
              </p>

              {a.sub && (
                <p className="mt-1 text-xs text-gray-500 bg-gray-50 rounded-md px-3 py-2">
                  {a.sub}
                </p>
              )}
            </div>

            {/* Right side */}
            <div className="flex flex-col items-end gap-1">
              <span
                className={`text-sm ${
                  iconMap[a.type].color
                }`}
              >
                {iconMap[a.type].icon}
              </span>
              <span className="text-[11px] text-gray-400">
                {a.time}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
