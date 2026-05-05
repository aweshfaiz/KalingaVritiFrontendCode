"use client";
import { useRouter } from "next/navigation";

export default function CourseCard({ course }) {
  const router = useRouter();

  return (
    <div className="border rounded-xl p-4 flex justify-between">
      <div>
        <h4 className="font-medium">{course.title}</h4>
        <p className="text-sm text-gray-500">{course.desc}</p>

        <div className="flex gap-6 text-xs mt-2 text-gray-500">
          <span>Duration: {course.duration}</span>
          <span>Mode: {course.mode}</span>
          <span className="text-green-600 font-medium">{course.fees}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          onClick={() =>
            router.push(`/institutepublicview/courses/${course.id}`)
          }
          className="border px-4 py-1 rounded-md text-sm"
        >
          View Details
        </button>

        <button
          onClick={() =>
            router.push(
              `/institutepublicview/courses/${course.id}/apply`
            )
          }
          className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-4 py-1 rounded-md text-sm"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}
