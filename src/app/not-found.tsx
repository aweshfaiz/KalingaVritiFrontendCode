export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FDF8F3] via-[#FDE9D4] to-[#F5C390] px-6">
      <div className="max-w-lg w-full bg-white/80 backdrop-blur rounded-3xl shadow-xl border border-amber-100 p-10 text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-amber-600">400</p>
        <h1 className="mt-3 text-3xl font-serif font-bold text-[#4A0E0E]">Bad Request</h1>
        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
          The link you tried to open is not available yet or has an invalid format.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/"
            className="px-6 py-3 rounded-xl bg-[#8B1E1E] text-white text-sm font-semibold hover:bg-[#6D0E0E] transition-colors"
          >
            Go to Home
          </a>
          <a
            href="/common-feed"
            className="px-6 py-3 rounded-xl border border-[#8B1E1E]/30 text-[#8B1E1E] text-sm font-semibold hover:bg-[#8B1E1E]/10 transition-colors"
          >
            Open Feed
          </a>
        </div>
      </div>
    </main>
  );
}
