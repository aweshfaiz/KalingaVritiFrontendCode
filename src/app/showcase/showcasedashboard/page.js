"use client";
import image from "next/image";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
);

export default function DashboardPage() {
  // 🔹 Stats cards data
  const stats = [
    {
      title: "Page Views",
      value: "4,280",
      change: "+12%",
      icon: "👁️",
    },
    {
      title: "Followers",
      value: "1,120",
      change: "+180",
      icon: "👥",
    },
    {
      title: "Engagement Rate",
      value: "6.4%",
      change: "+2.1%",
      icon: "📈",
    },
    {
      title: "New Followers",
      value: "+180",
      subtitle: "Last 30 days",
      icon: "➕",
    },
  ];

  //page views data
  const pageViewsData = [
  { label: "Jan 1", value: 120 },
  { label: "Jan 5", value: 170 },
  { label: "Jan 10", value: 230 },
  { label: "Jan 15", value: 310 },
  { label: "Jan 20", value: 280 },
  { label: "Jan 25", value: 370 },
  { label: "Jan 30", value: 420 },
];
const maxPageViews = Math.max(...pageViewsData.map(d => d.value));

  // 🔹 Sidebar items
  const sidebarItems = [
    "Dashboard",
    "Posts",
    "Messages",
    "Activity",
    "Settings",
  ];

  // 🔹 Post engagement bars
  const engagementData = [
  { week: "Week 1", comments: 10, likes: 45, shares: 6 },
  { week: "Week 2", comments: 15, likes: 65, shares: 12 },
  { week: "Week 3", comments: 22, likes: 80, shares: 18 },
  { week: "Week 4", comments: 30, likes: 95, shares: 22 },
];

const audienceData = [
  { label: "Followers", value: 68, color: "#8b0000" },
  { label: "Non-followers", value: 32, color: "#e5e5e5" },
];


  return (
    <div className="min-h-screen bg-[#faf6f2] ml-6 mt-3">
      

      {/* 🔹 Content */}
      <div className="px-1 pt-5 flex gap-6">
       

        {/* Main Section */}
        <main className="flex-1 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow space-y-2"
              >
                <div className="flex justify-between">
                <div className="flex   justify-between items-center">
                   <span>{stat.icon}</span>
                </div>
                 {stat.change && (
                  <div className="text-green-600 text-sm">
                    ↑ {stat.change}
                  </div>
                )}
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                                <div className="text-xl text-gray-500">{stat.title}</div>

                {stat.subtitle && (
                  <div className="text-gray-400 text-sm">
                    {stat.subtitle}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Page Views Placeholder */}
       
<div className="bg-white p-5 rounded-xl shadow">
  <h3 className="font-semibold mb-4">Page Views Over Time</h3>

  <div className="h-48">
    <Line
      data={{
        labels: pageViewsData.map(d => d.label),
        datasets: [
          {
            data: pageViewsData.map(d => d.value),
            borderColor: "#b91c1c",
            pointBackgroundColor: "#b91c1c",
            pointRadius: 4,
            tension: 0.4,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
          },
          y: {
            grid: {
              borderDash: [4, 4],
              color: "#e5e7eb",
            },
          },
        },
      }}
    />
  </div>
</div>



            {/* Engagement Bar Chart */}
            <div className="bg-white p-5 rounded-xl shadow">
  <h3 className="font-semibold mb-4">Post Engagement</h3>

  {/* Chart area */}
  <div className="relative h-52">
    {/* Y-axis grid lines */}
    {[0, 25, 50, 75, 100].map((v) => (
      <div
        key={v}
        className="absolute left-0 right-0 border-t border-dashed border-gray-200 text-xs text-gray-400"
        style={{ bottom: `${v}%` }}
      />
    ))}

    {/* Bars */}
    <div className="absolute inset-0 flex items-end justify-around px-6">
      {engagementData.map((item, index) => {
        const max = 100; // fixed scale like image

        return (
          <div key={index} className="flex flex-col items-center gap-2">
            {/* Bars group */}
            <div className="flex items-end gap-2 h-40">
              {/* comments */}
              <div
                className="w-5 bg-green-600 rounded-t-lg"
                style={{ height: `${(item.comments / max) * 100}%` }}
              />

              {/* likes */}
              <div
                className="w-5 bg-red-700 rounded-t-lg"
                style={{ height: `${(item.likes / max) * 100}%` }}
              />

              {/* shares */}
              <div
                className="w-5 bg-yellow-500 rounded-t-lg"
                style={{ height: `${(item.shares / max) * 100}%` }}
              />
            </div>

            {/* X label */}
            <span className="text-xs text-gray-500">{item.week}</span>
          </div>
        );
      })}
    </div>
  </div>

  {/* Legend */}
  <div className="flex justify-center gap-6 mt-4 text-sm">
    <span className="flex items-center gap-2 text-green-600">
      <span className="w-3 h-3 bg-green-600 inline-block" />
      comments
    </span>
    <span className="flex items-center gap-2 text-red-700">
      <span className="w-3 h-3 bg-red-700 inline-block" />
      likes
    </span>
    <span className="flex items-center gap-2 text-yellow-500">
      <span className="w-3 h-3 bg-yellow-500 inline-block" />
      shares
    </span>
  </div>
</div>

          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-2 gap-6">
            {/* Audience Source */}
           <div className="bg-white p-5 rounded-xl shadow">
  <h3 className="font-semibold mb-4">Audience Source</h3>

  {/* Donut */}
  <div className="flex justify-center">
    <div
      className="relative w-40 h-40 rounded-full"
      style={{
        background: `conic-gradient(
          #8b0000 0% ${audienceData[0].value}%,
          #e5e5e5 ${audienceData[0].value}% 100%
        )`,
      }}
    >
      {/* Inner hole */}
      <div className="absolute inset-6 bg-white rounded-full" />
    </div>
  </div>

  {/* Legend */}
  <div className="flex justify-center gap-6 mt-6 text-sm">
    {audienceData.map((item, i) => (
      <span key={i} className="flex items-center gap-2">
        <span
          className="w-3 h-3 rounded-sm"
          style={{ backgroundColor: item.color }}
        />
        {item.label} ({item.value}%)
      </span>
    ))}
  </div>
</div>


            {/* Top Post */}
            <div className="bg-white p-5 rounded-xl shadow space-y-4">
  <h3 className="font-semibold">Top Performing Post</h3>

  {/* Post Card */}
  <div className="border rounded-2xl p-4 space-y-4">
    {/* Post Text */}
    <p className="text-sm text-gray-700 leading-relaxed">
      Thrilled to announce our opening ceremony featuring renowned Odissi
      maestro Padma Shri Aruna Mohanty! Join us for an evening of classical
      excellence. 🎭
    </p>

    {/* Post Image Placeholder */}
    <div className="h-32 bg-red-800 rounded-xl" />

    {/* Engagement Icons */}
    <div className="flex gap-6 text-sm text-gray-500">
      <span className="flex items-center gap-1">♡ 248</span>
      <span className="flex items-center gap-1">💬 42</span>
      <span className="flex items-center gap-1">🔁 38</span>
    </div>
  </div>

  {/* Stats Footer */}
  <div className="bg-[#FFF6EB] rounded-xl p-4 flex justify-between">
    <div>
      <p className="text-xs text-gray-500">Total Reach</p>
      <p className="text-lg font-semibold">3,847</p>
    </div>

    <div className="text-right">
      <p className="text-xs text-gray-500">Engagement</p>
      <p className="text-lg font-semibold">8.5%</p>
    </div>
  </div>
</div>

          </div>
        </main>
      </div>
    </div>
  );
}
