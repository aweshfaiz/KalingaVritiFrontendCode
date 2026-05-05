"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, useSpring, useMotionValue, useMotionTemplate, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import { ArrowRight, Home, MessageCircle, Repeat, Heart, Share2, BadgeCheck } from "lucide-react";
import Marquee from "react-fast-marquee";
import Lenis from 'lenis';
import HeroCarousel from "./components/HeroCarousel";
import IntroHero from "./components/IntroHero";
import Navbar from "../components/home/Navbar";
/* ─────────────────────────────────────────────────────────────
   ULTRA-PREMIUM ABOUT PAGE
   Editorial Style, High-Impact Typography, Immersive Animations
───────────────────────────────────────────────────────────── */

// Navbar Component - Fixed and Minimalist
// function Navbar() {
//   return (
//     <motion.header
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 }}
//       className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-1 md:py-2 text-white pointer-events-auto bg-black/20 backdrop-blur-md border-b border-white/10"
//     >
//       <Link href="/" className="flex items-center gap-3 cursor-pointer group">
//         <motion.div whileHover={{  }} transition={{ duration: 0.6 }}>
//           <Image
//             src="/images/signup-images/kvlogo.png"
//             alt="Kalinga Vriti Logo"
//             width={45}
//             height={45}
//             className="object-contain"
//           />
//         </motion.div>

//         <span className="mix-blend-difference text-xl md:text-2xl font-heading font-semibold tracking-wide text-white group-hover:text-[#f4c430] transition-colors duration-300">
//           Kalinga Vriti
//         </span>
//       </Link>

//       <div className="mix-blend-difference flex items-center gap-8">
//         <Link
//           href="/auth/login"
//           className="text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
//         >
//           Login
//         </Link>

//         <Link
//           href="/"
//           className="flex items-center gap-2 text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
//         >
//           <span className="hidden md:inline">Home</span>
//           <Home className="w-5 h-5" />
//         </Link>
//       </div>
//     </motion.header>
//   );
// }


