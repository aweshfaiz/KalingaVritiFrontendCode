import Navbar from "./components/Navbar";
import ProfileHeader from "./components/ProfileHeader";
 import AboutSection from "./components/AboutSection";
import TabsSection from "./components/TabSection";
import RightSidebar from "./components/RightSidebar";

export default function ShowcasePublicView() {
  return (
    <div className="bg-[#f6f3ef] min-h-screen">
      <Navbar />

      <div className="w-full   mx-auto lg:grid lg:grid-cols-3 gap-24 py-8">
        {/* LEFT MAIN */}
        <div className="lg:col-span-2 space-y-6 mx-16 w-full">
          <ProfileHeader />
          <AboutSection />
          <TabsSection />
        </div>

        {/* RIGHT */}
        <RightSidebar />
      </div>
    </div>
  );
}
