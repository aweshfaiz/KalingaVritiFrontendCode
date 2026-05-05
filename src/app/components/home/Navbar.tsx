import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#260007] border-white/10 px-3 md:px-12 py-3 flex items-center justify-between shadow-md">
      {/* Brand Section */}
     <div className="flex items-center gap-3">
  {/* Logo */}
  <img src="/images/signup-images/kvlogo.png" alt="Logo" className="w-14 h-14" />

  {/* Text Section */}
  <div className="flex flex-col">
   <h1 className="font-serif text-3xl text-white leading-tight ">
  Kalinga vriti
</h1>

 

    <span className="text-xs font-light text-white">
Preserving culture. Empowering artists. Building legacy    </span>
  </div>
</div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Login Button - Always visible now */}
        <Link href="/auth/login">
          <button className="text-white border border-white/40 md:border-white/80 rounded-lg px-3 py-1.5 md:px-6 md:py-2 text-xs md:text-sm font-medium hover:bg-white/10 transition-all">
            Login
          </button>
        </Link>

        {/* Create Account Button - Adaptive text */}
        <Link href="/auth/signup">
          <button className="bg-gradient-to-r from-[#b91c1c] to-[#991b1b] text-white rounded-lg px-3 py-1.5 md:px-6 md:py-2.5 text-xs md:text-sm font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all">
            <span className="hidden md:inline">Create Account</span>
            <span className="md:hidden">Join</span>
          </button>
        </Link>
      </div>
    </nav>


  );
};

export default Navbar;