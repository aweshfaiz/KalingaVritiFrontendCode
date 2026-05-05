"use client";
import { useState } from "react";

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  const text =
    "Classical Odissi dancer and certified instructor specializing in traditional repertoire, Abhinaya, and rhythm mastery. Trained under Guru Kelucharan Mohapatra lineage with extensive performance experience across India and abroad. Currently teaching at Nritya Kala Academy and conducting specialized workshops in facial expressions and storytelling techniques.";

  const shortText = text.slice(0, 130) + "...";

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-semibold mb-2">About</h3>

      <p className="text-gray-600 text-sm leading-relaxed">
        {expanded ? text : shortText}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className="text-[#7a0f12] text-sm mt-2 font-medium"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </div>
  );
}
