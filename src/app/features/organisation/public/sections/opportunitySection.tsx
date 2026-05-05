"use client";

import Link from "next/link";

export default function OpportunitiesSection() {
  const opportunities = [
    {
      id: "performance-1",
      title: "Performance Opportunity",
      desc: "Join our cultural event as a performer",
    },
    {
      id: "teaching-1",
      title: "Teaching Opportunity",
      desc: "Teach Odissi dance at our organisation",
    },
    {
      id: "workshop-1",
      title: "Workshop Facilitator",
      desc: "Lead an Odissi workshop for students",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((o) => (
        <div
          key={o.id}
          className="border rounded-xl p-4 flex flex-col justify-between"
        >
          <div>
            <h4 className="font-medium">{o.title}</h4>
            <p className="text-sm text-gray-500 mt-1">
              {o.desc}
            </p>
          </div>

          <Link
            href={`/organisationpublicview/opportunity/${o.id}/register`}
            className="mt-4 text-center bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-4 py-2 rounded-md text-sm"
          >
            Apply
          </Link>
        </div>
      ))}
    </div>
  );
}
