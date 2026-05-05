"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const FloatingParticles: React.FC = () => {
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
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Gold Dust Texture Overlay */}
            <div className="absolute inset-0 opacity-20 mix-blend-screen">
                <Image
                    src="/images/herosection-images/gold_dust.png"
                    alt=""
                    fill
                    className="object-cover"
                />
            </div>

            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-[#f4c430] blur-[1px]"
                    style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: `${p.size}rem`,
                        height: `${p.size}rem`,
                    }}
                    animate={{
                        y: shouldReduceMotion ? [0, -25] : [0, -100],
                        opacity: shouldReduceMotion ? [0, 0.3, 0] : [0, 0.8, 0.8, 0],
                    }}
                    transition={{
                        duration: shouldReduceMotion ? p.duration + 3 : p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingParticles;
