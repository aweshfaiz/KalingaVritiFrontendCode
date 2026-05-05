// "use client";

// import Link from "next/link";
// import Image from "next/image";
// import React, { useMemo, useState, useEffect } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import FloatingParticles from "../ui/FloatingParticles";
// import FlashCard from "./FlashCard";

// /* ═══════════════════════════════════════════════
//    ANIMATION VARIANTS
//    ═══════════════════════════════════════════════ */

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1, delayChildren: 0.2 },
//   },
// };

// const fadeInUp = {
//   hidden: { opacity: 0, y: 28 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
//   },
// };

// const wordReveal = {
//   hidden: { opacity: 0, y: 40, rotateX: -30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     rotateX: 0,
//     transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
//   },
// };

// const scaleIn = {
//   hidden: { opacity: 0, scale: 0.88 },
//   visible: {
//     opacity: 1,
//     scale: 1,
//     transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
//   },
// };

// /* ═══════════════════════════════════════════════
//    GALLERY CONFIG — asymmetric bento layout
//    ═══════════════════════════════════════════════ */

// const galleryItems = [
//   {
//     src: "Classical-Dances.webp",
//     label: "Classical Grace",
//     span: "md:col-span-2 md:row-span-2",
//     height: "h-52 md:h-[420px]",
//   },
//   {
//     src: "Ellora-Caves.webp",
//     label: "Temple Heritage",
//     span: "md:col-span-1 md:row-span-1",
//     height: "h-44 md:h-[200px]",
//   },
//   {
//     src: "odissi_texture.png",
//     label: "Living Tradition",
//     span: "md:col-span-1 md:row-span-1",
//     height: "h-44 md:h-[200px]",
//   },
//   {
//     src: "crowd-of-young-and-elderly-men-and-women-in-trendy-hipster-clothes-vector-id1202344480.jpg",
//     label: "Community Spirit",
//     span: "md:col-span-2 md:row-span-1",
//     height: "h-44 md:h-[200px]",
//   },
// ];

// /* ═══════════════════════════════════════════════
//    FLOATING PARTICLES
//    ═══════════════════════════════════════════════ */



// /* ═══════════════════════════════════════════════
//    ANIMATED BACKGROUND
//    ═══════════════════════════════════════════════ */

// const AnimatedGradient: React.FC = () => {
//   const shouldReduceMotion = useReducedMotion();
//   return (
//     <div className="absolute inset-0">
//       <div className="absolute inset-0 bg-gradient-to-b from-[#0d0002] via-[#3a0010] to-[#6a001a]" />

//       {/* Gold ambience */}
//       <motion.div
//         className="absolute top-1/4 -left-24 w-[500px] h-[500px] bg-[#f4c430]/8 rounded-full blur-[100px]"
//         animate={
//           shouldReduceMotion
//             ? {}
//             : { scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3], x: [0, 15, 0] }
//         }
//         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//       />

//       {/* Crimson ambience */}
//       <motion.div
//         className="absolute bottom-1/3 -right-24 w-[500px] h-[500px] bg-[#7A0027]/30 rounded-full blur-[100px]"
//         animate={
//           shouldReduceMotion
//             ? {}
//             : {
//               scale: [1.05, 0.95, 1.05],
//               opacity: [0.3, 0.2, 0.3],
//               x: [0, -15, 0],
//             }
//         }
//         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//       />

//       {/* Vignette */}
//       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)]" />
//     </div>
//   );
// };

// /* ═══════════════════════════════════════════════
//    HERO SECTION
//    ═══════════════════════════════════════════════ */

// const HeroSection: React.FC = () => {
//   const shouldReduceMotion = useReducedMotion();
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <section className="relative w-full text-white overflow-hidden">
//       <AnimatedGradient />
//       <FloatingParticles />

//       {/* Decorative pattern — top right */}
//       <motion.div
//         className="absolute top-0 right-0 w-60 md:w-[420px] opacity-[0.10] pointer-events-none"
//         initial={{ opacity: 0, x: 80 }}
//         animate={{ opacity: 0.1, x: 0 }}
//         transition={{ duration: 1.4, ease: "easeOut" }}
//       >
//         <Image
//           src="/images/herosection-images/homedown.png"
//           alt=""
//           width={500}
//           height={500}
//           className="object-contain"
//           priority
//         />
//       </motion.div>

