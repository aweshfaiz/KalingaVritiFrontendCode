import Navbar from "../../../../../app/features/organisation/public/components/Navbar";
import ProfileHeader from "../../../../../app/features/organisation/public/components/ProfileHeader";
import AboutSection from "../../../../../app/features/organisation/public/components/AboutSection";
import RightSidebar from "../../../../../app/features/organisation/public/components/RightSidebar";

export default function OrganisationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#f6f3ef] min-h-screen">
      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTAINER */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT MAIN CONTENT */}
          <div className="lg:col-span-8 space-y-6">
            <ProfileHeader />
            <AboutSection />

            {/* Dynamic tab content */}
            {children}
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <RightSidebar />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
