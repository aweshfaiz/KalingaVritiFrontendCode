"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function CreateNewEvents() {
  const router = useRouter();
  const [poster, setPoster] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handlePoster = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      alert("Only PNG or JPG allowed");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Max file size is 5MB");
      return;
    }

    setPoster(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget as HTMLFormElement);
    if (poster) data.append("poster", poster);

    alert("Event Created!");
    router.push("/institution/events");
  };

  return (
    <div className="bg-[#fbf6f1] min-h-screen p-8 flex justify-center">
      <div className="bg-white w-full max-w-4xl p-8 rounded-2xl shadow-sm">
        <h2 className="text-lg font-semibold mb-6">Create Event</h2>

        <form onSubmit={handleSubmit} className="space-y-5 text-sm">

          {/* Event Title */}
          <div>
            <label className="block mb-1 font-medium">
              Event Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              required
              className="w-full border p-3 rounded-lg"
              placeholder="e.g., Annual Odissi Festival 2026"
            />
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">
                Event Type <span className="text-red-500">*</span>
              </label>
              <input
                name="type"
                required
                className="border p-3 rounded-lg w-full"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Seats Available <span className="text-red-500">*</span>
              </label>
              <input
                name="seats"
                required
                className="border p-3 rounded-lg w-full"
                placeholder="e.g., 200"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                name="date"
                required
                className="border p-3 rounded-lg w-full"
                placeholder="e.g., 12 March 2026"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                name="location"
                required
                className="border p-3 rounded-lg w-full"
                placeholder="e.g., Rabindra Mandap, Bhubaneswar"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 font-medium">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              className="w-full border p-3 rounded-lg h-28"
              placeholder="Brief event description"
            />
          </div>

          {/* Upload Poster */}
          <div>
            <label className="block mb-2 font-medium">Event Poster</label>
            <label className="border-2 border-dashed rounded-xl p-10 text-center text-gray-500 cursor-pointer block">
              {preview ? (
                <img src={preview} className="h-40 mx-auto object-contain" />
              ) : (
                <>
                  <div className="text-3xl mb-2">⬆</div>
                  Upload event poster
                  <p className="text-xs mt-1">PNG, JPG up to 5MB</p>
                </>
              )}
              <input type="file" hidden onChange={handlePoster} />
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button className="bg-[#8B1E1E] text-white px-6 py-2 rounded-lg shadow-sm flex items-center gap-2">
              ✔ Create Event
            </button>
            <button
              type="button"
              onClick={() => router.push("/institution/events")}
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