//       {/* Decorative pattern — bottom left */}
//       <motion.div
//         className="absolute bottom-60 -left-12 w-52 md:w-[340px] opacity-[0.06] pointer-events-none rotate-180"
//         initial={{ opacity: 0, x: -80 }}
//         animate={{ opacity: 0.06, x: 0 }}
//         transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
//       >
//         <Image
//           src="/images/herosection-images/homedown.png"
//           alt=""
//           width={500}
//           height={500}
//           className="object-contain"
//         />
//       </motion.div>

//       {/* ═══ NAVBAR ═══ */}
//       <motion.nav
//         className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
//           ? "bg-[#0d0002]/85 backdrop-blur-xl shadow-2xl shadow-black/30 py-3"
//           : "bg-transparent py-5"
//           }`}
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//       >
//         <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
//           <Link href="/" className="flex items-center gap-3 group">
//             <motion.div
//               whileHover={{ rotate: 360 }}
//               transition={{ duration: 0.6 }}
//             >
//               <Image
//                 src="/images/signup-images/kvlogo.png"
//                 alt="Kalinga Vriti Logo"
//                 width={45}
//                 height={45}
//                 className="object-contain"
//               />
//             </motion.div>
//             <span className="text-xl md:text-2xl font-heading font-semibold tracking-wide group-hover:text-[#f4c430] transition-colors duration-300">
//               Kalinga Vriti
//             </span>
//           </Link>

