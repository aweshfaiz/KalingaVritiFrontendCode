export default function PersonCard({ name }: { name: string }) {
  return (
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#7a0f12]" />
        <span className="text-sm">{name}</span>
      </div>
      <button className="bg-[#7a0f12] text-white px-3 py-1 rounded-md text-xs">
        Connect
      </button>
    </div>
  );
}
