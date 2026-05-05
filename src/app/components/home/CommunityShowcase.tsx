"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star, Users, Calendar, Play, Crown } from "lucide-react";
import TextReveal from "../ui/TextReveal";

type Feature = {
  img: string;
  role: string;
  name: string;
  description: string;
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    role: "Featured Dancer",
    name: "Priya Sharma",
    description: "Professional Odissi Performer",
    icon: <Star className="w-4 h-4 text-[#f4c430]" />,
    img: "/images/communityshowcase-images/dancer.png",
  },
  {
    role: "Top Institution",
    name: "Nrityagram Dance Ensemble",
    description: "Award-Winning Academy",
    icon: <Users className="w-4 h-4 text-[#f4c430]" />,
    img: "/images/communityshowcase-images/temple.png",
  },
  {
    role: "Upcoming Festival",
    name: "Konark Dance Festival",
    description: "December 1–5, Odisha",
    icon: <Calendar className="w-4 h-4 text-[#f4c430]" />,
    img: "/images/communityshowcase-images/stage.png",
  },
  {
    role: "Trending Performance",
    name: "Mangalacharan Solo",
    description: "2.5K Views This Week",
    icon: <Play className="w-4 h-4 text-[#f4c430]" />,
    img: "/images/communityshowcase-images/dancer.png",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// import GoldenMandala from "../ui/GoldenMandalaComponent";

const CommunityShowcase: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen flex flex-col justify-center py-32 w-full bg-gradient-to-b from-[#3d000a] to-[#1a0000]">
      {/* 
        Background: Deep Maroon (#1a0505) 
        Alternating rhythm: Dark -> Light -> Dark
      */}

      {/* Golden Dust Overlay - CSS Noise */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

      {/* Golden Mandala Pattern Overlay */}
      <div className="absolute top-[-400px] left-[-400px] w-[1000px] h-[1000px] opacity-[0.05] animate-spin-slow pointer-events-none">
        {/* <GoldenMandala /> */}
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8a0000] opacity-10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center mb-24 px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f4c430]/30 bg-[#f4c430]/5 backdrop-blur-md">
            <Crown className="w-4 h-4 text-[#f4c430]" />
            <span className="text-[#f4c430] text-sm font-medium tracking-wider uppercase">
              Hall of Fame
            </span>
          </div>
        </motion.div>

        <h2 className="font-heading font-bold text-5xl md:text-6xl text-center text-white leading-tight mb-6">
          <TextReveal variant="slide-up" stagger={0.06} className="justify-center" inline>
            Community
          </TextReveal>
          {" "}
          <TextReveal variant="slide-up" delay={0.2} stagger={0.06} className="justify-center text-[#f4c430]" inline>
            Showcase
          </TextReveal>
        </h2>

        <div className="max-w-2xl">
          <TextReveal
            variant="fade-blur"
            splitBy="word"
            stagger={0.03}
            delay={0.4}
            className="text-gray-400 text-center text-xl font-light justify-center"
          >
            Celebrating the finest artists, academies, and moments in our global family.
          </TextReveal>
        </div>
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            className="group cursor-pointer"
          >
            {/* 
              Frame Container 
              Style: Golden Frame on Dark Bg
            */}
            <div className="relative aspect-[3/4] p-3 rounded-[2px] bg-gradient-to-b from-[#f4c430] to-[#8a0000] p-[1px]">
              {/* Image Container */}
              <div className="relative h-full w-full bg-[#2a0505]/80 overflow-hidden group-hover:scale-[1.02] transition-transform duration-700">
                <Image
                  src={feature.img}
                  alt={feature.name}
                  fill
                  className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0"
                />

                {/* Mandala Overlay (Subtle) */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
                  {/* <GoldenMandala className="w-full h-full text-[#f4c430]" /> */}
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0505] via-transparent to-transparent opacity-90" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {/* Role Badge */}
                  <div className="inline-flex items-center gap-2 mb-3 bg-[#f4c430]/10 backdrop-blur-sm px-3 py-1 rounded border border-[#f4c430]/20">
                    {feature.icon}
                    <span className="text-[#f4c430] text-xs font-bold uppercase tracking-wider">
                      {feature.role}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl text-white font-bold mb-1 group-hover:text-[#f4c430] transition-colors">
                    {feature.name}
                  </h3>
                  <p className="text-stone-300 text-sm font-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        className="relative z-10 flex justify-center mt-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
      >
        <Link href="/community">
          <button className="group relative px-8 py-4 border border-[#f4c430]/30 text-[#f4c430] text-lg font-medium tracking-wide hover:bg-[#f4c430] hover:text-[#1a0505] transition-all duration-300">
            <span className="relative z-10 flex items-center gap-3">
              Explore Full Gallery
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        </Link>
      </motion.div>

    </section>
  );
};

export default CommunityShowcase;
