export default function ThoughtsList() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border p-3 rounded-lg text-sm text-gray-600">
          hyfjgiuouuuyjhyghj...
          <div className="flex gap-4 text-xs text-gray-400 mt-2">
            <span>❤️ 312</span>
            <span>💬 58</span>
            <span>🔁 42</span>
          </div>
        </div>
      ))}
    </div>
  );
}
