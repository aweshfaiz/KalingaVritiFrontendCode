"use client";

import { useState } from "react";
import {
  Eye,
  Pencil,
  Pause,
  XCircle,
  Plus,
  CheckCircle,
  Download,
  ArrowLeft,
  Filter,
} from "lucide-react";
import Link from "next/link";

/* ---------------- TYPES ---------------- */
type CourseStatus = "Active" | "Paused" | "Closed";
type TabType = "Ongoing" | "Paused" | "Closed";
type View = "courses" | "applications";

interface Course {
  id: number;
  title: string;
  level: string;
  duration: string;
  mode: string;
  applications: number;
  status: CourseStatus;
}

interface Application {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
  background: string;
  date: string;
  status: "Pending" | "Accepted" | "Rejected";
}

export default function CoursesPage() {
  const [tab, setTab] = useState<TabType>("Ongoing");
  const [view, setView] = useState<View>("courses");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [search, setSearch] = useState("");

  /* ---------------- COURSES DATA ---------------- */
  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      title: "Beginner Odissi Dance",
      level: "Beginner",
      duration: "6 Months",
      mode: "Offline",
      applications: 42,
      status: "Active",
    },
    {
      id: 2,
      title: "Intermediate Classical Painting",
      level: "Intermediate",
      duration: "1 Year",
      mode: "Hybrid",
      applications: 28,
      status: "Active",
    },
    {
      id: 3,
      title: "Advanced Sculpture Techniques",
      level: "Advanced",
      duration: "18 Months",
      mode: "Offline",
      applications: 15,
      status: "Paused",
    },
  ]);

  /* ---------------- APPLICATIONS DATA ---------------- */
  const [applications, setApplications] = useState<Application[]>([
    {
      id: 1,
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210",
      city: "Bhubaneswar",
      background: "Beginner",
      date: "15 Jan 2026",
      status: "Pending",
    },
    {
      id: 2,
      name: "Rahul Mishra",
      email: "rahul.m@email.com",
      phone: "+91 98765 43211",
      city: "Cuttack",
      background: "Trained",
      date: "14 Jan 2026",
      status: "Accepted",
    },
    {
      id: 3,
      name: "Anjali Patel",
      email: "anjali.p@email.com",
      phone: "+91 98765 43212",
      city: "Puri",
      background: "Beginner",
      date: "13 Jan 2026",
      status: "Pending",
    },
  ]);

  /* ---------------- FILTER COURSES ---------------- */
  const filteredCourses = courses.filter((course) => {
    if (tab === "Ongoing") return course.status === "Active";
    if (tab === "Paused") return course.status === "Paused";
    return course.status === "Closed";
  });

  /* ---------------- FILTER APPLICATIONS ---------------- */
  const filteredApps = applications.filter((a) =>
    `${a.name} ${a.email} ${a.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  /* ---------------- ACTIONS ---------------- */
  const pauseCourse = (id: number) =>
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Paused" } : c))
    );

  const closeCourse = (id: number) =>
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Closed" } : c))
    );

  const activateCourse = (id: number) =>
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Active" } : c))
    );

  const updateStatus = (id: number, status: "Accepted" | "Rejected") => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  return (
    <div className="p-8 bg-[#fbf6f1] min-h-screen">
      {/* ================= COURSES VIEW ================= */}
      {view === "courses" && (
        <>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Courses</h1>
              <p className="text-gray-500 text-sm">
                Manage your academy&apos;s courses and applications
              </p>
            </div>

            <Link
              href="/institution/courses/create"
              className="flex items-center gap-2 bg-[#8B1E1E] text-white px-4 py-2 rounded-lg shadow"
            >
              <Plus size={16} /> Create New Course
            </Link>


          </div>

          {/* TABS */}
          <div className="flex gap-3 mb-6">
            {["Ongoing", "Paused", "Closed"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t as TabType)}
                className={`px-5 py-2 rounded-lg border text-sm ${tab === t
                    ? "bg-[#8B1E1E] text-white"
                    : "bg-white text-gray-600 border-gray-200"
                  }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* COURSE LIST */}
          <div className="space-y-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-sm p-6 flex justify-between"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-2">{course.title}</h2>

                  <div className="flex gap-2 mb-4">
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                      {course.level}
                    </span>

                    <span
                      className={`text-xs px-2 py-1 rounded ${course.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : course.status === "Paused"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                    >
                      {course.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-10 text-sm text-gray-500">
                    <div>
                      <p className="text-xs">Duration</p>
                      <p className="font-medium text-black">{course.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs">Mode</p>
                      <p className="font-medium text-black">{course.mode}</p>
                    </div>
                    <div>
                      <p className="text-xs">Total Applications</p>
                      <p className="font-medium text-red-600">
                        {course.applications}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs">Status</p>
                      <p className="font-medium text-black">{course.status}</p>
                    </div>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col gap-3 items-end">
                  <button
                    onClick={() => {
                      setSelectedCourse(course);
                      setView("applications");
                    }}
                    className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    <Eye size={14} /> View Applications
                  </button>

                  <button className="flex items-center gap-2 border px-4 py-2 rounded-lg text-sm">
                    <Pencil size={14} /> Edit Course
                  </button>

                  {course.status === "Active" && (
                    <button
                      onClick={() => pauseCourse(course.id)}
                      className="flex items-center gap-2 border-yellow-500 text-yellow-600 border px-4 py-2 rounded-lg text-sm"
                    >
                      <Pause size={14} /> Pause Course
                    </button>
                  )}

                  {course.status !== "Closed" && (
                    <button
                      onClick={() => closeCourse(course.id)}
                      className="flex items-center gap-2 border-red-500 text-red-600 border px-4 py-2 rounded-lg text-sm"
                    >
                      <XCircle size={14} /> Close Course
                    </button>
                  )}

                  {course.status === "Paused" && (
                    <button
                      onClick={() => activateCourse(course.id)}
                      className="flex items-center gap-2 border-green-500 text-green-600 border px-4 py-2 rounded-lg text-sm"
                    >
                      Resume Course
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ================= APPLICATIONS VIEW ================= */}
      {view === "applications" && selectedCourse && (
        <div className="mt-6">
          <button
            onClick={() => setView("courses")}
            className="text-sm text-gray-500 flex items-center gap-1 mb-3"
          >
            <ArrowLeft size={14} /> Back to Courses
          </button>

          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-xl font-semibold">
                Applications — {selectedCourse.title}
              </h1>
              <p className="text-sm text-gray-500">
                Total Applications: {applications.length}
              </p>
            </div>

            <button className="border px-4 py-2 rounded-lg text-sm flex items-center gap-2 bg-white shadow-sm">
              <Download size={14} /> Export List (CSV)
            </button>
          </div>

          <div className="flex gap-3 mb-4">
            <input
              placeholder="Search by name, email, or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 p-3 border rounded-lg"
            />
            <button className="p-3 border rounded-lg bg-white">
              <Filter size={16} />
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4 text-left">Applicant Name</th>
                  <th>Email / Phone</th>
                  <th>City</th>
                  <th>Art Background</th>
                  <th>Application Date</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApps.map((a) => (
                  <tr key={a.id} className="border-t">
                    <td className="p-4 font-medium">{a.name}</td>
                    <td>{a.email}<br />{a.phone}</td>
                    <td>{a.city}</td>
                    <td>{a.background}</td>
                    <td>{a.date}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded text-xs ${a.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : a.status === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="flex justify-center gap-3">
                      {a.status === "Pending" && (
                        <>
                          <CheckCircle
                            onClick={() => updateStatus(a.id, "Accepted")}
                            className="text-green-600 cursor-pointer"
                          />
                          <XCircle
                            onClick={() => updateStatus(a.id, "Rejected")}
                            className="text-red-600 cursor-pointer"
                          />
                        </>
                      )}
                      <Eye className="text-gray-600 cursor-pointer" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
