"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const people = [
  {
    name: "Priya Sharma",
    role: "Bharatanatyam Dancer",
    location: "Chennai",
    action: "message",
  },
  {
    name: "Ravi Kumar",
    role: "Classical Music Guru",
    location: "Kolkata",
    action: "pending",
  },
  {
    name: "Meera Nair",
    role: "Kathak Performer",
    location: "Mumbai",
    action: "connect",
  },
  {
    name: "Aditya Singh",
    role: "Odissi Instructor",
    location: "Delhi",
    action: "message",
  },
];

export default function NetworkPage() {
  const router = useRouter();

  return (
    <div className="bg-[#f6f3ef] min-h-screen px-8 py-8">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 text-sm mb-6 hover:text-black"
      >
        <ArrowLeft size={16} /> Back to Profile
      </button>

      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-900">Network</h1>
      <p className="text-gray-500 text-sm mt-1">
        People connected with Ananya Das
      </p>

      {/* Tabs */}
      <div className="flex gap-8 mt-6 border-b">
        <span className="text-[#7a0f12] border-b-2 border-[#7a0f12] pb-2 font-medium">
          Connections
        </span>
        <span className="text-gray-400 pb-2">Mutual Connections</span>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mt-6 p-6">
        {people.map((p, i) => (
          <div
            key={p.name}
            className={`flex items-center justify-between py-5 ${
              i !== people.length - 1 ? "border-b" : ""
            }`}
          >
            {/* Left */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gray-300" />
              <div>
                <p className="font-medium text-gray-900">{p.name}</p>
                <p className="text-sm text-gray-500">{p.role}</p>
                <p className="text-xs text-gray-400">{p.location}</p>
              </div>
            </div>

            {/* Right Button */}
            {p.action === "message" && (
              <button className="border border-gray-300 text-gray-700 px-5 py-1.5 rounded-md text-sm">
                Message
              </button>
            )}

            {p.action === "pending" && (
              <button className="bg-gray-200 text-gray-500 px-5 py-1.5 rounded-md text-sm cursor-default">
                Pending
              </button>
            )}

            {p.action === "connect" && (
              <button className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-5 py-1.5 rounded-md text-sm shadow-sm">
                Connect
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
