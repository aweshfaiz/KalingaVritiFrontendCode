"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function WorkshopRegisterPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Later you can save this to DB or context
    router.push(
      `/institutepublicview/workshop/${id}/payment`
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* <button
        onClick={() => router.back()}
        className="text-sm text-gray-500 mb-4"
      >
        ← Back
      </button> */}

      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-xl font-semibold mb-6">
          Registration Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">
              Full Name*
            </label>
            <input
              name="fullName"
              required
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full mt-1 border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Email*
            </label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              className="w-full mt-1 border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Phone*
            </label>
            <input
              name="phone"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 XXXXXXXXXX"
              className="w-full mt-1 border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Location
            </label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="City, State"
              className="w-full mt-1 border rounded-lg px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-3 rounded-lg font-medium"
          >
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
}
