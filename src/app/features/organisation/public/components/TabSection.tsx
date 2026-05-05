"use client";
import { useState } from "react";

import PostSection from "../sections/PostSection";
import EventsSection from "../sections/EventSection";
import OpportunitiesSection from "../sections/opportunitySection";
import AwardSection from "../sections/AwardSection";

const TABS = [
  { key: "post", label: "Post" },
  
  { key: "event", label: "Event" },
  { key: "opportunity", label: "Opportunity" },
  { key: "award", label: "Award" },
];

export default function TabsSection() {
  const [mainTab, setMainTab] = useState("post");

  const renderSection = () => {
    switch (mainTab) {
      case "event":
        return <EventsSection />;
      case "opportunity":
        return <OpportunitiesSection />;
      case "award":
        return <AwardSection />;
      default:
        return <PostSection />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* TABS */}
      <div className="px-4 pt-4">
        <div className="flex gap-6 overflow-x-auto no-scrollbar border-b text-sm font-medium">
          {TABS.map((tab) => {
            const isActive = mainTab === tab.key;

            return (
              <button
                key={tab.key}
                onClick={() => setMainTab(tab.key)}
                className={`pb-3 whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#7a0f12] border-b-2 border-[#7a0f12]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-5">
        {renderSection()}
      </div>
    </div>
  );
}