/* --- Custom Hooks for refined interactions --- */
function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);
  return mousePosition;
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 }
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function AboutPage() {
  // Smooth Scroll Setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
      // smoothWheel: true, // v1 often infers this or uses wheelMultiplier
      wheelMultiplier: 1.2,
      touchMultiplier: 1.1,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])


  return (
    <main className="w-full bg-[#FAFAFA] text-[#111]   selection:bg-[#f4c430] selection:text-black">

      {/* Navigation Layer */}
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          INTRO HERO - SCROLL REVEAL
      ═══════════════════════════════════════════════════════════ */}
      {/* Fixed Carousel behind everything */}
      <div className="relative h-screen">
        <HeroCarousel />
      </div>


      {/* Intro Overlay that scrolls away */}



      {/* ═══════════════════════════════════════════════════════════
          MISSION STATEMENT – EDITORIAL TYPOGRAPHY
      ═══════════════════════════════════════════════════════════ */}
      <div className="relative z-10 bg-[#FAFAFA]">
        <section className="relative py-32 md:py-40 bg-[#FAFAFA]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">

              {/* Left Sticky Title */}
              <div className="md:sticky md:top-32 md:w-1/3">
                <RevealTitle className="mb-4">
                  Not just a platform.
                </RevealTitle>
                <RevealTitle className="text-gray-300">
                  A movement.
                </RevealTitle>
              </div>

              {/* Right Content */}
              <div className="md:w-2/3 space-y-20">
                <SectionHeading
                  title="Our Mission"
                  text="To empower talent and develop a culture-tech ecosystem. We bridge the gap between ancient tradition and modern technology, eliminating financial insecurity for artists and eradicating credential fraud."
                />

                <SectionHeading
                  title="Our Vision"
                  text="To be the global digital home for Indian Classical Arts. A world where every artist has a sustainable livelihood, every lineage is verified, and our heritage thrives in the modern economy."
                />
              </div>
            </div>
          </div>
        </section>


        {/* ═══════════════════════════════════════════════════════════
          WHAT WE ENABLE – ULTRA PREMIUM
      ═══════════════════════════════════════════════════════════ */}
        <section className="relative py-36 md:py-44 bg-[radial-gradient(ellipse_at_center,_#5D1616_0%,_#3E000C_45%,_#1F0006_100%)] text-white overflow-hidden">
          {/* Subtle background texture */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

          <div className="max-w-[1300px] mx-auto px-6 md:px-12 relative z-10">
            {/* Section Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="mb-24 md:mb-32"
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-[1px] bg-[#f4c430]"
                />
                <span className="text-[#f4c430] text-xs tracking-[0.3em] uppercase font-medium">What We Enable</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-medium tracking-tight leading-[1.1]">
                Building the infrastructure<br />
                <span className="italic font-serif text-[#f4c430]">for cultural permanence.</span>
              </h2>
            </motion.div>

            {/* Offer Grid */}
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <OfferItem
                number="01"
                title="Global Networking"
                desc="Connect with verified gurus, dancers, and cultural organizations across the globe. No boundaries."
              />
              <OfferItem
                number="02"
                title="Verified Lineage"
                desc="Document your learning journey. Secure, authenticated guru-shishya connections that stand the test of time."
              />
              <OfferItem
                number="03"
                title="Merit Opportunities"
                desc="Access workshops, performances, and grants. Opportunities based on verified skill, not just connections."
              />
              <OfferItem
                number="04"
                title="Digital Archival"
                desc="Protect cultural heritage. High-fidelity preservation of performances, teachings, and history."
              />
            </div>
          </div>
        </section>


        {/* ═══════════════════════════════════════════════════════════
    STATS – OUR IMPACT
═══════════════════════════════════════════════════════════ */}
        {/* ═══════════════════════════════════════════════════════════
    STATS – OUR IMPACT (MATCHING ANIMATION STYLE)
═══════════════════════════════════════════════════════════ */}
        <section className="py-28 md:py-32 bg-[#FAFAFA]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const }}
              className="mb-14 md:mb-16"
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-[1px] bg-[#f4c430]"
                />
                <span className="text-[#1a0505] text-xs tracking-[0.3em] uppercase font-medium">
                  Our Impact
                </span>
              </div>

              <h2 className="font-heading text-4xl md:text-5xl text-[#1a0505] leading-[1.1]">
                What we’ve built
                <br />
                <span className="italic font-serif text-black/50">
                  with the community.
                </span>
              </h2>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 border-t border-black/5 pt-12">
              <StatItem value="50+" label="Verified Gurus" delay={0.05} />
              <StatItem value="2.5k+" label="Active Disciples" delay={0.12} />
              <StatItem value="5+" label="Partner Academies" delay={0.19} />
              <StatItem value="300+" label="Certified Students" delay={0.26} />
            </div>
          </div>
        </section>




        {/* ═══════════════════════════════════════════════════════════
          MANIFESTO – INTERACTIVE LIST
      ═══════════════════════════════════════════════════════════ */}
        {/* ═══════════════════════════════════════════════════════════
    MANIFESTO – OUR VOWS (MATCHES WHAT WE ENABLE)
═══════════════════════════════════════════════════════════ */}
        <section className="relative py-36 md:py-44 bg-[radial-gradient(ellipse_at_center,_#5D1616_0%,_#3E000C_45%,_#1F0006_100%)] text-white overflow-hidden">
          {/* Subtle background texture */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12">
            {/* Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="mb-16 md:mb-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-[1px] bg-[#f4c430]"
                />
                <span className="text-[#f4c430] text-xs tracking-[0.3em] uppercase font-medium">
                  Our Vows
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-medium tracking-tight leading-[1.1]">
                The principles we protect
                <br />
                <span className="italic font-serif text-[#f4c430]">
                  no matter what.
                </span>
              </h2>
            </motion.div>

            {/* Vows Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <VowCard
                title="Authenticity"
                desc="Every guru, lineage, and certification is verified. No shortcuts. No false claims."
              />
              <VowCard
                title="Fair Earnings"
                desc="Gurus retain control and earn a majority share of revenue from their work."
              />
              <VowCard
                title="Cultural Respect"
                desc="Technology supports tradition — it never replaces it."
              />
              <VowCard
                title="Privacy & Ownership"
                desc="Your data, content, and legacy belong entirely to you."
              />
              <VowCard
                title="Sustainability"
                desc="We prioritise long-term trust over rapid, unstable growth."
              />
              <VowCard
                title="Community First"
                desc="Decisions are guided by real feedback from gurus, students, and academies."
              />
            </div>
          </div>
        </section>




        {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS - VOICES OF THE COMMUNITY
      ═══════════════════════════════════════════════════════════ */}
        <TestimonialSection />

        <section className="relative h-[50vh] flex flex-col items-center justify-center text-white px-6 overflow-hidden bg-[#0F0000]">
          {/* DANCING BACKGROUND GRADIENTS (BLOOD RED) - OPTIMIZED */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-[-50%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle,rgba(138,3,3,0.4)_0%,transparent_60%)] will-change-transform"
              style={{ transform: "translate3d(0,0,0)" }}
              animate={{
                x: ["-10%", "10%", "-10%"],
                y: ["-10%", "10%", "-10%"],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="absolute bottom-[-30%] right-[-20%] w-[130%] h-[130%] bg-[radial-gradient(circle,rgba(80,0,0,0.5)_0%,transparent_60%)] will-change-transform"
              style={{ transform: "translate3d(0,0,0)" }}
              animate={{
                x: ["10%", "-10%", "10%"],
                y: ["10%", "-10%", "10%"],
                scale: [1.05, 1, 1.05],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="absolute top-[20%] left-[30%] w-[90%] h-[90%] bg-[radial-gradient(circle,rgba(153,0,0,0.3)_0%,transparent_55%)] will-change-transform"
              style={{ transform: "translate3d(0,0,0)" }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* subtle premium grain */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* subtle texture */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />

          {/* SIDE GLOW (fixes dark edges) */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_left,_rgba(244,196,48,0.12)_0%,_transparent_55%)] mix-blend-screen" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_right,_rgba(244,196,48,0.12)_0%,_transparent_55%)] mix-blend-screen" />

          {/* LINING ANIMATION: Horizontal Golden Threads */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#f4c430]/60 to-transparent"
                style={{
                  top: `${15 + i * 15}%`,
                  opacity: 0.5,
                }}
                animate={{
                  x: ["-100%", "100%"],
                  opacity: [0, 0.8, 0]
                }}
                transition={{
                  duration: 6 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 1.5
                }}
              />
            ))}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`r-${i}`}
                className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#f4c430]/40 to-transparent"
                style={{
                  top: `${20 + i * 12}%`, // Interleaved spacing
                  opacity: 0.4,
                }}
                animate={{
                  x: ["100%", "-100%"], // Opposite direction for depth
                  opacity: [0, 0.6, 0]
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 1.0
                }}
              />
            ))}
          </div>

          {/* soft top highlight */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />

          <h2 className="relative z-10 font-heading text-4xl md:text-6xl text-center mb-8">
            Be part of{" "}
            <span className="text-[#f4c430] italic font-serif">something bigger.</span>
          </h2>

          <Link
            href="/auth/signup?redirect=/community"
            className="relative z-10 group flex items-center gap-4 text-lg font-medium"
          >
            <span className="border-b border-white/30 group-hover:border-[#f4c430] group-hover:text-[#f4c430] transition-all pb-1">
              Join the Community
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 group-hover:text-[#f4c430] transition-all" />
          </Link>
        </section>



        {/* ═══════════════════════════════════════════════════════════
          TEAM / VISIONARIES
      ═══════════════════════════════════════════════════════════ */}




        {/* ═══════════════════════════════════════════════════════════
          MINIMAL FOOTER
      ═══════════════════════════════════════════════════════════ */}
        <footer className="py-8 bg-[#fafafa] text-[#4a4a4a] text-sm">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center gap-3">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {["About", "Contact", "Privacy Policy", "Terms & Conditions", "Cookie Policy", "Legal", "Community Guidelines"].map((link) => (
                <Link key={link} href="#" className="hover:text-black transition-colors duration-300">
                  {link}
                </Link>
              ))}
            </div>

            <div className="text-center opacity-80">
              © 2025 Kalinga Vriti (Qyrex Technologies Pvt Ltd)
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}

