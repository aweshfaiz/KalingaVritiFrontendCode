// "use client";

// import React, { useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowRight, Sparkles, Crown, Check, User, Video, Building2, Calendar, MessageCircle, Search } from "lucide-react";
// import PremiumMenu from "./PremiumMenu";
// import GoldenMandala from "../ui/GoldenMandalaComponent";
// import TextReveal from "../ui/TextReveal";

// import FloatingParticles from "../ui/FloatingParticles";
// import Image from "next/image";

// type Feature = {
//   title: string;
//   description: string;
//   icon: React.ElementType;
//   img: string;
// };

// const features: Feature[] = [
//   {
//     title: "Profile Portfolios",
//     description: "Create stunning profiles with photos, videos and achievements.",
//     icon: User,
//     img: "/images/herosection-images/ChatGPT Image Feb 16, 2026, 12_16_11 PM.png",
//   },
//   {
//     title: "Video Gallery",
//     description: "Showcase your performances with high-quality video uploads.",
//     icon: Video,
//     img: "/images/premiumfeature-images/ChatGPT Image Feb 16, 2026, 12_17_46 PM.png",
//   },
//   {
//     title: "Institution Showcase",
//     description: "Highlight your dance academy, teachers, and success stories.",
//     icon: Building2,
//     img: "/images/premiumfeature-images/ChatGPT Image Feb 16, 2026, 12_20_44 PM.png",
//   },
//   {
//     title: "Event Posting",
//     description: "Post opportunities and manage event registrations seamlessly.",
//     icon: Calendar,
//     img: "/images/premiumfeature-images/ChatGPT Image Feb 16, 2026, 12_22_35 PM.png",
//   },
//   {
//     title: "Networking & Messaging",
//     description: "Connect and communicate with dancers and organizers directly.",
//     icon: MessageCircle,
//     img: "/images/premiumfeature-images/ChatGPT Image Feb 16, 2026, 12_26_04 PM.png",
//   },
//   {
//     title: "Opportunities Discovery",
//     description: "Find performances, workshops, and collaboration opportunities.",
//     icon: Search,
//     img: "/images/premiumfeature-images/ChatGPT Image Feb 16, 2026, 12_28_04 PM.png",
//   },
// ];

// const fadeInUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0 },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//       delayChildren: 0.2,
//     },
//   },
// };

// const PremiumFeatures: React.FC = () => {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative min-h-screen flex flex-col justify-center items-center px-4 w-full py-32 bg-[#fdfbf7]">
//       {/* 
//         Background: Royal Cream (#fdfbf7)
//         Contrast section to the dark WhoCanJoinUs. 
//         Accents: Blood Red (#8a0000) & Gold (#f4c430) 
//       */}

//       <FloatingParticles />

//       {/* Golden Mandala Pattern Overlay */}
//       <div className="absolute top-[-300px] right-[-300px] w-[900px] h-[900px] opacity-[0.03] rotate-45 pointer-events-none">
//         <GoldenMandala />
//       </div>
//       <div className="absolute bottom-[-300px] left-[-300px] w-[900px] h-[900px] opacity-[0.03] -rotate-12 pointer-events-none">
//         <GoldenMandala />
//       </div>

//       {/* Decorative Side Elements */}
//       <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#f4c430] opacity-5 rounded-full blur-[100px] pointer-events-none" />
//       <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#8a0000] opacity-5 rounded-full blur-[100px] pointer-events-none" />
//       <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#1e3a8a] opacity-[0.03] rounded-full blur-[120px] pointer-events-none" />

//       <div className="relative z-10 max-w-7xl mx-auto">

//         {/* Header */}
//         <motion.div
//           className="text-center max-w-3xl mx-auto mb-20"
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }}
//           variants={staggerContainer}
//         >
//           <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 mb-6">
//             <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[#8a0000]/10 text-[#8a0000] border border-[#8a0000]/20">
//               <Crown className="w-4 h-4" />
//               <span className="tracking-wide uppercase text-xs font-bold">Premium Experience</span>
//             </span>
//           </motion.div>

//           <h2 className="font-heading font-bold text-5xl md:text-6xl text-[#1a0505] mb-6">
//             <TextReveal variant="slide-up" stagger={0.06} className="justify-center" inline>
//               Join Us for
//             </TextReveal>
//             {" "}
//             <TextReveal variant="slide-up" delay={0.25} stagger={0.06} className="justify-center text-[#8a0000]" inline>
//               Free
//             </TextReveal>
//           </h2>

//           <div className="max-w-2xl mx-auto">
//             <TextReveal
//               variant="fade-blur"
//               splitBy="word"
//               stagger={0.03}
//               delay={0.4}
//               className="text-gray-600 text-lg md:text-xl leading-relaxed justify-center text-center"
//             >
//               Access world-class tools to elevate your art. No hidden fees, just pure opportunity.
//             </TextReveal>
//           </div>
//         </motion.div>

//         {/* Interactive Menu (CodePen Imitation) */}
//         <PremiumMenu items={features} />

