export default function EventCard({
  name,
  date,
  location,
}: {
  name: string;
  date: string;
  location: string;
}) {
  return (
    <div className="  bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-4">
      {/* Top Info */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3b0000] to-[#7a0f12]" />

        <div>
          <h4 className="font-semibold text-gray-900 text-sm">{name}</h4>
          <p className="text-gray-400 text-xs">
            {date} • {location}
          </p>
        </div>
      </div>

      {/* Button */}
      <button className="w-full bg-gradient-to-r from-[#7a0f12] to-[#a4161a] text-white py-2.5 rounded-xl text-sm font-medium shadow-sm hover:opacity-90 transition">
        Interested
      </button>
    </div>
  );
}
