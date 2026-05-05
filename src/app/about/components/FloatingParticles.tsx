"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

// Floating particles component - optimized with CSS animations
export default function FloatingParticles() {
    const shouldReduceMotion = useReducedMotion();
    const particles = useMemo(
        () =>
            Array.from({ length: 16 }, () => ({
                left: Math.random() * 90 + 5,
                top: Math.random() * 70 + 15,
                size: Math.random() * 0.2 + 0.2,
                duration: 1.4 + Math.random() * 1.8,
                delay: Math.random() * 4,
                opacity: 0.22 + Math.random() * 0.20,
            })),
        []
    );

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map((particle, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-[#ffff00]"
                    style={{
                        left: `${particle.left}%`,
                        top: `${particle.top}%`,
                        width: `${particle.size}rem`,
                        height: `${particle.size}rem`,
                        opacity: particle.opacity,
                    }}
                    animate={{
                        y: shouldReduceMotion ? [0, -40] : [0, -150],
                        opacity: shouldReduceMotion ? [0, 0.6, 0] : [0, 1, 1, 0],
                    }}
                    transition={{
                        duration: shouldReduceMotion ? particle.duration + 4 : particle.duration,
                        delay: particle.delay,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
}
