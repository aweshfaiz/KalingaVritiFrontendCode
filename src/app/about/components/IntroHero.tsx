"use client";

import React, { useRef } from 'react';
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';
import FloatingParticles from './FloatingParticles';

const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

// TextReveal component for the description
function TextReveal({ text, className = "", delay = 0 }: { text: string, className?: string, delay?: number }) {
    const words = text.split(" ");
    return (
        <div className={`${className} relative overflow-hidden`}>
            <div className="flex flex-wrap gap-x-[0.3em] gap-y-0">
                {words.map((word, i) => (
                    <span key={i} className="overflow-hidden inline-block relative py-1">
                        <motion.span
                            className="inline-block"
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.22, 1, 0.36, 1] as const,
                                delay: delay + (i * 0.03)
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

export default function IntroHero() {
    const container = useRef(null);
     const { scrollY } = useScroll(); // Use global scrollY for immediate response

    const clipPath = useTransform(scrollY, [0, 1000], [
        "ellipse(140% 120% at 50% 0%)",
        "ellipse(0% 0% at 50% 0%)",
    ]);

    const opacity = useTransform(scrollY, [700, 1000], [1, 0]);
    const scale = useTransform(scrollY, [0, 500], [1, 0.95]);
    const y = useTransform(scrollY, [0, 1000], ["0%", "-20%"]);

    return (
        <div ref={container} className='h-[200vh] relative z-20 pointer-events-none'>
            <motion.div
                className='sticky top-0 h-screen w-full bg-gradient-to-br from-[#5D1616] via-[#3E000C] to-[#1F0006] flex flex-col justify-center items-center overflow-hidden pointer-events-auto will-change-[clip-path]'
                style={{ clipPath, WebkitClipPath: clipPath as any, transform: "translate3d(0,0,0)" }}
            >
                {/* Floating Particles Background */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
                    <FloatingParticles />
                </div>
                <motion.div
                    className='relative flex flex-col justify-center items-start text-left px-6 md:px-10'
                    style={{ opacity, scale, y }}
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                >
                    {/* Since 2024 Badge */}
                    <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
                        <motion.span
                            initial={{ width: 0 }}
                            animate={{ width: 48 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-[1px] bg-[#f4c430]"
                        />
                        <span className="text-[#f4c430] text-sm tracking-[0.2em] uppercase font-medium">Built for Artists</span>
                    </motion.div>

                    {/* Main Title with Staggered Reveal */}
                    <h1 className="font-heading text-5xl md:text-7xl lg:text-[6rem] leading-tight text-white text-left font-medium tracking-tight mb-8">
                        <span className="block overflow-hidden mb-2 pb-3">
                            <motion.span
                                className='italic font-serif text-[#fafafa] uppercase [font-family:var(--font-heading,_\"Times_New_Roman\",_serif)]'
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 }}
                            >
                                Preserving
                            </motion.span>
                        </span>

                        <span className="flex flex-wrap justify-start gap-4 overflow-hidden mb-2 pb-3">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.6 }}
                                className="block italic text-3xl md:text-5xl lg:text-[4rem] font-serif text-[#f4c430]"
                            >
                                Legacy.
                            </motion.span>
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.4 }}
                                className='block w-full italic font-serif text-[#fafafa] uppercase [font-family:var(--font-heading,_\"Times_New_Roman\",_serif)]'
                            >
                                Empowering
                            </motion.span>

                        </span>

                        <span className="block overflow-hidden pb-3">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.7 }}
                                className="block italic text-3xl md:text-5xl lg:text-[4rem] font-serif text-[#f4c430]"
                            >
                                Future.
                            </motion.span>
                        </span>
                    </h1>

                    {/* Description with Text Reveal */}
                    <TextReveal
                        text="We are the digital custodians of Indian Classical Arts. A platform where tradition meets technology to create sustainable livelihoods for artists."
                        className="text-lg md:text-xl !text-left !justify-start !items-start !mx-0 text-white/70 max-w-xl font-light"
                        delay={0.8}
                    />

                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 left-6 md:left-12 flex items-center gap-4 z-20"
                >
                    <div className="w-[1px] h-12 bg-white/10 overflow-hidden relative">
                        <motion.div
                            className="absolute top-0 left-0 w-full h-full bg-[#f4c430]"
                            initial={{ y: "-100%" }}
                            animate={{ y: ["-100%", "100%"] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                    <span className="text-white/40 text-xs tracking-widest uppercase">Scroll to Discover</span>
                </motion.div>
            </motion.div>
        </div>
    )
}

