"use client";

import Link from "next/link";

const events = [
  {
    id: "1",
    title: "Solo Odissi Performance – Moksha",
    date: "5 March 2026, 7:00 PM",
    venue: "Rabindra Mandap, Bhubaneswar",
    type: "ticketed", // ticketed | free
  },
  {
    id: "2",
    title: "Classical Dance Evening",
    date: "18 March 2026, 6:00 PM",
    venue: "Kalinga Studio Theatre",
    type: "free",
  },
];

export default function EventsSection() {
  return (
    <div className="space-y-6">
      {events.map((event) => (
        <div
          key={event.id}
          className="bg-[#f4f1ec] rounded-xl p-6 flex justify-between items-center shadow-sm"
        >
          {/* LEFT CONTENT */}
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-gray-800 font-semibold text-base">
                {event.title}
              </h3>

              {/* Status Badge */}
              {event.type === "ticketed" ? (
                <span className="text-xs px-2 py-1 rounded-md bg-yellow-100 text-yellow-700 font-medium">
                  Ticketed
                </span>
              ) : (
                <span className="text-xs px-2 py-1 rounded-md bg-green-100 text-green-700 font-medium">
                  Free
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-2">
              {event.date}
            </p>

            <p className="text-sm text-gray-400">
              {event.venue}
            </p>
          </div>

          {/* RIGHT BUTTON */}
          <Link
            href={
              event.type === "ticketed"
                ? `/generaluserpublicview/events/${event.id}/buy`
                : `/generaluserpublicview/events/${event.id}/register`
            }
          >
            <button className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2 rounded-lg text-sm font-medium shadow-md hover:opacity-95 transition">
              {event.type === "ticketed" ? "Buy Ticket" : "Register"}
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}
