"use client";

import { useRef, useState } from "react";

export default function CreateCourseForm() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Type validation
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("Only PNG or JPG images are allowed.");
      return;
    }

    // Size validation (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB.");
      return;
    }

    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Course submitted (connect backend next)");
  };

  return (
    <div className="bg-[#fbf6f1] min-h-screen flex justify-center py-10">
      <div className="bg-white rounded-2xl shadow-sm w-full max-w-4xl p-8">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-lg font-semibold">Create New Course</h2>
            <p className="text-sm text-gray-500">
              Fill in the course details to publish
            </p>
          </div>
          <button
            onClick={() => window.history.back()}
            className="text-gray-500 text-xl"
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5 text-sm">

          <div>
            <label className="block mb-1 font-medium">
              Course Title <span className="text-red-500">*</span>
            </label>
            <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., Beginner Odissi Dance" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Art Form *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., Odissi" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Level *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., Beginner" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Duration *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., 6 Months" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Mode *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., Offline" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">Fees *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="₹45,000" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Seats Available *</label>
              <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="25" />
            </div>
          </div>

          <div>
            <label className="block mb-1 font-medium">Eligibility *</label>
            <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., No prior experience required" />
          </div>

          <div>
            <label className="block mb-1 font-medium">Course Description *</label>
            <textarea className="w-full border p-3 rounded-lg h-24 placeholder:text-gray-400" placeholder="Describe the course content and objectives..." />
          </div>

          <div>
            <label className="block mb-1 font-medium">What Students Will Learn *</label>
            <textarea className="w-full border p-3 rounded-lg h-20 placeholder:text-gray-400" placeholder="List key learning outcomes..." />
          </div>

          <div>
            <label className="block mb-1 font-medium">Faculty Assigned *</label>
            <input className="w-full border p-3 rounded-lg placeholder:text-gray-400" placeholder="e.g., Guru Meera Patel" />
          </div>

          {/* IMAGE UPLOAD */}
          <div>
            <label className="block mb-2 font-medium">Course Image / Poster</label>

            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed rounded-xl p-8 text-center text-gray-500 cursor-pointer hover:bg-gray-50 transition"
            >
              {preview ? (
                <img src={preview} alt="Preview" className="mx-auto max-h-40 rounded-lg" />
              ) : (
                <>
                  <div className="text-3xl mb-2">⬆</div>
                  Upload course image
                  <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
                </>
              )}
            </div>

            <input
              type="file"
              accept="image/png, image/jpeg"
              ref={fileRef}
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 pt-4">
            <button type="submit" className="bg-[#8B1E1E] text-white px-6 py-2 rounded-lg shadow-sm">
              Publish Course
            </button>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="border px-6 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