//           <div className="flex items-center gap-3 md:gap-4">
//             <Link href="/auth/login">
//               <motion.button
//                 className="relative border border-white/30 px-5 md:px-7 py-2.5 rounded-full text-sm font-medium overflow-hidden group"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <span className="relative z-10 group-hover:text-[#1a0005] transition-colors duration-300">
//                   Login
//                 </span>
//                 <motion.div
//                   className="absolute inset-0 bg-white"
//                   initial={{ x: "-100%" }}
//                   whileHover={{ x: 0 }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </motion.button>
//             </Link>
//             <Link href="/auth/signup">
//               <motion.button
//                 className="relative bg-gradient-to-r from-[#b91c1c] to-[#dc2626] px-5 md:px-7 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-red-900/40 overflow-hidden group"
//                 whileHover={{
//                   scale: 1.02,
//                   boxShadow: "0 20px 40px rgba(185, 28, 28, 0.4)",
//                 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <span className="relative z-10">Create Account</span>
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-r from-[#dc2626] to-[#ef4444]"
//                   initial={{ opacity: 0 }}
//                   whileHover={{ opacity: 1 }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </motion.button>
//             </Link>
//           </div>
//         </div>
//       </motion.nav>

//       {/* ═══ SPLIT HERO CONTENT ═══ */}
//       <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-16">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center min-h-[70vh]">
//           {/* ─── LEFT: Typography ─── */}
//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             animate="visible"
//           >
//             {/* Editorial tagline with pulsing dot */}
//             <motion.div variants={fadeInUp} className="mb-8">
//               <div className="inline-flex items-center gap-3">
//                 <motion.div
//                   className="w-2 h-2 rounded-full bg-[#f4c430]"
//                   animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
//                   transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
//                 />
//                 <motion.div
//                   className="h-[2px] bg-gradient-to-r from-[#f4c430] to-transparent"
//                   initial={{ width: 0 }}
//                   animate={{ width: 40 }}
//                   transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
//                 />
//                 <span className="text-[#f4c430] text-xs font-semibold tracking-[0.35em] uppercase">
//                   The Cultural Platform
//                 </span>
//               </div>
//             </motion.div>

//             {/* Main Heading — cinematic word reveal */}
//             <div style={{ perspective: "800px" }}>
//               <motion.h1
//                 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.06] tracking-tight"
//                 variants={staggerContainer}
//                 initial="hidden"
//                 animate="visible"
//               >
//                 <motion.span
//                   variants={wordReveal}
//                   className="inline-block bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent"
//                   style={{ willChange: "transform, opacity" }}
//                 >
//                   Preserving culture.
//                 </motion.span>
//                 <br />
//                 <motion.span
//                   variants={wordReveal}
//                   className="inline-block bg-gradient-to-r from-[#f4c430] via-[#fcd34d] to-[#f4c430] bg-clip-text text-transparent"
//                   style={{ willChange: "transform, opacity" }}
//                 >
//                   Empowering artists.
//                 </motion.span>
//                 <br />
//                 <motion.span
//                   className="inline-block mt-1 text-white/90"
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{
//                     delay: 0.9,
//                     duration: 0.7,
//                     ease: [0.22, 1, 0.36, 1] as const,
//                   }}
//                 >
//                   Building legacy
//                 </motion.span>
//               </motion.h1>
//             </div>

//             {/* Subtitle */}
//             <motion.p
//               variants={fadeInUp}
//               className="mt-8 text-base md:text-lg text-stone-400 max-w-lg leading-relaxed"
//             >
//               Bringing{" "}
//               <span className="text-stone-200 font-medium">Artists</span>,{" "}
//               <span className="text-stone-200 font-medium">Gurus</span>,{" "}
//               <span className="text-stone-200 font-medium">Institutions</span>,{" "}
//               <span className="text-stone-200 font-medium">Academies</span> &{" "}
//               <span className="text-stone-200 font-medium">Cultural NGO’s</span> &{" "}

//               <span className="text-stone-200 font-medium">Temples and Heritage Site</span> &{" "}
//               <span className="text-stone-200 font-medium">
//                 Event Organisers
//               </span>{" "}
//               together to strengthen the art, culture, tradition and heritage
//               ecosystem.
//             </motion.p>

//             {/* CTA */}
//             <motion.div
//               variants={fadeInUp}
//               className="mt-10 flex flex-wrap items-center gap-5"
//             >
//               <Link href="/community">
//                 <motion.button
//                   className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-[#f4c430] to-[#fbbf24] text-[#1a0005] font-semibold text-base shadow-2xl shadow-[#f4c430]/25 overflow-hidden"
//                   whileHover={{
//                     scale: 1.05,
//                     boxShadow: "0 25px 50px rgba(244, 196, 48, 0.4)",
//                   }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   <span className="relative z-10 flex items-center gap-2">
//                     Join Community
//                     <motion.svg
//                       className="w-5 h-5"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                       animate={{ x: [0, 5, 0] }}
//                       transition={{ duration: 1.5, repeat: Infinity }}
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M13 7l5 5m0 0l-5 5m5-5H6"
//                       />
//                     </motion.svg>
//                   </span>
//                   {/* Shimmer */}
//                   <motion.div
//                     className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full"
//                     animate={{ translateX: ["-100%", "200%"] }}
//                     transition={{
//                       duration: 3,
//                       repeat: Infinity,
//                       repeatDelay: 2,
//                       ease: "easeInOut",
//                     }}
//                   />
//                 </motion.button>
//               </Link>

//               <Link href="/about">
//                 <motion.button
//                   className="group px-8 py-4 rounded-full border-2 border-white/20 text-white font-medium text-base hover:border-white/50 transition-colors duration-300 flex items-center gap-2"
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   Learn More
//                   <svg
//                     className="w-5 h-5 group-hover:translate-x-1 transition-transform"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M9 5l7 7-7 7"
//                     />
//                   </svg>
//                 </motion.button>
//               </Link>
//             </motion.div>
//           </motion.div>

//           {/* ─── RIGHT: Featured Image ─── */}
//           <motion.div
//             variants={scaleIn}
//             initial="hidden"
//             animate="visible"
//             className="relative flex justify-center lg:justify-end"
//           >
//             {/* Ambient glow — breathing pulse */}
//             <motion.div
//               className="absolute w-[80%] h-[80%] top-[10%] rounded-3xl bg-[#f4c430]/[0.04] blur-[60px]"
//               animate={{ opacity: [0.4, 0.7, 0.4], scale: [0.98, 1.02, 0.98] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             />

//             <div className="relative w-full max-w-sm md:max-w-md lg:max-w-lg">
//               {/* Gold border frame — breathing glow */}
//               <motion.div
//                 className="absolute -inset-[3px] rounded-2xl bg-gradient-to-br from-[#f4c430]/60 via-[#f4c430]/20 to-[#f4c430]/60"
//                 animate={{ opacity: [0.5, 1, 0.5] }}
//                 transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
//               />

//               <div className="relative rounded-2xl overflow-hidden bg-[#0d0002] shadow-2xl shadow-black/50 aspect-[3/4]">
//                 <FlashCard />
//               </div>

//               {/* Rotating accent rings */}
//               <motion.div
//                 className="absolute -top-5 -right-5 w-20 h-20 border border-[#f4c430]/15 rounded-full"
//                 animate={shouldReduceMotion ? {} : { rotate: 360 }}
//                 transition={{
//                   duration: 20,
//                   repeat: Infinity,
//                   ease: "linear",
//                 }}
//               />
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* ═══ BENTO GALLERY — asymmetric layout ═══ */}
//       <motion.div
//         className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-10"
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, margin: "-60px" }}
//         variants={staggerContainer}
//       >
//         {/* Section label */}
//         <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
//           <motion.div
//             className="h-[1px] bg-gradient-to-r from-[#f4c430]/60 to-transparent"
//             initial={{ width: 0 }}
//             whileInView={{ width: 48 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, ease: "easeOut" }}
//           />
//           <span className="text-[#f4c430]/60 text-[11px] font-semibold tracking-[0.3em] uppercase">
//             Snapshots
//           </span>
//           <motion.div
//             className="flex-1 h-[1px] bg-white/[0.06]"
//             initial={{ scaleX: 0, transformOrigin: "left" }}
//             whileInView={{ scaleX: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
//           />
//         </motion.div>

