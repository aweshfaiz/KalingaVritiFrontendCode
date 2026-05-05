"use client";

import React, { useState } from 'react';
import styles from './HeroCarousel.module.css';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import FloatingParticles from './FloatingParticles';

// Real Images from public/images
const INITIAL_ITEMS = [
    {
        id: 4,
        title: "Traditional Painting",
        description: "Timeless visual stories painted by hand, inspired by culture, folklore, and heritage.",
        images: ["/images/aboutpage-images/Gemini_Generated_Image_4al6zj4al6zj4al6.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_56_07 PM.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_58_07 PM.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_05_52 PM.webp",

        ],
    },
    {
        id: 8,
        title: "Dance & Music",
        description: "Expressive dancers and soulful singers preserving rhythm, movement, and melody.",
        images: ["/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_12_42 PM.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_lie31dlie31dlie3.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_orpaxjorpaxjorpa.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_42 PM.webp",
        ],
    },
    {
        id: 1,
        title: "Folk Lore",
        description: "Ancient tales and living myths, carried through generations in song, dance, and spoken word.",
        images: [
            "/images/aboutpage-images/hero-abhinaya.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_4kgdy54kgdy54kgd.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_16 PM.webp" // Morph example
        ],
    },
    {
        id: 2,
        title: "Cultural Lineage",
        description: "The sacred lineage passed down from teacher to student, ensuring authenticity. also A living legacy of art forms passed down through generations and communities. ",
        images: [
            "/images/aboutpage-images/hero-guru.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_23 PM.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_obziemobziemobzi.webp"
        ],
    },
    {
        id: 3,
        title: "Community",
        description: "A vibrant sangha of dancers, scholars, and rasikas united by art.",
        images: ["/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_46_58 PM.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_b02ilub02ilub02i.webp"
        ],
    },

    {
        id: 5,
        title: "Handicrafts",
        description: "Intricately crafted works created by skilled artisans using age-old techniques.",
        images: ["/images/aboutpage-images/Gemini_Generated_Image_rjushmrjushmrjus.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_17_44 PM.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_17_37 PM.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_17_53 PM.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_38_46 PM.webp",

        ],
    },
    {
        id: 6,
        title: "Sculpting",
        description: "Art brought to life through clay, stone, and metal, shaped by imagination and skill.",
        images: ["/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_11_25 PM.webp",
            "/images/aboutpage-images/Gemini_Generated_Image_p5c4l0p5c4l0p5c4.png",

        ],
    },
    {
        id: 7,
        title: "Pottery",
        description: "Earth transformed into functional and artistic forms through traditional pottery.",
        images: ["/images/aboutpage-images/Gemini_Generated_Image_so0e06so0e06so0e.webp",
            "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 03_31_44 PM.webp",

        ],
    },
];

import Image from 'next/image';

function MorphingBackground({ images, priority = false }: { images: string[], priority?: boolean }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    React.useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 6000); // Morph every 6 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
            {images.map((src, index) => (
                <div
                    key={src}
                    className="absolute inset-0 transition-opacity duration-[2500ms] ease-in-out"
                    style={{
                        opacity: index === currentIndex ? 1 : 0,
                    }}
                >
                    <Image
                        src={src}
                        alt="Hero background"
                        fill
                        priority={priority && index === 0}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                    />
                </div>
            ))}
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
        </div>
    );
}

export default function HeroCarousel() {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [direction, setDirection] = useState<'next' | 'prev'>('next');

    // ... (rest of the component)

    const next = () => {
        setDirection('next');
        setItems((prev) => {
            const newItems = [...prev];
            const first = newItems.shift();
            if (first) newItems.push(first);
            return newItems;
        });
    };

    const prev = () => {
        setDirection('prev');
        setItems((prev) => {
            const newItems = [...prev];
            const last = newItems.pop();
            if (last) newItems.unshift(last);
            return newItems;
        });
    };

    return (
        <div className={styles.carousel} data-direction={direction}>
            {/* Explicitly positioned ABOVE items (z-10) but BELOW content (z-20) */}
            <div style={{ zIndex: 15, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <FloatingParticles />
            </div>

            <ul className={styles.slider} style={{ padding: 0, margin: 0 }}>
                {items.map((item, index) => (
                    <li
                        key={item.id}
                        className={styles.item}
                    >
                        <MorphingBackground images={item.images} priority={index === 0 || index === 1} />

                        <div className={styles.content}>
                            <h2 className={styles.title}>
                                {item.title.split(' ')[0]} <span>{item.title.split(' ').slice(1).join(' ')}</span>
                            </h2>
                            <p className={styles.description}>{item.description}</p>
                            <button className={styles.button}>Discover More</button>
                        </div>
                    </li>
                ))}
            </ul>
            <nav className={styles.nav}>
                <button className={styles.btn} onClick={prev} aria-label="Previous Slide">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <button className={styles.btn} onClick={next} aria-label="Next Slide">
                    <ArrowRight className="w-6 h-6" />
                </button>
            </nav>
        </div>
    );
}
