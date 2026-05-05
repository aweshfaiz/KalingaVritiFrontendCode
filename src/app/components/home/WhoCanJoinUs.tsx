// "use client";

// import React from "react";
// import Link from "next/link";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowRight, Crown, Mic2, Calendar, Landmark } from "lucide-react";
// import TextReveal from "../ui/TextReveal";
// import GoldenMandala from "../ui/GoldenMandalaComponent";

// type Card = {
//   title: string;
//   description: string;
//   icon: React.ElementType;
//   badge: string;
// };

// const cards: Card[] = [
//   {
//     title: "Artists & Gurus",
//     description:
//       "Stop Struggling, Get Verified. Showcase your art, build your portfolio, and connect with global opportunities.",
//     icon: Mic2,
//     badge: "For Performers",
//   },
//   {
//     title: "Event Curators",
//     description:
//       "End the Chaos. Discover curated artists, manage auditions, and host world-class cultural events effortlessly.",
//     icon: Calendar,
//     badge: "For Organizers",
//   },
//   {
//     title: "Institutions",
//     description:
//       "Preserve Legacy. Automate operations, promote your academy, and digitize your heritage for the future.",
//     icon: Landmark,
//     badge: "For Academies",
//   },
// ];

// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0 },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//       delayChildren: 0.1,
//     },
//   },
// };

// const WhoCanJoin: React.FC = () => {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative h-full flex flex-col justify-center py-16 w-full bg-gradient-to-b from-[#3d000a] to-[#1a0000] overflow-hidden">
//       {/* 
//         Background: Deep Blood Red / Maroon Theme 
//         Using a dark base (#1a0505) with blood-red ambiental glows
//       */}
//       <div className="absolute inset-0 pointer-events-none overflow-hidden">
//         {/* Top-left blood glow */}
//         <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#8a0000] opacity-20 rounded-full blur-[120px]" />
//         {/* Bottom-right gold warm glow */}
//         <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#f4c430] opacity-5 rounded-full blur-[150px]" />

//         {/* Golden Mandala Texture */}
//         <div className="absolute top-[-200px] left-[-200px] w-[800px] h-[800px] opacity-10">
//           <GoldenMandala />
//         </div>
//         <div className="absolute bottom-[-200px] right-[-200px] w-[800px] h-[800px] opacity-10 rotate-180">
//           <GoldenMandala />
//         </div>
//       </div>

//       {/* Golden decorative line */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#f4c430]/50 to-transparent" />

//       {/* Section Header */}
//       <motion.div
//         className="relative z-10 text-center px-6 max-w-4xl mx-auto mb-12"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, margin: "-100px" }}
//         variants={staggerContainer}
//       >
//         <motion.div variants={fadeInUp} className="flex justify-center mb-6">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f4c430]/30 bg-[#2a0a0a]/50 backdrop-blur-md">
//             <Crown className="w-4 h-4 text-[#f4c430]" />
//             <span className="text-[#f4c430] text-sm font-medium tracking-wider uppercase">
//               The Royal Path
//             </span>
//           </div>
//         </motion.div>

//         <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
//           <TextReveal variant="slide-up" stagger={0.06} className="justify-center" inline>
//             Who Can
//           </TextReveal>
//           {" "}
//           <TextReveal variant="slide-up" delay={0.3} stagger={0.06} className="justify-center text-[#f4c430]" inline>
//             Join?
//           </TextReveal>
//         </h2>

//         <div className="mt-6 max-w-2xl mx-auto">
//           <TextReveal
//             variant="fade-blur"
//             splitBy="word"
//             stagger={0.03}
//             delay={0.5}
//             className="text-gray-400 text-xl md:text-2xl font-light leading-relaxed justify-center text-center"
//           >
//             Whether you&apos;re an artist, guru, or curator, claim your throne in the world of classical arts.
//           </TextReveal>
//         </div>
//       </motion.div>

//       {/* Royal Cards */}
//       <motion.div
//         className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 relative z-10"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, margin: "-50px" }}
//         variants={staggerContainer}
//       >
//         {cards.map((card, index) => (
//           <motion.div
//             key={index}
//             variants={fadeInUp}
//             className="group relative h-full"
//           >
//             {/* 
//               Card Container 
//               Style: Glassmorphism on dark red, Gold border on hover 
//             */}
//             <div className="relative h-full bg-gradient-to-b from-[#4a0a0a] to-[#2a0505] border border-[#f4c430]/30 rounded-[2rem] p-1 overflow-hidden transition-all duration-500 hover:border-[#f4c430]/60 hover:shadow-[0_0_40px_rgba(244,196,48,0.15)]">