//         {/* Bento Grid — 4 columns, asymmetric */}
//         <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:gap-4">
//           {galleryItems.map((item, i) => (
//             <motion.div
//               key={i}
//               variants={{
//                 hidden: { opacity: 0, y: 30, rotate: i % 2 === 0 ? -1.5 : 1.5 },
//                 visible: {
//                   opacity: 1,
//                   y: 0,
//                   rotate: 0,
//                   transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
//                 },
//               }}
//               whileHover={{ y: -6, scale: 1.02, rotate: 0 }}
//               transition={{ type: "spring", stiffness: 300, damping: 20 }}
//               className={`group relative ${item.span} ${item.height} rounded-xl overflow-hidden cursor-pointer`}
//             >
//               {/* Gold border on hover */}
//               <div className="absolute -inset-[1px] bg-gradient-to-br from-[#f4c430]/40 via-transparent to-[#f4c430]/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

//               <div className="relative h-full w-full rounded-xl overflow-hidden bg-[#0d0002]">
//                 <Image
//                   src={`/images/herosection-images/${item.src}`}
//                   alt={item.label}
//                   fill
//                   className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                 />

//                 {/* Overlay gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#0d0002]/90 via-[#0d0002]/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />

//                 {/* Shine sweep */}
//                 <motion.div
//                   className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full"
//                   whileHover={{ translateX: "200%" }}
//                   transition={{ duration: 0.7 }}
//                 />

//                 {/* Label */}
//                 <div className="absolute bottom-3 left-3 z-10">
//                   <span className="text-white/80 text-xs font-medium tracking-wide group-hover:text-[#f4c430] transition-colors duration-300">
//                     {item.label}
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//       {/* ═══ ANIMATED BOTTOM WAVE ═══ */}
//       <div className="relative w-full mt-6 z-10">
//         <svg
//           viewBox="0 0 1440 120"
//           className="w-full h-auto block"
//           preserveAspectRatio="none"
//           style={{ marginBottom: "-2px" }}
//         >
//           <defs>
//             <linearGradient
//               id="heroWaveGradient"
//               x1="0%"
//               y1="0%"
//               x2="100%"
//               y2="0%"
//             >
//               <stop offset="0%" stopColor="#3d000a" />
//               <stop offset="50%" stopColor="#2a0005" />
//               <stop offset="100%" stopColor="#3d000a" />
//             </linearGradient>
//           </defs>

