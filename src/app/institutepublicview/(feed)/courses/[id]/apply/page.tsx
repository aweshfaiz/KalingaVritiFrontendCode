export default function CourseApplyPage() {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      <h2 className="text-xl font-semibold">Course Application Form</h2>

      <input className="w-full border rounded-lg px-4 py-2" placeholder="Full Name" />
      <input className="w-full border rounded-lg px-4 py-2" placeholder="Email Address" />
      <input className="w-full border rounded-lg px-4 py-2" placeholder="Mobile Number" />
      <input className="w-full border rounded-lg px-4 py-2" placeholder="City" />

      <button className="w-full bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-2 rounded-lg">
        Submit Application
      </button>
    </div>
  );
}
