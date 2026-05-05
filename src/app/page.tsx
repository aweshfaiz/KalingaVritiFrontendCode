// "use client";

// import { useEffect, useRef, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import dynamic from 'next/dynamic';
// import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
// import SmoothScrollProvider from './components/SmoothScrollProvider';
// import { createClient } from '@/lib/supabase/client';
// import TextReveal from './components/ui/TextReveal';

// const HeroSection = dynamic(() => import('./components/home/HeroSection'), {
//   ssr: true,
// });
// const WhoCanJoinUs = dynamic(() => import('./components/home/WhoCanJoinUs'), {
//   ssr: true,
// });
// const PremiumFeatures = dynamic(() => import('./components/home/PremiumFeatures'), {
//   ssr: true,
// });
// const CommunityShowcase = dynamic(() => import('./components/home/CommunityShowcase'), {
//   ssr: true,
// });
// const CreateAccount = dynamic(() => import('./components/home/CreateAccount'), {
//   ssr: true,
// });
// const Footer = dynamic(() => import('./components/home/Footer'), {
//   ssr: true,
// });

// export default function Home() {
//   const router = useRouter();
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const heroInnerRef = useRef<HTMLDivElement>(null);
//   const [heroOverflow, setHeroOverflow] = useState(0);
//   const [footerHeight, setFooterHeight] = useState(0);

//   useEffect(() => {
//     const supabase = createClient();
//     supabase.auth.getSession().then(({ data }) => {
//       if (data.session) {
//         router.replace('/common-feed');
//       }
//     });
//   }, [router]);

//   // Measure hero overflow (how much content exceeds viewport)
//   useEffect(() => {
//     const measure = () => {
//       if (heroInnerRef.current) {
//         const overflow = Math.max(0, heroInnerRef.current.scrollHeight - window.innerHeight);
//         setHeroOverflow(overflow);
//       }
//     };
//     // Delay to allow Hero to render
//     const timer = setTimeout(measure, 600);
//     window.addEventListener('resize', measure);
//     return () => {
//       clearTimeout(timer);
//       window.removeEventListener('resize', measure);
//     };
//   }, []);

//   // Measure footer height to create reveal space
//   useEffect(() => {
//     let resizeObs: ResizeObserver | null = null;
//     let mutationObs: MutationObserver | null = null;

//     const observeFooter = (footer: Element) => {
//       resizeObs = new ResizeObserver(([entry]) => {
//         setFooterHeight(
//           entry.borderBoxSize?.[0]?.blockSize ?? (entry.target as HTMLElement).offsetHeight
//         );
//       });
//       resizeObs.observe(footer);
//     };

//     const footer = document.querySelector('footer');
//     if (footer) {
//       observeFooter(footer);
//     } else {
//       mutationObs = new MutationObserver(() => {
//         const el = document.querySelector('footer');
//         if (el) {
//           mutationObs?.disconnect();
//           observeFooter(el);
//         }
//       });
//       mutationObs.observe(document.body, { childList: true, subtree: true });
//     }

//     return () => {
//       resizeObs?.disconnect();
//       mutationObs?.disconnect();
//     };
//   }, []);


//   // Track scroll for 2-phase animation
//   const { scrollYProgress } = useScroll({
//     target: scrollContainerRef,
//     offset: ['start start', 'end end'],
//   });

//   // Phase 1: Hero scrolls internally (0 → 0.5 of progress)
//   const heroTranslateY = useTransform(
//     scrollYProgress,
//     [0, 0.5],
//     [0, -heroOverflow]
//   );

//   // Phase 2: Blob grows (0.5 → 1 of progress)
//   const blobScale = useTransform(scrollYProgress, [0.5, 1], [0, 1.75]);