//           <motion.path
//             fill="url(#heroWaveGradient)"
//             d="M0,62 Q180,110 360,62 T720,62 T1080,62 T1440,62 L1440,120 L0,120 Z"
//             animate={{
//               d: shouldReduceMotion
//                 ? [
//                   "M0,62 Q180,90 360,62 T720,62 T1080,62 T1440,62 L1440,120 L0,120 Z",
//                   "M0,70 Q180,34 360,70 T720,70 T1080,70 T1440,70 L1440,120 L0,120 Z",
//                   "M0,62 Q180,90 360,62 T720,62 T1080,62 T1440,62 L1440,120 L0,120 Z",
//                 ]
//                 : [
//                   "M0,62 Q180,110 360,62 T720,62 T1080,62 T1440,62 L1440,120 L0,120 Z",
//                   "M0,78 Q180,20 360,78 T720,78 T1080,78 T1440,78 L1440,120 L0,120 Z",
//                   "M0,62 Q180,110 360,62 T720,62 T1080,62 T1440,62 L1440,120 L0,120 Z",
//                 ],
//             }}
//             transition={{
//               duration: shouldReduceMotion ? 9 : 6.5,
//               repeat: Infinity,
//               repeatType: "mirror",
//               ease: "easeInOut",
//               times: [0, 0.5, 1],
//             }}
//           />

//           <motion.path
//             fill="#2a0005"
//             opacity={0.7}
//             d="M0,80 Q240,40 480,80 T960,80 T1440,80 L1440,120 L0,120 Z"
//             animate={{
//               d: shouldReduceMotion
//                 ? [
//                   "M0,80 Q240,52 480,80 T960,80 T1440,80 L1440,120 L0,120 Z",
//                   "M0,72 Q240,96 480,72 T960,72 T1440,72 L1440,120 L0,120 Z",
//                   "M0,80 Q240,52 480,80 T960,80 T1440,80 L1440,120 L0,120 Z",
//                 ]
//                 : [
//                   "M0,80 Q240,40 480,80 T960,80 T1440,80 L1440,120 L0,120 Z",
//                   "M0,68 Q240,110 480,68 T960,68 T1440,68 L1440,120 L0,120 Z",
//                   "M0,80 Q240,40 480,80 T960,80 T1440,80 L1440,120 L0,120 Z",
//                 ],
//             }}
//             transition={{
//               duration: shouldReduceMotion ? 7 : 4.8,
//               repeat: Infinity,
//               repeatType: "mirror",
//               ease: "easeInOut",
//               delay: 0.3,
//               times: [0, 0.5, 1],
//             }}
//           />
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;
// import React from 'react';
// import Navbar from './Navbar';
// const HeroSection = () => {
//   return (
//     <section className="relative w-full min-h-screen bg-gradient-to-b from-[#260007] via-[#260007] to-[#A20228]  flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 overflow-hidden">

//       {/* Left Content Side */}
//       <div className="w-full md:w-1/2 flex flex-col z-10 space-y-8 pl-10">
//         <h1 className="text-4xl md:text-2xl lg:text-3xl font-heading text-white leading-relaxed max-w-md ">
//           Find verified opportunities, trusted connections, and recognition to grow your artistic journey
//         </h1>

//         <div className="flex flex-col space-y-4 max-w-md">
//           {/* Google Button */}
//           <button className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-full font-semibold hover:bg-gray-100 transition-colors">
//             <img 
//               src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" 
//               alt="Google" 
//               className="w-6 h-6" 
//             />
//             Continue with Google
//           </button>

//           {/* Email Button */}
//           <button className="flex items-center justify-center gap-3 bg-[#db4f4f] text-white py-4 px-6 rounded-full font-semibold hover:bg-[#c44545] transition-colors">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
//             </svg>
//             Sign in with Email
//           </button>
//         </div>

//         <div className="space-y-6 text-white/80 text-sm">
//           <p className="max-w-sm">
//             By continuing, you agree to our <span className="underline cursor-pointer">Terms</span>, <span className="underline cursor-pointer">Privacy Policy</span>, and <span className="underline cursor-pointer">Cultural Community Guidelines</span>.
//           </p>

//           <p className="text-base font-medium">
//             Don't have an account? <span className="underline cursor-pointer text-white">Sign In</span>
//           </p>
//         </div>
//       </div>