//               {/* Inner content wrapper */}
//               <div className="relative h-full bg-[#1a0505]/40 rounded-[1.8rem] p-8 flex flex-col items-center text-center backdrop-blur-md overflow-hidden">

//                 {/* Glow effect moving behind */}
//                 <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#f4c430]/40 to-transparent group-hover:via-[#f4c430]/90 transition-all duration-700" />

//                 {/* Badge */}
//                 <span className="mb-8 inline-block px-3 py-1 rounded text-xs font-semibold tracking-widest text-[#f4c430] bg-[#f4c430]/10 border border-[#f4c430]/30 uppercase">
//                   {card.badge}
//                 </span>

//                 {/* Illustration with Golden Halo */}
//                 <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
//                   {/* Rotating golden ring */}
//                   <div className="absolute inset-0 border border-dashed border-[#f4c430]/40 rounded-full animate-[spin_10s_linear_infinite]" />
//                   <div className="absolute inset-2 border border-[#f4c430]/20 rounded-full" />

//                   {/* Icon Container */}
//                   <div className="relative w-20 h-20 bg-gradient-to-br from-[#f4c430] to-[#b48000] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(244,196,48,0.3)] group-hover:scale-110 transition-transform duration-500">
//                     <div className="absolute inset-[2px] bg-[#1a0505] rounded-full flex items-center justify-center">
//                       <card.icon className="w-10 h-10 text-[#f4c430]" strokeWidth={1.5} />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Text Content */}
//                 <h3 className="font-heading text-3xl font-bold text-[#fdfbf7] mb-4 group-hover:text-[#f4c430] transition-colors">
//                   {card.title}
//                 </h3>
//                 <p className="text-stone-300 leading-relaxed mb-8 flex-grow">
//                   {card.description}
//                 </p>

//                 {/* CTA Button */}
//                 <Link href="/auth/signup" className="w-full">
//                   <button className="w-full py-4 rounded-xl border border-[#f4c430]/30 text-[#f4c430] font-medium hover:bg-[#f4c430] hover:text-[#1a0505] transition-all duration-300 flex items-center justify-center gap-2 group/btn">
//                     Start Journey
//                     <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//     </section>
//   );
// };

// export default WhoCanJoin;


// import React from 'react';
// import { User, Calendar, GraduationCap, ArrowRight } from 'lucide-react';

// const WhoCanJoinUs = () => {
//   const cards = [
//     {
//       title: "Artist",
//       description: "Stop Struggling, Get Verified, Showcase your art, build your portfolio, and connect with opportunities.",
//       icon: <User className="w-8 h-8 text-white" />,
//       iconBg: "bg-[#b21e1e]", // Red
//       buttonBg: "bg-gradient-to-r from-[#d32f2f] to-[#8a1515]",
//       borderColor: "border-t-[#b21e1e]",
//     },
//     {
//       title: "Event Organizers",
//       description: "End the Chaos, Discover artists, post auditions, and manage cultural events effortlessly.",
//       icon: <Calendar className="w-8 h-8 text-white" />,
//       iconBg: "bg-[#006432]", // Green
//       buttonBg: "bg-gradient-to-r from-[#1b8a4d] to-[#0a4d29]",
//       borderColor: "border-t-[#006432]",
//     },
//     {
//       title: "Institutions",
//       description: "Preserve Legacy, Automate work, Promote your classes, art, culture, tradition, and heritage.",
//       icon: <GraduationCap className="w-8 h-8 text-white" />,
//       iconBg: "bg-[#b87300]", // Gold/Ochre
//       buttonBg: "bg-gradient-to-r from-[#d98b00] to-[#8c5a00]",
//       borderColor: "border-t-[#b87300]",
//     }
//   ];