//   // return (
//   //   <SmoothScrollProvider>
//   //     {/* Blob clipPath definition — Alpenite SVG */}
//   //     <svg
//   //       xmlns="http://www.w3.org/2000/svg"
//   //       style={{ position: 'absolute', width: 0, height: 0 }}
//   //       aria-hidden="true"
//   //     >
//   //       <defs>
//   //         <clipPath id="blob" clipPathUnits="objectBoundingBox">
//   //           <motion.path
//   //             d="M0.8338,0.1121c0.0818,0.0416,0.1468,0.1134,0.1623,0.1922c0.0158,0.0788-0.0178,0.1642-0.0397,0.2459c-0.0216,0.0819-0.0316,0.1598-0.0652,0.2489c-0.0338,0.089-0.0909,0.1882-0.1696,0.1995c-0.0789,0.0115-0.1794-0.065-0.2937-0.096c-0.1147-0.0312-0.2437-0.0172-0.3109-0.065c-0.0674-0.0478-0.0726-0.1574-0.0887-0.2649c-0.0158-0.1076-0.0412-0.2135-0.0201-0.3188c0.0208-0.1054,0.0886-0.2096,0.1875-0.2447c0.0986-0.0351,0.2551-0.0011,0.3824,0.0221C0.6536,0.0593,0.7519,0.0703,0.8338,0.1121z"
//   //             style={{
//   //               scale: blobScale,
//   //               transformOrigin: '50% 50%',
//   //             }}
//   //           />
//   //         </clipPath>
//   //       </defs>
//   //     </svg>

//   //     {/*
//   //       Main content sits above the fixed footer (z-index > -1).
//   //       No bg-white — sections provide their own backgrounds.
//   //     */}
//   //     <div
//   //       className="relative z-10 overflow-x-clip"
//   //       style={{ clipPath: footerHeight ? `inset(0 0 ${footerHeight}px 0)` : undefined }}
//   //     >
//   //       {/* ═══ 2-PHASE SCROLL CONTAINER ═══
//   //           Total: 400vh
//   //           Phase 1 (0–50%): Hero content scrolls internally via translateY
//   //           Phase 2 (50–100%): Hero pins, blob reveals WhoCanJoinUs over it
//   //       */}
//   //       <div ref={scrollContainerRef} className="relative" style={{ height: '400vh' }}>
//   //         <div className="sticky top-0 h-screen w-full overflow-hidden">
//   //           {/* Layer 1: Hero — scrolls internally during Phase 1 */}
//   //           <motion.div
//   //             ref={heroInnerRef}
//   //             className="absolute inset-x-0 top-0 z-10 w-full"
//   //             style={{ y: heroTranslateY }}
//   //           >
//   //             <HeroSection />
//   //           </motion.div>

//   //           {/* Layer 2: WhoCanJoinUs — revealed by blob during Phase 2 */}
//   //           <div
//   //             className="absolute inset-0 z-20 overflow-auto scrollbar-hide"
//   //             style={{ clipPath: 'url(#blob)' }}
//   //           >
//   //             <WhoCanJoinUs />
//   //           </div>
//   //         </div>
//   //       </div>

//   //       {/* ═══ REMAINING SECTIONS — normal flow ═══ */}

//   //       {/* Legacy/Tradition bridge */}
//   //       <section className="relative py-24 w-full bg-gradient-to-b from-[#1a0000] to-[#3d000a]">
//   //         <div className="flex flex-col justify-center items-center px-4 relative z-10">
//   //           <div className="text-center max-w-4xl">
//   //             <TextReveal
//   //               as="p"
//   //               variant="fade-blur"
//   //               splitBy="word"
//   //               stagger={0.05}
//   //               className="text-[#f4c430] font-script text-5xl md:text-6xl mb-4 justify-center"
//   //             >
//   //               Legacy meets Future
//   //             </TextReveal>
//   //             <TextReveal
//   //               as="h2"
//   //               variant="slide-up"
//   //               splitBy="word"
//   //               stagger={0.05}
//   //               delay={0.3}
//   //               className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight justify-center"
//   //             >
//   //               Preserving Tradition in the Digital Age
//   //             </TextReveal>
//   //           </div>
//   //         </div>
//   //       </section>

//   //       <PremiumFeatures />
//   //       <CommunityShowcase />
//   //       <CreateAccount />

//   //       <div style={{ height: footerHeight }} />
//   //     </div>

//   //     <Footer />
//   //   </SmoothScrollProvider>
//   // );

//   return (
//   <SmoothScrollProvider>
//     <div className="relative z-10 overflow-x-clip">

//       {/* Hero Section */}
//       <HeroSection />

//       {/* Who Can Join */}
//       <WhoCanJoinUs />

//       {/* Legacy / Tradition Bridge */}
//       <section className="relative py-24 w-full bg-gradient-to-b from-[#1a0000] to-[#3d000a]">
//         <div className="flex flex-col justify-center items-center px-4 relative z-10">
//           <div className="text-center max-w-4xl">
//             <TextReveal
//               as="p"
//               variant="fade-blur"
//               splitBy="word"
//               stagger={0.05}
//               className="text-[#f4c430] font-script text-5xl md:text-6xl mb-4 justify-center"
//             >
//               Legacy meets Future
//             </TextReveal>