//       {/* Right Image Gallery Side */}
//       <div className="w-full md:w-1/2 mt-12 md:mt-0 relative h-[600px] md:h-[700px]">
//         {/* Grid Container for Staggered Look */}
//         <div className="grid grid-cols-2 gap-4 h-full">

//           {/* Top Left Image */}
//           <div className="flex items-end justify-end">
//              <div className="w-64 h-64 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                 <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_23 PM.webp" alt="Dancer" className="w-full h-full object-cover" />
//              </div>
//           </div>

//           {/* Top Right Image */}
//           <div className="flex items-center">
//              <div className="w-56 h-72 rounded-[40px] border  border-white overflow-hidden shadow-2xl">
//                 <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_42 PM.webp" alt="Traditional Art" className="w-full h-full object-cover" />
//              </div>
//           </div>

//           {/* Middle Centered Image (Overlapping) */}
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
//              <div className="w-60 h-60 rounded-[40px] border  border-white overflow-hidden shadow-2xl">
//                 <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_12_42 PM.webp" alt="Interaction" className="w-full h-full object-cover" />
//              </div>
//           </div>

//           {/* Bottom Left Image */}
//           <div className="flex items-start justify-end">
//              <div className="w-64 h-60 rounded-[40px] border  border-white overflow-hidden shadow-2xl">
//                 <img src="images/aboutpage-images/Gemini_Generated_Image_b02ilub02ilub02i.webp" alt="Tabla Players" className="w-full h-full object-cover" />
//              </div>
//           </div>

//           {/* Bottom Right Image */}
//           <div className="flex items-center">
//              <div className="w-64 h-72 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                 <img src="images/aboutpage-images/Gemini_Generated_Image_4al6zj4al6zj4al6.webp" alt="Hand on Drum" className="w-full h-full object-cover" />
//              </div>
//           </div>

//         </div>
//       </div>

//     </section>
//   );
// };

// export default HeroSection;


// import React from 'react';
// import Navbar from './Navbar';
// import Link from 'next/dist/client/link';

// const HeroSection = () => {
//   return (
//     <>
//       {/* Navbar added at the very top */}
//       <Navbar />

//       <section className="relative w-full min-h-screen bg-gradient-to-b from-[#260007] via-[#260007] to-[#A20228] flex flex-col md:flex-row items-center justify-between px-6 md:px-16  overflow-hidden">

//         {/* Left Content Side */}
//         <div className="w-full md:w-1/2 flex flex-col z-10 space-y-8 pl-10">
//           <h1 className="text-4xl md:text-2xl lg:text-4xl font-light text-white leading-11 pl-5 max-w-lg ">
//             Find verified opportunities, trusted connections, and recognition to grow your artistic journey
//           </h1>

//           <div className="flex flex-col space-y-4 max-w-md">
//             {/* Google Button */}
//             {/* <button className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-full font-semibold hover:bg-gray-100 transition-colors">
//               <img 
//                 src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" 
//                 alt="Google" 
//                 className="w-6 h-6" 
//               />
//               Continue with Google
//             </button> */}
//        <Link 
//   href="/auth/signup"
//   className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-sm no-underline"
// >
//   <svg 
//     xmlns="http://www.w3.org/2000/svg" 
//     viewBox="0 0 48 48" 
//     className="w-6 h-6"
//   >
//     <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
//     <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
//     <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
//     <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
//   </svg>
//   Continue with Google
// </Link>

// <Link 
//   href="/auth/signup" 
//   className="flex items-center justify-center gap-3 bg-[#ef8214] text-white py-4 px-6 rounded-full font-semibold hover:bg-[#A20228] transition-colors no-underline shadow-md"
// >
//   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path 
//       strokeLinecap="round" 
//       strokeLinejoin="round" 
//       strokeWidth="2" 
//       d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
//     />
//   </svg>
//   Sign in with Email
// </Link>
// </div>
//           <div className="space-y-6 text-white/80 text-sm">
//             <p className="max-w-sm">
//               By continuing, you agree to our <span className="underline cursor-pointer">Terms</span>, <span className="underline cursor-pointer">Privacy Policy</span>, and <span className="underline cursor-pointer">Cultural Community Guidelines</span>.
//             </p>