//   return (
//     <section className="bg-[#fffcf7] py-20 px-6 font-sans">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Header Section */}
//         <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
//           Who Can Join?
//         </h2>
//         <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-16">
//           Whether you're a dancer, guru, organizer, or institution, there's a place for you in our vibrant community
//         </p>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {cards.map((card, index) => (
//             <div 
//               key={index} 
//               className={`bg-white rounded-[2rem] p-8 shadow-xl border-t-[6px] ${card.borderColor} flex flex-col items-start text-left transition-transform duration-300 hover:-translate-y-2`}
//             >
//               {/* Icon Container */}
//               <div className={`${card.iconBg} p-4 rounded-2xl shadow-lg mb-8`}>
//                 {card.icon}
//               </div>

//               {/* Text Content */}
//               <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4">
//                 {card.title}
//               </h3>
//               <p className="text-gray-500 leading-relaxed mb-10 flex-grow">
//                 {card.description}
//               </p>

//               {/* Action Button */}
//               <button className={`w-full ${card.buttonBg} text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-opacity hover:opacity-90`}>
//                 Join Now <ArrowRight size={18} />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhoCanJoinUs;


// import React from 'react';
// import { User, Calendar, GraduationCap, ArrowRight } from 'lucide-react';

// const WhoCanJoinUs = () => {
//   const cards = [
//     {
//       title: "Artist",
//       description: "Stop Struggling, Get Verified, Showcase your art, build your portfolio, and connect with opportunities.",
//       icon: <User className="w-8 h-8 text-white" />,
//       // Matches the specific red shade and shadow from the image
//       iconBg: "bg-[#A92323] shadow-[0_10px_20px_rgba(169,35,35,0.3)]", 
//       buttonBg: "bg-[#A92323]",
//       borderColor: "border-t-[#A92323]",
//     },
//     {
//       title: "Event Organizers",
//       description: "End the Chaos, Discover artists, post auditions, and manage cultural events effortlessly.",
//       icon: <Calendar className="w-8 h-8 text-white" />,
//       // Matches the specific green shade and shadow from the image
//       iconBg: "bg-[#0B6E36] shadow-[0_10px_20px_rgba(11,110,54,0.3)]", 
//       buttonBg: "bg-[#0B6E36]",
//       borderColor: "border-t-[#0B6E36]",
//     },
//     {
//       title: "Institutions",
//       description: "Preserve Legacy, Automate work, Promote your classes, art, culture, tradition, and heritage.",
//       icon: <GraduationCap className="w-8 h-8 text-white" />,
//       // Matches the specific gold/ochre shade and shadow from the image
//       iconBg: "bg-[#B57900] shadow-[0_10px_20px_rgba(181,121,0,0.3)]", 
//       buttonBg: "bg-[#B57900]",
//       borderColor: "border-t-[#B57900]",
//     }
//   ];

//   return (
//     <section className="bg-[#FFFCF7] py-20 px-6 font-sans">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Header Section */}
//         <h2 className="text-2xl md:text-3xl font-medium text-[#2D3134] mb-4">
//           Who Can Join?
//         </h2>
//         <p className="text-[#6B7280] text-lg md:text-xl max-w-4xl mx-auto mb-16 leading-relaxed">
//           Whether you're a dancer, guru, organizer, or institution, there's a place for you in our vibrant community
//         </p>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           {cards.map((card, index) => (
//             <div 
//               key={index} 
//               className={`bg-white rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-t-[5px] ${card.borderColor} flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(0,0,0,0.1)]`}
//             >
//               {/* Icon Container - Centered and Elevated */}
//               <div className={`${card.iconBg} p-5 rounded-2xl mb-8 flex items-center justify-center transform -translate-y-2`}>
//                 {card.icon}
//               </div>

//               {/* Text Content */}
//               <h3 className="text-2xl font-bold text-[#1F2937] mb-4">
//                 {card.title}
//               </h3>
//               <p className="text-[#6B7280] text-base leading-relaxed mb-10 min-h-[80px]">
//                 {card.description}
//               </p>

//               {/* Action Button - Pill shaped with Arrow */}
//               <button className={`w-full ${card.buttonBg} text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all hover:brightness-110 active:scale-95 shadow-lg`}>
//                 Join Now 
//                 <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhoCanJoinUs;