/* ──────────────── COMPONENTS ──────────────── */

function TeamSection() {
  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-black/5">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl mb-4">The Visionaries</h2>
          <p className="text-gray-500 max-w-xl">
            Guided by a council of renowned Gurus, technologists, and cultural preservationists dedicated to the future of Indian Arts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          <TeamMember name="Guru Aruna Mohanty" role="Cultural Advisor" />
          <TeamMember name="Dr. Ratikant Mohapatra" role="Heritage Guardian" />
          <TeamMember name="Ileana Citaristi" role="Global Ambassador" />
        </div>
      </div>
    </section>
  );
}

function TeamMember({ name, role }: { name: string, role: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group cursor-default"
    >
      <div className="h-[1px] w-full bg-black/10 group-hover:bg-[#f4c430] transition-colors duration-500 mb-6" />
      <h3 className="font-heading text-2xl mb-1 group-hover:translate-x-2 transition-transform duration-300">{name}</h3>
      <p className="text-gray-400 text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-300 delay-75">{role}</p>
    </motion.div>
  );
}

function RevealTitle({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  // Flatten children to string if possible, or handle basic text
  const text = typeof children === 'string' ? children : '';

  if (text) {
    const words = text.split(" ");
    return (
      <div ref={ref} className={`font-heading text-5xl md:text-7xl leading-[1.1] sm:leading-[1.1] pb-1 overflow-hidden flex flex-wrap gap-[0.25em] ${className}`}>
        <span className="sr-only">{text}</span>
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="whitespace-nowrap inline-block">
            {word.split("").map((char, charIndex) => (
              <motion.span
                key={charIndex}
                initial={{ y: "100%", opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1] as const,
                  delay: 0.1 + (wordIndex * 0.1) + (charIndex * 0.03) // Stagger by word and character
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </div>
    )
  }

  // Fallback for non-string children
  return (
    <motion.h2
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`font-heading text-4xl md:text-5xl text-black leading-tight ${className}`}
    >
      {children}
    </motion.h2>
  );
}

function TextReveal({ text, className = "", delay = 0 }: { text: string, className?: string, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`${className} relative overflow-hidden`}>
      <div className="flex flex-wrap gap-x-[0.3em] gap-y-0">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-block relative py-1">
            <motion.span
              className="inline-block"
              initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
              animate={isInView ? { y: 0, opacity: 1, filter: "blur(0px)" } : {}}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1] as const,
                delay: delay + (i * 0.04)
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ title, text, className = "" }: { title: string, text: string, className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-bold uppercase tracking-widest text-[#f4c430] mb-4  flex items-center gap-2">
        <span className="w-8 h-[1px] bg-[#f4c430]"></span>
        {title}
      </h3>
      <TextReveal text={text} className="text-xl md:text-2xl text-black/80 leading-relaxed font-light" />
    </div>
  );
}

function OfferItem({ number, title, desc }: { number: string, title: string, desc: string }) {
  return (
    <motion.div
      className="group relative cursor-default rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-[#f4c430]/20 hover:bg-white/[0.04]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
    >
      {/* Gold top-line that reveals on hover */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#f4c430] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out" />

      {/* Large editorial number */}
      <span className="text-[5rem] md:text-[6rem] font-heading font-bold leading-none text-white/[0.04] absolute top-4 right-6 select-none group-hover:text-[#f4c430]/[0.08] transition-colors duration-500">{number}</span>

      <div className="relative z-10">
        <span className="text-[#f4c430] font-mono text-xs tracking-[0.2em] uppercase opacity-70 mb-5 block">{number}</span>
        <h4 className="text-2xl md:text-3xl font-heading font-medium mb-4 group-hover:text-[#f4c430] transition-colors duration-300">{title}</h4>
        <p className="text-white/50 leading-relaxed max-w-md text-[0.95rem] group-hover:text-white/70 transition-colors duration-500">{desc}</p>
      </div>
    </motion.div>
  );
}
function VowCard({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col items-center text-center p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-[2px] transition-all duration-500 hover:border-[#f4c430]/40 hover:bg-white/[0.06] hover:shadow-[0_10px_40px_-10px_rgba(244,196,48,0.1)] will-change-transform"
    >
      {/* Decorative top gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4c430]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

      <h3 className="relative z-10 font-heading text-2xl md:text-3xl mb-4 text-[#f4f4f4] group-hover:text-[#f4c430] transition-colors duration-300">
        {title}
      </h3>

      <p className="relative z-10 text-white/50 leading-relaxed text-[0.95rem] group-hover:text-white/80 transition-colors duration-300">
        {desc}
      </p>

      {/* Animated gold line - Optimized with ScaleX */}
      <div className="relative z-10 mt-6 h-[1px] w-12 bg-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[#f4c430] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 rounded-tl-lg group-hover:border-[#f4c430]/50 transition-colors duration-500" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 rounded-tr-lg group-hover:border-[#f4c430]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 rounded-bl-lg group-hover:border-[#f4c430]/50 transition-colors duration-500" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 rounded-br-lg group-hover:border-[#f4c430]/50 transition-colors duration-500" />
    </motion.div>
  );
}


function StatItem({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      whileHover={{ y: -6 }}
      className="group text-center md:text-left"
    >
      <div className="font-heading text-5xl md:text-6xl text-[#1a0505] mb-2 transition-colors duration-300 group-hover:text-black">
        {value}
      </div>

      <div className="text-black/50 text-sm uppercase tracking-widest transition-colors duration-300 group-hover:text-black/70">
        {label}
      </div>

      <div className="mt-5 h-[1px] w-0 bg-[#f4c430]/70 group-hover:w-16 transition-all duration-500" />
    </motion.div>
  );
}


function ManifestoItem({ title, text, index }: { title: string, text: string, index: number }) {
  return (
    <motion.div
      className="py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 group cursor-default relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <h3 className="relative z-10 text-3xl md:text-4xl font-heading group-hover:pl-4 transition-all duration-500 ease-out flex items-center gap-4">
        <span className="opacity-0 -ml-8 group-hover:opacity-100 group-hover:ml-0 transition-all duration-500 text-[#1a0505]/40 font-serif italic text-xl">
          0{index}
        </span>
        {title}
      </h3>
      <p className="relative z-10 text-lg opacity-70 md:max-w-md md:text-right group-hover:opacity-100 transition-opacity duration-300">{text}</p>

      {/* Subtle hover background sweep */}
      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-in-out z-0" />
    </motion.div>
  );
}



function TestimonialSection() {
  const testimonials = [
    {
      text: "Kalinga Vriti respects the Guru-Shishya parampara while opening doors to the world. It is the digital bridge our art form has been waiting for.",
      name: "Guru Aruna Mohanty",
      handle: "@arunamohany_odissi",
      image: "/images/aboutpage-images/guru-aruna.jpg",
      likes: "1.2k",
      retweets: "482",
      time: "2h"
    },
    {
      text: "Finding a verified Guru used to be impossible from abroad. Now, I learn authentic Odissi from the source, with a curriculum that honors tradition. #OdissiGlobal",
      name: "Sarah Jenkins",
      handle: "@sarah_dances",
      image: "/images/aboutpage-images/disciple.jpg",
      likes: "856",
      retweets: "124",
      time: "5h"
    },
    {
      text: "A digital archive that treats our history with the reverence it deserves. This isn't just a platform; it's a modern temple for our living heritage.",
      name: "Dr. Ratikant Mohapatra",
      handle: "@srjan_odissi",
      image: "/images/aboutpage-images/ratikant.jpg",
      likes: "2.4k",
      retweets: "890",
      time: "1d"
    },
    {
      text: "The documentation of lineages here is unprecedented. Finally, we have a way to trace the roots of our abhinaya back to the source.",
      name: "Priya Lasya",
      handle: "@priya_arts",
      image: "/images/aboutpage-images/disciple.jpg", // reuse
      likes: "542",
      retweets: "89",
      time: "3d"
    },
    {
      text: "Connecting with scholars from around the globe has never been easier. The discussions on Kalinga Vriti are enriching and vital.",
      name: "Rajesh Kumar",
      handle: "@rajesh_scholar",
      image: "/images/aboutpage-images/ratikant.jpg", // reuse
      likes: "320",
      retweets: "45",
      time: "5d"
    }
  ];

  // Duplicate for seamless loop
  const loopedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-[#FAFAFA] overflow-hidden relative">
      {/* Gradient Masks for smooth fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl md:text-5xl mb-4 text-[#1a0505]">Here is what our Clients are saying About us</h2>
          <p className="text-gray-500">Real voices from gurus, academies, and students who are transforming classical dance education.</p>
        </motion.div>
      </div>

      {/* Infinite Marquee Loop with Library */}
      <div className="w-full py-12">
        <Marquee
          gradient={true}
          gradientColor="#FAFAFA"
          speed={40}
          pauseOnHover={true}
          className="overflow-y-hidden" // Prevent potential vertical scrollbars
        >
          {testimonials.map((t, i) => (
            <div key={i} className="mx-4 md:mx-6 py-4"> {/* Add margin for gap */}
              <TweetCard {...t} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function TweetCard({ text, name, handle, image, likes, retweets, time }: { text: string, name: string, handle: string, image: string, likes: string, retweets: string, time: string }) {
  return (
    <motion.div
      className="min-w-[350px] md:min-w-[400px] bg-white p-6 rounded-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 select-none"
      whileHover={{ y: -5 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 relative">
            {/* Fallback avatar if image fails */}
            <img src={image} alt={name} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + name} />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h4 className="font-bold text-[#1a0505] text-[15px]">{name}</h4>
              <BadgeCheck className="w-4 h-4 text-[#1D9BF0] fill-white" />
            </div>
            <p className="text-gray-500 text-sm">{handle} · {time}</p>
          </div>
        </div>
        <div className="text-gray-400">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current"><g><circle cx="5" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="19" cy="12" r="2"></circle></g></svg>
        </div>
      </div>

      {/* Content */}
      <p className="text-[#1a0505] text-[16px] leading-relaxed mb-4 whitespace-pre-wrap">
        {text.replace(/#\w+/g, (match) => `_${match}_`).split('_').map((part, i) =>
          part.startsWith('#') ? <span key={i} className="text-[#1D9BF0]">{part}</span> : part
        )}
      </p>

      {/* Footer / Interactions */}
      <div className="flex items-center justify-between text-gray-500 text-sm pt-4 border-t border-gray-50">
        <button className="flex items-center gap-2 hover:text-[#1D9BF0] transition-colors group">
          <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>24</span>
        </button>
        <button className="flex items-center gap-2 hover:text-[#00BA7C] transition-colors group">
          <Repeat className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>{retweets}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-[#F91880] transition-colors group">
          <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>{likes}</span>
        </button>
        <button className="flex items-center gap-2 hover:text-[#1D9BF0] transition-colors group">
          <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