//            <p className="text-base font-medium text-white/80">
//   Don't have an account?{" "}
//   <Link 
//     href="/auth/signup" 
//     className="underline cursor-pointer text-white hover:text-gray-200 transition-colors"
//   >
//     Sign In
//   </Link>
// </p>
//           </div>
//         </div>

//         {/* Right Image Gallery Side */}
//         <div className="w-full md:w-1/2 mt-12 md:mt-0 relative h-[600px] md:h-[700px]">
//           {/* Grid Container for Staggered Look */}
//           <div className="grid grid-cols-2 gap-4 h-full">

//             {/* Top Left Image */}
//             <div className="flex items-end justify-end">
//                <div className="w-64 h-64 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                   <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_23 PM.webp" alt="Dancer" className="w-full h-full object-cover" />
//                </div>
//             </div>

//             {/* Top Right Image */}
//             <div className="flex items-center">
//                <div className="w-56 h-72 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                   <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_42 PM.webp" alt="Traditional Art" className="w-full h-full object-cover" />
//                </div>
//             </div>

//             {/* Middle Centered Image (Overlapping) */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
//                <div className="w-60 h-60 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                   <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_12_42 PM.webp" alt="Interaction" className="w-full h-full object-cover" />
//                </div>
//             </div>

//             {/* Bottom Left Image */}
//             <div className="flex items-start justify-end">
//                <div className="w-64 h-60 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                   <img src="images/aboutpage-images/Gemini_Generated_Image_b02ilub02ilub02i.webp" alt="Tabla Players" className="w-full h-full object-cover" />
//                </div>
//             </div>

//             {/* Bottom Right Image */}
//             <div className="flex items-center">
//                <div className="w-64 h-72 rounded-[40px] border border-white overflow-hidden shadow-2xl">
//                   <img src="images/aboutpage-images/Gemini_Generated_Image_4al6zj4al6zj4al6.webp" alt="Hand on Drum" className="w-full h-full object-cover" />
//                </div>
//             </div>

//           </div>
//         </div>

//       </section>
//     </>
//   );
// };

// export default HeroSection;



'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './Navbar';
import Link from 'next/link';

/**
 * Detect if the page is rendered inside an in-app browser (LinkedIn, Instagram,
 * Facebook, or a generic WebView). Google OAuth is blocked in these environments.
 */
function getInAppBrowserSource(): string | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent || '';

  if (/LinkedInApp/i.test(ua)) return 'LinkedIn';
  if (/Instagram/i.test(ua)) return 'Instagram';
  if (/(FBAN|FBAV)/i.test(ua)) return 'Facebook';
  if (/; wv\)/i.test(ua) || /\bwv\b/i.test(ua)) return 'this app';

  const isIOS = /iPad|iPhone|iPod/i.test(ua);
  const isSafari = /Safari/i.test(ua);
  const isChrome = /Chrome|CriOS/i.test(ua);
  const isFirefox = /FxiOS/i.test(ua);
  if (isIOS && !(isSafari || isChrome || isFirefox)) return 'this app';

  return null;
}

