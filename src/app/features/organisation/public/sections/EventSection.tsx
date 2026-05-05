"use client";

import Link from "next/link";

const events = [
  {
    id: "1",
    title: "Kumbh Mela Mahotsav 2025",
    organiser: "Ministry of Culture",
    date: "12 Jan 2025",
    mode: "Offline",
  },
  {
    id: "2",
    title: "Odissi National Dance Festival",
    organiser: "Sangeet Natak Akademi",
    date: "5 Feb 2025",
    mode: "Offline",
  },
  {
    id: "3",
    title: "International Classical Dance Conclave",
    organiser: "ICC Arts Council",
    date: "22 Mar 2025",
    mode: "Hybrid",
  },
];

export default function EventsSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <div
          key={event.id}
          className="border rounded-xl overflow-hidden bg-white"
        >
          {/* Image / Banner */}
          <div className="h-40 bg-gray-300" />

          {/* Content */}
          <div className="p-4">
            <h4 className="font-medium">{event.title}</h4>

            <p className="text-sm text-gray-500">
              {event.organiser}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {event.date} • {event.mode}
            </p>

            {/* Register Button */}
            <Link
              href={`/organisationpublicview/events/${event.id}/register`}
              className="block"
            >
              <button className="w-full mt-3 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-2 rounded-md text-sm">
                Register
              </button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
