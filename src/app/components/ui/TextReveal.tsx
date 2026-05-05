"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TextRevealProps {
    children: string;
    className?: string;
    /** Split mode: "word" for word-by-word, "char" for character-by-character */
    splitBy?: "word" | "char";
    /** Delay before first element animates (seconds) */
    delay?: number;
    /** Stagger between elements (seconds) */
    stagger?: number;
    /** Animation style */
    variant?: "slide-up" | "fade-blur" | "clip";
    /** HTML tag */
    as?: "h1" | "h2" | "h3" | "p" | "span";
    /** Treat as inline (for use inside headings) */
    inline?: boolean;
}

const animationVariants = {
    "slide-up": {
        hidden: { y: "110%", opacity: 0 },
        visible: { y: "0%", opacity: 1 },
    },
    "fade-blur": {
        hidden: { opacity: 0, filter: "blur(8px)", y: 8 },
        visible: { opacity: 1, filter: "blur(0px)", y: 0 },
    },
    clip: {
        hidden: { clipPath: "inset(100% 0 0 0)", opacity: 0 },
        visible: { clipPath: "inset(0% 0 0 0)", opacity: 1 },
    },
};

const TextReveal: React.FC<TextRevealProps> = ({
    children,
    className = "",
    splitBy = "word",
    delay = 0,
    stagger = 0.04,
    variant = "slide-up",
    as: Tag = "span",
    inline = false,
}) => {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <Tag className={`${inline ? "inline-flex flex-wrap" : "flex flex-wrap"} ${className}`} suppressHydrationWarning>{children}</Tag>;
    }

    const units =
        splitBy === "word"
            ? children.split(" ").map((w, i, arr) => (i < arr.length - 1 ? w + "\u00A0" : w))
            : children.split("");

    const variants = animationVariants[variant];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: stagger,
                delayChildren: delay,
            },
        },
    };

    const itemVariants = {
        hidden: variants.hidden,
        visible: {
            ...variants.visible,
            transition: {
                duration: variant === "clip" ? 0.6 : 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const MotionTag = motion[Tag] as any;

    return (
        <MotionTag
            className={`${inline ? "inline-flex flex-wrap" : "flex flex-wrap"} ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
        >
            {units.map((unit, i) => (
                <span
                    key={i}
                    className={variant === "slide-up" ? "overflow-hidden inline-block" : "inline-block"}
                >
                    <motion.span className="inline-block" variants={itemVariants}>
                        {unit === " " ? "\u00A0" : unit}
                    </motion.span>
                </span>
            ))}
        </MotionTag>
    );
};

export default TextReveal;
