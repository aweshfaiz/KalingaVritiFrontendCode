import Link from "next/link";

export default function PageTypeCard({ icon, title, desc, color, link }: any) {
  const theme =
    color === "red"
      ? { bg: "bg-red-800", light: "bg-red-50", text: "text-red-600" }
      : color === "green"
      ? { bg: "bg-green-800", light: "bg-green-50", text: "text-green-700" }
      : { bg: "bg-orange-800", light: "bg-orange-50", text: "text-orange-700" };

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm  border-t-8 border-${color}-800 text-center hover:shadow-md transition`}>
      <div className={`${theme.bg} w-12 h-12 mx-auto rounded-lg flex items-center justify-center text-white mb-4`}>
        {icon}
      </div>

      <h3 className="font-semibold text-lg text-gray-900">{title}</h3>
      <p className="text-gray-500 text-sm mt-1">{desc}</p>

      <Link href={link}>
        <button className={`${theme.bg} text-white px-5 py-2 rounded-lg mt-4 text-sm shadow`}>
          Create Page
        </button>
      </Link>
    </div>
  );
}
