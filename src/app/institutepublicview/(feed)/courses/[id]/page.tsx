export default function CourseDetailsPage() {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      <h2 className="text-xl font-semibold">Beginner Odissi Dance</h2>

      <p className="text-gray-600">
        A foundational course designed to introduce students to Odissi dance through technique, rhythm, theory, and traditional repertoire.
      </p>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div><strong>Duration:</strong> 6 Months</div>
        <div><strong>Mode:</strong> Offline</div>
        <div><strong>Fees:</strong> ₹45,000</div>
        <div><strong>Eligibility:</strong> Age 12+</div>
      </div>

      <button className="bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white px-6 py-2 rounded-md">
        Apply Now
      </button>
    </div>
  );
}
