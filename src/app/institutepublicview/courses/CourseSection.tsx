"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CourseSection() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");

  const courses = [
    {
      id: 1,
      title: "Beginner Odissi Dance",
      desc: "A foundational course introducing Odissi dance.",
      level: "Beginner",
      duration: "6 Months",
      mode: "Offline",
      fees: "₹45,000",
      eligibility: "Open to all (Age 12+)",
      seats: 25,
    },
    {
      id: 2,
      title: "Intermediate Classical Painting",
      desc: "Training in traditional Indian painting techniques.",
      level: "Intermediate",
      duration: "1 Year",
      mode: "Hybrid",
      fees: "₹60,000",
      eligibility: "Prior training required",
      seats: 20,
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.desc.toLowerCase().includes(search.toLowerCase());

    const matchLevel =
      levelFilter === "All" || course.level === levelFilter;

    const matchMode =
      modeFilter === "All" || course.mode === modeFilter;

    return matchSearch && matchLevel && matchMode;
  });

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      {/* HEADER */}
      <div>
        <h3 className="font-semibold text-lg">Courses Offered by the Institute</h3>
        <p className="text-sm text-gray-500">
          Structured learning courses offered by the institute.
        </p>
      </div>

      {/* SEARCH + DROPDOWN FILTERS */}
      <div className="flex flex-wrap gap-4 items-center">
        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
          className="flex-1 border rounded-lg px-4 py-2 text-sm"
        />

        {/* Level Dropdown */}
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
        </select>

        {/* Mode Dropdown */}
        <select
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="All">All Modes</option>
          <option value="Offline">Offline</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        {/* Clear Filters */}
        <button
          onClick={() => {
            setSearch("");
            setLevelFilter("All");
            setModeFilter("All");
          }}
          className="text-sm text-[#7a0f12] underline"
        >
          Clear
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Showing {filteredCourses.length} courses
      </p>

      {/* COURSE LIST */}
      <div className="space-y-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="border rounded-xl p-5 flex justify-between gap-6">
            <div className="space-y-2 flex-1">
              <h4 className="font-medium">{course.title}</h4>
              <p className="text-sm text-gray-500">{course.desc}</p>

              <div className="flex gap-8 text-xs mt-3 text-gray-600 flex-wrap">
                <span><strong>Level:</strong> {course.level}</span>
                <span><strong>Duration:</strong> {course.duration}</span>
                <span><strong>Mode:</strong> {course.mode}</span>
                <span className="text-green-600 font-semibold"><strong>Total Fees:</strong> {course.fees}</span>
              </div>

              <div className="flex gap-8 text-xs text-gray-500 mt-1">
                <span><strong>Eligibility:</strong> {course.eligibility}</span>
                <span><strong>Seats Available:</strong> {course.seats}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => router.push(`/institutepublicview/courses/${course.id}`)}
                className="border border-red-700 text-red-700 px-5 py-1.5 rounded-md text-sm"
              >
                View Details
              </button>

              <button
                onClick={() => router.push(`/institutepublicview/courses/${course.id}/apply`)}
                className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-5 py-1.5 rounded-md text-sm shadow-md"
              >
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