const HeroSection = () => {
  const [loading, setLoading] = useState(false);
  const [inAppSource, setInAppSource] = useState<string | null>(null);
  const [showInAppWarning, setShowInAppWarning] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setInAppSource(getInAppBrowserSource());
  }, []);

  const handleCopyLink = useCallback(async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      } else {
        window.prompt('Copy this link:', window.location.href);
        return;
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', window.location.href);
    }
  }, []);

  // Direct Google OAuth Handler
  const handleGoogleLogin = async () => {
    // Block OAuth inside in-app browsers
    if (inAppSource) {
      setShowInAppWarning(true);
      return;
    }

    setLoading(true);
    // Simulate login success
    setTimeout(() => {
      setLoading(false);
      // Redirect to common-feed or something
      window.location.href = '/common-feed';
    }, 1000);
  };

    return (
    <>
      {/* 1. Sticky Navbar at the top */}
      <Navbar />

      <section className="relative w-full min-h-screen bg-gradient-to-b from-[#260007] via-[#7A0027] to-[#A20228] flex flex-col md:flex-row items-center justify-between px-6 md:px-16 overflow-hidden">

        {/* Left Content Side */}
        <div className="w-full md:w-1/2 flex flex-col z-10 space-y-8 md:pl-10 text-center md:text-left">
          <h1 className="text-4xl md:text-2xl lg:text-4xl font-light text-white leading-11 md:pl-5 max-w-lg mx-auto md:mx-0">
            Find verified opportunities, trusted connections, and recognition to grow your artistic journey
          </h1>

          <div className="flex flex-col space-y-4 max-w-md mx-auto md:mx-0">
            {/* Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="flex items-center justify-center gap-3 bg-white text-gray-800 py-4 px-6 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="w-6 h-6"
              >
                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
              </svg>
              {loading ? 'Connecting...' : 'Continue with Google'}
            </button>

            {/* In-app browser warning */}
            {showInAppWarning && inAppSource && (
              <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-5 text-white space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-semibold text-sm">Open in browser to continue</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInAppWarning(false)}
                    className="text-white/60 hover:text-white transition-colors p-0.5"
                    aria-label="Dismiss"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <p className="text-sm text-white/80">
                  Google sign-in is blocked in {inAppSource}&apos;s browser.
                </p>
                <p className="text-sm text-white/70">
                  Tap the <span className="font-semibold text-white">&#8942;</span> or{' '}
                  <span className="font-semibold text-white">&#8230;</span> menu and choose{' '}
                  <span className="font-semibold text-white">Open in browser</span> to continue with Google.
                </p>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      Link copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      Copy link &mdash; paste in Chrome or Safari
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Email Signup Link */}
            <Link
              href="/auth/signup"
              className="flex items-center justify-center gap-3 border-2  text-white py-4 px-6 rounded-full font-semibold hover:bg-[#A20228] transition-colors no-underline shadow-md"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Sign up with Email
            </Link>
          </div>

          <div className="space-y-6 text-white/80 text-sm">
            <p className="max-w-sm mx-auto md:mx-0">
              By continuing, you agree to our <span className="underline cursor-pointer">Terms</span>, <span className="underline cursor-pointer">Privacy Policy</span>, and <span className="underline cursor-pointer">Cultural Community Guidelines</span>.
            </p>

            <p className="text-base font-medium text-white/80">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="underline cursor-pointer text-white hover:text-gray-200 transition-colors"
              >
                Log In
              </Link>
            </p>
          </div>
        </div>

        {/* Right Image Gallery Side */}
        <div className="w-full md:w-1/2 mt-12 md:mt-0 relative h-[500px] md:h-[700px]">
          <div className="grid grid-cols-2 gap-3 md:gap-4 h-full">

            {/* Top Left Image */}
            <div className="flex items-end justify-end">
              <div className="w-full max-w-[16rem] aspect-square rounded-[2rem] md:rounded-[40px] border border-white overflow-hidden shadow-2xl">
                <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_23 PM.webp" alt="Dancer" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Top Right Image */}
            <div className="flex items-center">
              <div className="w-full max-w-[14rem] h-[18rem] rounded-[2rem] md:rounded-[40px] border border-white overflow-hidden shadow-2xl">
                <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_42 PM.webp" alt="Traditional Art" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Middle Centered Image (Overlapping) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-40 h-40 md:w-60 md:h-60 rounded-[2rem] md:rounded-[40px] border border-white overflow-hidden shadow-2xl">
                <img src="images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_12_42 PM.webp" alt="Interaction" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Bottom Left Image */}
            <div className="flex items-start justify-end">
              <div className="w-full max-w-[16rem] h-[15rem] rounded-[2rem] md:rounded-[40px] border border-white overflow-hidden shadow-2xl">
                <img src="images/aboutpage-images/Gemini_Generated_Image_b02ilub02ilub02i.webp" alt="Tabla Players" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Bottom Right Image */}
            <div className="flex items-center">
              <div className="w-full max-w-[16rem] h-[18rem] rounded-[2rem] md:rounded-[40px] border border-white overflow-hidden shadow-2xl">
                <img src="images/aboutpage-images/Gemini_Generated_Image_4al6zj4al6zj4al6.webp" alt="Hand on Drum" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </div>

      </section>
    </>
  );
};

export default HeroSection;
