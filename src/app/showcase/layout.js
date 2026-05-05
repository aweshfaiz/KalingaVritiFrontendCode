// app/dashboard/layout.js
"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
export default function DashboardLayout({ children }) {
 const pathname = usePathname();

  const isActive = (path) => pathname === path;
  return (
    
    <div className="relative  min-h-screen bg-[#FFF8F0] overflow-hidden">
   {/* ===== TOPBAR ===== */}
       <header className="fixed top-0 z-10 w-full ">
<div className="bg-linear-to-b from-[#8D0202] to-[#3B0202] w-full h-42.5 ">

</div>
<div className="w-full bg-white h-42.5 border-b-2 border-black">
<span className="border-2 border-white top-27.5 left-12.5 absolute h-32 w-32 rounded-full bg-red-900  ">
  
</span>
 
<div className="flex"> 
 
<div className="py-20 pl-12  "> 
<h1 className="text-2xl">Name of the page</h1>
<p className="text-gray-500">Short Description</p>
<p className="text-red-[#4B0606]">
  <img src="/images/showcasetopbar-images/globeicon.png" className="inline mr-2"/>
  www.nrityautsav.org</p>
</div>
<div className="    h-8 flex justify-end items-center gap-4 ml-auto mt-8 mr-8">
  <button className="border-2 rounded-md px-5 py-1 flex items-center gap-2">
    <img src="/images/showcasetopbar-images/shareicon.png"/>Share</button>
  <button className="border-2 rounded-md px-5 py-1 flex items-center gap-2">
    <img src="/images/showcasetopbar-images/editicon.png"/>Edit Page</button>
</div>
 </div>
</div>
       </header>
       

      {/* ===== RIGHT SECTION ===== */}
      <div className="flex-1 flex   ">
{/* ===== SIDEBAR ===== */}
      <aside className="fixed  z-20 top-87.5 w-64 h-64 bg-white my-4  ml-6 shadow p-4 rounded-2xl">
 
        <nav className="space-y-2">
          <Link
      href="/showcase-module/showcasedashboard"
      className={`group block px-4 py-2 rounded-lg
        ${isActive("/showcase-module/showcasedashboard")
          ? "bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white"
          : "hover:bg-gray-100"}
      `}
    >
    <img
  src="/images/showcasesidebar-svgs/dashboard.svg"
  className={`inline mr-2 ${
    isActive("/showcase-module/showcasedashboard")
      ? "brightness-100 invert"
      : "brightness-0"
  }`}
  alt="Dashboard"
/>

      Dashboard
    </Link>

           <Link
      href="/showcase-module/showcasepost"
      className={`group block px-4 py-2 rounded-lg
        ${isActive("/showcase-module/showcasepost")
          ? "bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white"
          : "hover:bg-gray-100"}
      `}
    >
      <img
        src="/images/showcasesidebar-svgs/post.svg"
        className={`inline mr-2 filter ${
          isActive("/showcase-module/showcasepost")
           ? " brightness-100 invert  "
            : "brightness-0   "
        }`}
      />
      Post
    </Link>
   

           <Link
      href="/showcase-module/showcasemessage"
      className={`group block px-4 py-2 rounded-lg
        ${isActive("/showcase-module/showcasemessage")
          ? "bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white"
          : "hover:bg-gray-100"}
      `}
    >
      <img
        src="/images/showcasesidebar-svgs/message.svg"
        className={`inline mr-2 filter ${
          isActive("/showcase-module/showcasemessage")
         ? " brightness-100 invert  "
            : "brightness-0   "
        }`}
      />
      Message
    </Link>

          <Link
      href="/showcase-module/showcaseactivity"
      className={`group block px-4 py-2 rounded-lg
        ${isActive("/showcase-module/showcaseactivity")
          ? "bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white"
          : "hover:bg-gray-100"}
      `}
    >
      <img
        src="/images/showcasesidebar-svgs/activity.svg"
        className={`inline mr-2 filter ${
          isActive("/showcase-module/showcaseactivity")
           ? " brightness-100 invert  "
            : "brightness-0   "
        }`}
      />
      Activity
    </Link>

            <Link
      href="/showcase-module/showcasesettings"
      className={`group block px-4 py-2 rounded-lg
        ${isActive("/showcase-module/showcasesettings")
          ? "bg-linear-to-b from-[#C62828] to-[#5D0E0E] text-white"
          : "hover:bg-gray-100"}
      `}
    >
      <img
        src="/images/showcasesidebar-svgs/settings.svg"
        className={`inline mr-2 filter ${
          isActive("/showcase-module/showcasesettings")
            ? " brightness-100 invert  "
            : "brightness-0   "
        }`}
      />
      Settings
    </Link>
        </nav>
      </aside>
        

        {/* ===== CENTER CONTENT (CHANGES) ===== */}
        <main className="px-6 pb-6 ml-62.5 mt-85">
           {children}
        </main>

      </div>
    </div>
  );
}
