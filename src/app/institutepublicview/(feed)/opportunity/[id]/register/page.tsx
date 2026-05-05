"use client";

import { useParams } from "next/navigation";

export default function OpportunityApplyPage() {
  const params = useParams();
  const opportunityId = params.id;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">
          Opportunity Application
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Opportunity ID: {opportunityId}
        </p>
      </div>

      {/* Opportunity Info */}
      <div className="border rounded-xl p-4 mb-6 bg-gray-50">
        <h2 className="font-medium text-lg">
          Performance Opportunity
        </h2>
        <p className="text-sm text-gray-500">
          Institute Public Opportunity
        </p>
      </div>

      {/* Application Form */}
      <form className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7a0f12]"
            placeholder="Enter your name"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7a0f12]"
            placeholder="Enter your email"
          />
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Experience / Message
          </label>
          <textarea
            rows={4}
            required
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7a0f12]"
            placeholder="Tell us about your experience"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-3 rounded-lg font-medium"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}
