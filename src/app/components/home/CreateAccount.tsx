"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Crown } from "lucide-react";
import TextReveal from "../ui/TextReveal";
import Footer from "./Footer";
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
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

// Animated Wave SVG Component
const AnimatedWaveTop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute top-0 left-0 right-0 z-[5] -translate-y-[calc(100%-2px)]">
      <svg
        viewBox="0 0 1440 120"
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        <motion.path
          fill="#4f0000ff"
          d="M0,120 Q180,60 360,80 T720,70 T1080,80 T1440,120 L1440,120 L0,120 Z"
          animate={{
            d: [
              "M0,120 Q180,55 360,90 T720,60 T1080,90 T1440,120 L1440,120 L0,120 Z",
              "M0,120 Q180,95 360,60 T720,95 T1080,55 T1440,120 L1440,120 L0,120 Z",
              "M0,120 Q180,55 360,90 T720,60 T1080,90 T1440,120 L1440,120 L0,120 Z",
            ],
          }}
          transition={{
            duration: shouldReduceMotion ? 8 : 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.path
          fill="#6a0000"
          opacity={0.7}
          d="M0,120 Q240,90 480,60 T960,90 T1440,120 L1440,120 L0,120 Z"
          animate={{
            d: [
              "M0,120 Q240,90 480,55 T960,95 T1440,120 L1440,120 L0,120 Z",
              "M0,120 Q240,55 480,95 T960,55 T1440,120 L1440,120 L0,120 Z",
              "M0,120 Q240,90 480,55 T960,95 T1440,120 L1440,120 L0,120 Z",
            ],
          }}
          transition={{
            duration: shouldReduceMotion ? 8 : 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
};

const CreateAccount: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 90 + 5,
        top: Math.random() * 80 + 10,
        size: Math.random() * 0.4 + 0.2,
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 3,
      })),
    []
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center py-32 bg-gradient-to-br from-[#8a0000] via-[#4a0000] to-[#2a0505]">
      {/* 
        Background: Rich Blood Red Gradient
        Grand Finale Section
      */}

      {/* Animated Top Wave (Connecting from CommunityShowcase) */}
      <AnimatedWaveTop />

      {/* Golden Dust Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#f4c430]"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}rem`,
              height: `${particle.size}rem`,
              opacity: 0.6,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
            suppressHydrationWarning
          />
        ))}
      </div>

      {/* Decorative Frame Border */}
      <div className="absolute inset-8 border border-[#f4c430]/20 rounded-[3rem] pointer-events-none" />
      <div className="absolute inset-10 border border-[#f4c430]/10 rounded-[2.5rem] pointer-events-none" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="mb-6 md:mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-6 md:py-2 rounded-full border border-[#f4c430]/50 bg-[#2a0a0a]/80 backdrop-blur-xl shadow-[0_0_30px_rgba(244,196,48,0.2)]">
            <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-[#f4c430]" />
            <span className="text-[#f4c430] text-xs md:text-base font-medium tracking-wide">
              Your Legacy Begins Here
            </span>
          </div>
        </motion.div>

        <h2 className="font-heading text-3xl md:text-6xl font-bold text-white leading-tight mb-6 md:mb-8 drop-shadow-2xl">
          <TextReveal variant="slide-up" stagger={0.06} className="justify-center" inline>
            Begin Your Professional
          </TextReveal>
          {" "}
          <TextReveal variant="slide-up" delay={0.25} stagger={0.06} className="justify-center text-[#f4c430]" inline>
            Journey Today
          </TextReveal>
        </h2>

        <div className="max-w-3xl mx-auto mb-8 md:mb-12">
          <TextReveal
            variant="fade-blur"
            splitBy="word"
            stagger={0.03}
            delay={0.5}
            className="text-gray-200 text-sm md:text-lg font-light leading-relaxed justify-center text-center"
          >
            Join thousands of artists, organizers, and institutions already building their legacy on our platform          </TextReveal>
        </div>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
          <Link href="/auth/signup">
            <button className="group relative px-8 py-3 md:px-12 md:py-3 bg-[#f4c430] text-[#1a0505] rounded-full font-bold text-lg md:text-xl shadow-[0_0_40px_rgba(244,196,48,0.4)] hover:shadow-[0_0_60px_rgba(244,196,48,0.6)] hover:scale-105 transition-all duration-300 overflow-hidden w-full sm:w-auto">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Create Account
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </Link>

          <Link href="/about">
            <button className="px-8 py-3 md:px-12 md:py-3 border border-[#f4c430]/30 text-[#f4c430] rounded-full font-medium text-base md:text-lg hover:bg-[#f4c430]/10 transition-all duration-300 w-full sm:w-auto">
              Learn More
            </button>
          </Link>
        </motion.div>

        {/* Footer Trust */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 md:mt-16 flex flex-wrap justify-center gap-4 md:gap-8 text-[#f4c430]/60 text-[10px] md:text-sm tracking-widest uppercase font-semibold"
        >
          <span>Free Forever for Artists</span>
          <span className="hidden md:inline">•</span>
          <span>Global Reach</span>
          <span className="hidden md:inline">•</span>
          <span>Verified Community</span>
        </motion.div>

      </motion.div>

    </section>
  );
};

export default CreateAccount;
