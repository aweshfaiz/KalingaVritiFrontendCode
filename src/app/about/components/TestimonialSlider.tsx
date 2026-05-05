"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: `Finally, a platform that understands what academies need. Managing programs and students has never been this organized. Our enrollment increased by 40%. As a student, having my lineage and training documented gives me credibility. This platform truly values authentic learning and helped me find performance opportunities.`,
    name: "Ramesh Kumar",
    role: "Director, Natya Academy",
    location: "Chennai, Tamil Nadu",
    date: "May 8, 2020",
  },
  {
    text: `This platform helped me connect with verified gurus and real opportunities. My learning journey finally feels structured and respected.`,
    name: "Ananya Mishra",
    role: "Classical Dancer",
    location: "Bhubaneswar, Odisha",
    date: "Aug 12, 2021",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);

  const next = () =>
    setIndex((index + 1) % testimonials.length);

  return (
    <div className="relative mt-16">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg px-10 py-8 flex flex-col md:flex-row items-center gap-8 text-left">
        {/* Avatar */}
        <div className="w-28 h-28 rounded-full bg-red-800 shrink-0" />

        {/* Content */}
        <div className="flex-1">
          <p className="text-sm italic text-gray-700 leading-relaxed">
            “{testimonials[index].text}”
          </p>

          <div className="mt-6">
            <p className="font-semibold text-gray-900">
              {testimonials[index].name}
            </p>
            <p className="text-xs text-gray-500">
              {testimonials[index].role}
            </p>
            <p className="text-xs text-gray-400">
              {testimonials[index].location}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="absolute top-6 right-8 text-xs text-gray-400">
          {testimonials[index].date}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-6 mt-10">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border flex items-center justify-center text-red-700 hover:bg-red-50"
        >
          <ChevronLeft />
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${
                i === index ? "bg-red-700" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full border flex items-center justify-center text-red-700 hover:bg-red-50"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
