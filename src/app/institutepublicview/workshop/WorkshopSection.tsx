"use client";

import Link from "next/link";

const workshops = [
  {
    id: "1",
    title: "Abhinaya Masterclass",
    date: "18 Aug 2026",
    mode: "Offline",
    price: 1500,
  },
  {
    id: "2",
    title: "Advanced Abhinaya Techniques",
    date: "25 Aug 2026",
    mode: "Offline",
    price: 2000,
  },
];

export default function WorkshopSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {workshops.map((workshop) => (
        <div
          key={workshop.id}
          className="border rounded-xl p-4 bg-white"
        >
          {/* Banner */}
          <div className="h-28 bg-[#7a0f12] rounded-lg mb-3" />

          {/* Details */}
          <h4 className="font-medium">
            {workshop.title}
          </h4>

          <p className="text-sm text-gray-500">
            {workshop.date} • {workshop.mode}
          </p>

          <p className="text-green-600 font-semibold mt-1">
            ₹{workshop.price.toLocaleString()}
          </p>

          {/* Register Button */}
          <Link
            href={`/institutepublicview/workshop/${workshop.id}/register`}
            className="block"
          >
            <button className="w-full mt-3 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-2 rounded-lg text-sm">
              Register Now
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