//             <TextReveal
//               as="h2"
//               variant="slide-up"
//               splitBy="word"
//               stagger={0.05}
//               delay={0.3}
//               className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight justify-center"
//             >
//               Preserving Tradition in the Digital Age
//             </TextReveal>
//           </div>
//         </div>
//       </section>

//       <PremiumFeatures />
//       <CommunityShowcase />
//       <CreateAccount />

//       {/* Spacer for footer reveal */}
//       <div style={{ height: footerHeight }} />

//     </div>

//     <Footer />
//   </SmoothScrollProvider>
// );

// }
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
// import { createClient } from '@/lib/supabase/client';
import TextReveal from "./components/ui/TextReveal";

/* ─────────────────────────────────────────────
   Dynamic Imports
───────────────────────────────────────────── */

const HeroSection = dynamic(
  () => import("./components/home/HeroSection"),
  { ssr: true }
);

const WhoCanJoinUs = dynamic(
  () => import("./components/home/WhoCanJoinUs"),
  { ssr: true }
);

const PremiumFeatures = dynamic(
  () => import("./components/home/PremiumFeatures"),
  { ssr: true }
);

const CommunityShowcase = dynamic(
  () => import("./components/home/CommunityShowcase"),
  { ssr: true }
);

const CreateAccount = dynamic(
  () => import("./components/home/CreateAccount"),
  { ssr: true }
);

const Footer = dynamic(
  () => import("./components/home/Footer"),
  { ssr: true }
);

/* ─────────────────────────────────────────────
   Home Component
───────────────────────────────────────────── */

export default function Home() {
  const router = useRouter();
  const [footerHeight, setFooterHeight] = useState(0);

  /* ───────────── Supabase Session Redirect ───────────── */

  // Removed Supabase session check

  /* ───────────── Measure Footer Height ───────────── */

  useEffect(() => {
    let resizeObs: ResizeObserver | null = null;
    let mutationObs: MutationObserver | null = null;

    const observeFooter = (footer: Element) => {
      resizeObs = new ResizeObserver(([entry]) => {
        setFooterHeight(
          entry.borderBoxSize?.[0]?.blockSize ??
          (entry.target as HTMLElement).offsetHeight
        );
      });
      resizeObs.observe(footer);
    };

    //   const footer = document.querySelector("footer");

    //   // if (footer) {
    //   //   observeFooter(footer);
    //   // } else {
    //   //   mutationObs = new MutationObserver(() => {
    //   //     const el = document.querySelector("footer");
    //   //     if (el) {
    //   //       mutationObs?.disconnect();
    //   //       observeFooter(el);
    //   //     }
    //   //   });

    //     mutationObs.observe(document.body, {
    //       childList: true,
    //       subtree: true,
    //     });
    //   }

    //   return () => {
    //     resizeObs?.disconnect();
    //     mutationObs?.disconnect();
    //   };
  }, []);

  /* ───────────────────────────────────────────── */

  return (
    <SmoothScrollProvider>
      <div className="relative z-10 overflow-x-clip">

        {/* Hero */}
        <HeroSection />

        {/* Who Can Join */}
        <WhoCanJoinUs />

        {/* Legacy Bridge Section */}
        {/* <section className="relative py-24 w-full bg-gradient-to-b from-[#1a0000] to-[#3d000a]">
          <div className="flex flex-col justify-center items-center px-4 relative z-10">
            <div className="text-center max-w-4xl">
              {/* <TextReveal
                as="p"
                variant="fade-blur"
                splitBy="word"
                stagger={0.05}
                className="text-[#f4c430] font-script text-5xl md:text-6xl mb-4 justify-center"
              >
                Legacy meets Future
              </TextReveal> */}

        {/* <TextReveal
                as="h2"
                variant="slide-up"
                splitBy="word"
                stagger={0.05}
                delay={0.3}
                className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight justify-center"
              >
                Preserving Tradition in the Digital Age
              </TextReveal>
            </div>
          </div> */}
        {/* // </section> */}
        {/* Remaining Sections */}
        <PremiumFeatures />
        <CommunityShowcase />
        <CreateAccount />

        {/* Spacer for Footer Reveal */}
        <div style={{ height: footerHeight }} />
      </div>

      <Footer />

    </SmoothScrollProvider>
  );
}

