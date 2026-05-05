"use client";

import Link from "next/link";

const workshops = [
  {
    id: "1",
    title: "Abhinaya Intensive – Facial Expressions",
    description: "Master the art of storytelling through expressions",
    date: "15-16 Feb 2026",
    duration: "2 Days",
    mode: "Offline",
    price: 2500,
  },
  {
    id: "2",
    title: "Rhythm Mastery Workshop",
    description: "Deep dive into tala and rhythmic patterns",
    date: "22 Feb 2026",
    duration: "1 Day",
    mode: "Online",
    price: 1500,
  },
];

export default function WorkshopSection() {
  return (
    <div className="space-y-6">
      {workshops.map((workshop) => (
        <div
          key={workshop.id}
          className="bg-[#f4f1ec] rounded-xl p-6 flex justify-between items-center shadow-sm"
        >
          {/* LEFT CONTENT */}
          <div>
            <h3 className="text-gray-800 font-semibold text-base">
              {workshop.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {workshop.description}
            </p>

            <div className="flex items-center gap-3 text-sm text-gray-500 mt-3">
              <span>{workshop.date}</span>
              <span>•</span>
              <span>{workshop.duration}</span>
              <span>•</span>
              <span>{workshop.mode}</span>
              <span>•</span>
              <span className="text-green-600 font-medium">
                ₹{workshop.price.toLocaleString()}
              </span>
            </div>
          </div>

          {/* RIGHT BUTTON */}
          <Link
            href={`/generaluserpublicview/workshop/${workshop.id}/register`}
          >
            <button className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2 rounded-lg text-sm font-medium shadow-md hover:opacity-95 transition">
              Register
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