//         {/* Bottom CTA */}
//         <motion.div
//           className="flex justify-center mt-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.4 }}
//         >
//           <button className="group relative px-10 py-5 bg-[#8a0000] text-white rounded-full font-bold text-lg shadow-[0_10px_30px_rgba(138,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(138,0,0,0.4)] hover:scale-105 transition-all duration-300 overflow-hidden">
//             <span className="relative z-10 flex items-center gap-3">
//               <Sparkles className="w-5 h-5 text-[#f4c430]" />
//               Start Your Free Membership
//             </span>
//             {/* Shimmer */}
//             <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-[#ffffff]/20 to-transparent" />
//           </button>
//         </motion.div>

//         {/* Trust Badges */}
//         <div className="flex justify-center gap-8 mt-12">
//           {["No credit card needed", "Instant Access"].map((text, i) => (
//             <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
//               <Check className="w-4 h-4 text-[#8a0000]" />
//               {text}
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default PremiumFeatures;


import React from 'react';
import {
  Briefcase,
  Users,
  Award,
  Video,
  MessageSquare,
  Calendar, BookOpen, Building2
} from 'lucide-react';

const ArtisticTimeline = () => {
  const features = [
    {
      title: "Opportunities, Events & Workshop Discovery",
      description: "Discover verified opportunities, cultural events, workshops, and seminars to grow your artistic career.",
      icon: <Briefcase size={20} className="text-red-800" />,
      side: 'left'
    },
    {
      title: "Global Artist Collaboration",
      description: "Find, engage, and collaborate with fellow artists from around the world.",
      icon: <Users size={20} className="text-red-800" />,
      side: 'right'
    },
    {
      title: "Professional Portfolio",
      description: "Create a strong digital identity by showcasing your achievements, skills, and artistic journey.",
      icon: <Award size={20} className="text-red-800" />,
      side: 'left'
    },
    {
      title: "Video Gallery",
      description: "Upload and present high-quality performance videos to highlight your talent visually.",
      icon: <Video size={20} className="text-red-800" />,
      side: 'right'
    },
    {
      title: "Networking, Messaging & Verified Artist Badges",
      description: "Build trusted connections, communicate directly, and gain credibility through verification.",
      icon: <MessageSquare size={20} className="text-red-800" />,
      side: 'left'
    },
    {
      title: "Hosting Events & Workshops",
      description: "Create and manage your own workshops, seminars, and cultural events with ease.",
      icon: <Calendar size={20} className="text-red-800" />,
      side: 'right'
    },
    {
      title: "Access to Kalinga Vriti's Top Cultural Content",
      description: "Explore curated cultural resources, performances, and knowledge from leading creators.",
      icon: <BookOpen size={20} className="text-red-800" />,
      side: 'left'
    },
    {
      title: "Pages for Institutions & Cultural Organizations",
      description: "Dedicated pages for academies, NGOs, temples, and heritage sites to showcase their initiatives.",
      icon: <Building2 size={20} className="text-red-800" />,
      side: 'right'
    }
  ];

  return (
    <div className="w-full bg-white py-20 px-4 font-sans overflow-hidden">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-24">
        <h1 className="text-xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-4 tracking-tight px-4">
          One Platform—Endless Artistic Possibilities
        </h1>
        <p className="text-xs md:text-lg text-gray-500 max-w-xs md:max-w-none mx-auto">
          Everything you need to succeed in Our community, all in one platform.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative max-w-6xl mx-auto">

        {/* Main Vertical Trunk Line - Visible Red */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-red-300 transform md:-translate-x-1/2" />

        <div className="space-y-0">
          {features.map((item, index) => (
            <div key={index} className="relative mb-8 md:mb-24 last:mb-0 min-h-[80px] md:min-h-[100px]">

              {/* Central Node (Dot) */}
              <div className="absolute left-4 md:left-1/2 top-6 w-3.5 h-3.5 bg-red-700 rounded-full transform -translate-x-1/2 z-30" />

              {/* THE HORIZONTAL BRANCHING LINE - Contextual for Mobile/Desktop */}
              <div
                className={`hidden md:block absolute top-[30px] h-[1.5px] bg-red-300 z-10 
                  ${item.side === 'left'
                    ? 'right-1/2 left-[8%]'
                    : 'left-1/2 right-[8%]'
                  }`}
              />

              {/* Mobile connecting line */}
              <div className="md:hidden absolute top-[30px] left-4 w-8 h-[1.5px] bg-red-300 z-10" />

              <div className={`flex items-start w-full ${item.side === 'right' ? 'md:justify-end' : 'md:justify-start'} pl-12 md:pl-0`}>

                {/* Content Card Container */}
                <div className={`w-full md:w-[42%] flex flex-col relative z-20 
                  ${item.side === 'left' ? 'items-start text-left' : 'md:items-end md:text-right items-start text-left'}`}>

                  {/* Icon Box */}
                  <div className="mb-2 md:mb-4 p-2 md:p-4 bg-[#efa8a8] rounded-xl md:rounded-2xl inline-flex items-center justify-center border border-red-100 transition-all duration-300 group-hover:scale-110 shadow-[0_0_40px_rgba(153,27,27,0.2),0_10px_20px_rgba(153,27,27,0.15)]">
                    {item.icon}
                  </div>

                  {/* Text Content */}
                  <h3 className="text-base md:text-2xl font-bold text-gray-800 mb-1 md:mb-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] md:text-base text-gray-500 leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArtisticTimeline;