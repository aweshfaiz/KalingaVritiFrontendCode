"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BuyPage() {
  return (
    <div className="min-h-screen bg-[#f4efe8] px-6 py-10">
      
      {/* Back Button */}
      <div className="max-w-xl mx-auto">
        {/* <Link
          href="/profile"
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 mb-8"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </Link> */}

        {/* Heading */}
        <h1 className="text-2xl font-semibold text-gray-800">
          Register for Event
        </h1>
        <p className="text-gray-500 mt-1">
          Solo Odissi Performance – Moksha
        </p>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg mt-8 p-8">
          <form className="space-y-6">

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="your.email@example.com"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/10 outline-none transition"
                required
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#b35c5c] to-[#9e4d4d] text-white py-3 rounded-xl font-medium shadow-md hover:opacity-95 transition"
            >
              Proceed to Payment
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
