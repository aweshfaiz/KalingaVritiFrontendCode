import { Award } from "lucide-react";

const awardsData = [
  {
    title: "Best Classical Dancer Award",
    organization: "National Dance Academy",
    year: "2023",
    description:
      "Recognized for exceptional performance in traditional Odissi repertoire at the National Classical Dance Festival.",
    certificateLink: "#",
  },
  {
    title: "Young Artist Fellowship",
    organization: "Ministry of Culture",
    year: "2022",
    description:
      "Selected for prestigious fellowship program supporting emerging classical dancers in India.",
    certificateLink: "#",
  },
  {
    title: "Excellence in Abhinaya",
    organization: "Sangeet Natak Akademi",
    year: "2021",
    description:
      "Honored for outstanding expression and storytelling through classical Odissi dance form.",
    certificateLink: "#",
  },
  {
    title: "First Prize - Odissi Solo",
    organization: "International Dance Festival",
    year: "2020",
    description:
      "Winner of the senior category solo performance competition at the International Classical Dance Festival.",
    certificateLink: "#",
  },
];

export default function AwardSection() {
  return (
    <div className="bg-[#f4f1ec] rounded-2xl p-8 shadow-sm border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">
        Achievements & Awards
      </h2>

      <div className="space-y-6">
        {awardsData.map((award, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-6 flex justify-between items-start shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Left Section */}
            <div className="flex gap-4">
              {/* Icon */}
              <div className="w-12 h-12 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white shadow-md">
                <Award size={20} />
              </div>

              {/* Text Content */}
              <div>
                <h3 className="text-gray-800 font-semibold">
                  {award.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {award.organization} • {award.year}
                </p>

                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </div>

            {/* Right Section */}
            {award.certificateLink && (
              <a
                href={award.certificateLink}
                className="text-sm text-[#8B1E1E] font-medium hover:underline whitespace-nowrap"
              >
                View Certificate →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
