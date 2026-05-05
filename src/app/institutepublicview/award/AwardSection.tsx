"use client";

import { useRouter } from "next/navigation";

type Award = {
  id: string;
  title: string;
  issuer: string;
  year: number;
  description: string;
  hasCertificate: boolean;
};

const awards: Award[] = [
  {
    id: "award-1",
    title: "Best Classical Dancer Award",
    issuer: "National Dance Academy",
    year: 2023,
    description:
      "Recognized for exceptional performance in traditional Odissi repertoire at the National Classical Dance Festival.",
    hasCertificate: true,
  },
  {
    id: "award-2",
    title: "Young Artist Fellowship",
    issuer: "Ministry of Culture",
    year: 2022,
    description:
      "Selected for prestigious fellowship program supporting emerging classical dancers in India.",
    hasCertificate: true,
  },
  {
    id: "award-3",
    title: "Excellence in Abhinaya",
    issuer: "Sangeet Natak Akademi",
    year: 2021,
    description:
      "Honored for outstanding expression and storytelling through classical Odissi dance form.",
    hasCertificate: false,
  },
  {
    id: "award-4",
    title: "First Prize – Odissi Solo",
    issuer: "International Dance Festival",
    year: 2020,
    description:
      "Winner of the senior category solo performance competition at the International Classical Dance Festival.",
    hasCertificate: false,
  },
];

export default function AwardSection() {
  const router = useRouter();

  return (
    <div className="space-y-4">
      {awards.map((award) => (
        <div
          key={award.id}
          className="flex items-start justify-between gap-4 border rounded-xl p-4 bg-white"
        >
          <div className="flex gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#7a0f12] text-white">
              🏅
            </div>

            <div>
              <h4 className="font-medium">{award.title}</h4>
              <p className="text-sm text-gray-500">
                {award.issuer} • {award.year}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {award.description}
              </p>
            </div>
          </div>

          {award.hasCertificate && (
            <button
              onClick={() =>
                router.push(
                  `/institutepublicview/award/${award.id}/viewcertificate/`
                )
              }
              className="text-[#7a0f12] text-sm font-medium whitespace-nowrap"
            >
              View Certificate →
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
