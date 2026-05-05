import Navbar from "../../../../../app/features/organisation/public/components/Navbar";
import RightSidebar from "../../../../../app/features/organisation/public/components/RightSidebar";
import Link from "next/link";

export default function FeedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#f6f3ef] min-h-screen">
      <Navbar />

      {/* MAIN WRAPPER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT CONTENT */}
          <div className="lg:col-span-8 space-y-4">
            <Link
              href="/institutepublicview"
              className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
            >
              ← Back
            </Link>

            {children}
          </div>

          {/* RIGHT SIDEBAR (STICKY) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-24">
              <RightSidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
