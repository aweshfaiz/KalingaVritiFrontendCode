"use client";

import { useParams } from "next/navigation";

export default function EventRegisterPage() {
  const params = useParams();
  const eventId = params.id;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">
          Event Registration
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Event ID: {eventId}
        </p>
      </div>

      {/* Event Summary */}
      <div className="border rounded-xl p-4 mb-6 bg-gray-50">
        <h2 className="font-medium text-lg">
          Kumbh Mela Mahotsav 2025
        </h2>
        <p className="text-sm text-gray-500">
          Ministry of Culture • Offline
        </p>
        <p className="text-green-600 font-semibold mt-1">
          ₹1,500
        </p>
      </div>

      {/* Registration Form */}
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

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            required
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#7a0f12]"
            placeholder="Enter your phone number"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-3 rounded-lg font-medium"
        >
          Confirm Registration
        </button>
      </form>
    </div>
  );
}