import React from 'react';
import { User, Calendar, GraduationCap, ArrowRight, Star, Clock, Target } from 'lucide-react';
import Link from 'next/link';
const WhoCanJoinUs = () => {
  const cards = [
    {
      title: "Artist",
      description: "Stop Struggling, Get Verified, Showcase your art, build your portfolio, and connect with opportunities.",
      icon: <User className="w-6 h-6 text-white" />,
      iconBg: "bg-[#A92323] shadow-[0_8px_15px_rgba(169,35,35,0.3)]",
      buttonBg: "bg-[#A92323]",
      borderColor: "border-t-[#A92323]",
    },
    {
      title: "Event Organizers",
      description: "End the Chaos, Discover artists, post auditions, and manage cultural events effortlessly.",
      icon: <Calendar className="w-6 h-6 text-white" />,
      iconBg: "bg-[#0B6E36] shadow-[0_8px_15px_rgba(11,110,54,0.3)]",
      buttonBg: "bg-[#0B6E36]",
      borderColor: "border-t-[#0B6E36]",
    },
    {
      title: "Institutions",
      description: "Preserve Legacy, Automate work, Promote your classes, art, culture, tradition, and heritage.",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      iconBg: "bg-[#B57900] shadow-[0_8px_15px_rgba(181,121,0,0.3)]",
      buttonBg: "bg-[#B57900]",
      borderColor: "border-t-[#B57900]",
    }
  ];

  return (
    <div className="w-full">
      {/* SECTION 1: Who Can Join (Reduced Size) */}
      <section className="bg-white py-16 px-6 relative">
        {/* Top Wave Curve */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
          <svg className="relative block w-full h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.77,166.16-16.53,248.16,11.21,89.92,30.45,182.83,43.3,275.83,44.24V0H0V46.29C31.23,65.69,153.29,104.1,274.1,108.25c40.42,1.39,81.1-1.35,121.3-8.11,62.36-10.45,124.06-31.57,186-43.7,103.85-20.35,210-18.47,313,9.54,97.71,26.58,198,37.28,299,35.79V0H0V120H1200V0Z" fill="#800020"></path>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto text-center pt-10">
          <h2 className="text-4xl font-semibold text-[#1F2937] mb-3">Who Can Join?</h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto mb-12">
            Whether you're a dancer, guru, organizer, or institution, there's a place for you in our vibrant community
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`bg-white rounded-[2rem] p-8 shadow-xl border-t-[4px] ${card.borderColor} flex flex-col items-center text-center transition-transform hover:-translate-y-2`}
              >
                <div className={`${card.iconBg} p-4 rounded-xl mb-6 flex items-center justify-center`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 h-12">
                  {card.description}
                </p>
                
               <Link
  href="/auth/signup"
  className={`w-full ${card.buttonBg} text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all`}
>
  Join Now <ArrowRight size={18} />
</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BANNER - NEW ADDITION */}


      {/* SECTION 2: Legacy Section (Exact Match) */}
      <section className="bg-gradient-to-b from-white via-[#FFF9E5] to-[#FFD700]/20 py-20 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-light text-[#1F2937] mb-2">Culture is not just a past</h2>
          <h3 className="text-4xl italic font-serif mb-10">
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-green-700 bg-clip-text text-transparent">
              it's a legacy
            </span>
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto mb-16">
            Uniting Artist's, Institution's, Performing Arts, Event Organiser's, Temples and Heritage Sites, on
            one trusted platform where legacy meets the future—preserving tradition while building
            sustainable growth in the digital age.
          </p>

          {/* Circle Icons Container */}
          <div className="flex justify-center items-center gap-8 md:gap-12 mb-6 flex-wrap">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#A92323] shadow-lg flex items-center justify-center">
                <Star className="text-white w-7 h-7" fill="white" />
              </div>
              <span className="text-xs font-bold text-[#A92323] uppercase tracking-widest">Heritage</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#B57900] shadow-lg flex items-center justify-center">
                <Clock className="text-white w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-[#B57900] uppercase tracking-widest">Culture</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-[#0B6E36] shadow-lg flex items-center justify-center">
                <Target className="text-white w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-[#0B6E36] uppercase tracking-widest">Community</span>
            </div>
          </div>
        </div>

        {/* Bottom Curve wave */}
        <div className="hidden md:block absolute bottom-0 left-0 w-full  pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 100"
            className="w-full h-20 md:h-24 lg:h-28"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              fill="rgb(255, 255, 255)"
              d="M0,64L80,53.3C160,43,320,21,480,21.3C640,21,800,43,960,48C1120,53,1280,43,1360,37.3L1440,32L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"
            />
          </svg>
        </div>
      </section>
    </div>
  );
};

export default WhoCanJoinUs;