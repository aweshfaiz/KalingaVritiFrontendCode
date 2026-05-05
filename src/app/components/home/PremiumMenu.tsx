// "use client";

// import React, { useState, useRef, useEffect } from "react";
// import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { ArrowRight } from "lucide-react";

// type MenuItemProps = {
//     title: string;
//     description: string;
//     img: string;
//     index: number;
//     setHoveredIndex: (index: number | null) => void;
// };

// const MenuItem: React.FC<MenuItemProps> = ({ title, description, index, setHoveredIndex }) => {
//     return (
//         <motion.div
//             onMouseEnter={() => setHoveredIndex(index)}
//             onMouseLeave={() => setHoveredIndex(null)}
//             className="group relative flex items-center justify-between py-12 border-b border-[#1a0505]/10 cursor-pointer overflow-hidden"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1 }}
//             viewport={{ once: true }}
//         >
//             <div className="flex items-baseline gap-6 relative z-10 transition-transform duration-500 group-hover:translate-x-4">
//                 <span className="text-[#8a0000]/40 font-mono text-sm">0{index + 1}</span>
//                 <h3 className="font-heading text-4xl md:text-6xl font-medium text-[#1a0505] group-hover:text-[#8a0000] transition-colors duration-300">
//                     {title}
//                 </h3>
//             </div>

//             <div className="relative z-10 opacity-0 transform translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 hidden md:flex items-center gap-4">
//                 <span className="uppercase tracking-widest text-xs font-semibold text-[#f4c430]">
//                     {description}
//                 </span>
//                 <ArrowRight className="w-5 h-5 text-[#8a0000]" />
//             </div>
//         </motion.div>
//     );
// };

// export default function PremiumMenu({ items }: { items: any[] }) {
//     const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
//     const containerRef = useRef<HTMLDivElement>(null);

//     const mouseX = useMotionValue(0);
//     const mouseY = useMotionValue(0);

//     const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
//     const smoothX = useSpring(mouseX, springConfig);
//     const smoothY = useSpring(mouseY, springConfig);

//     const handleMouseMove = (e: React.MouseEvent) => {
//         // We want the image fixed relative to viewport or container?
//         // CodePen effect floats image near cursor.
//         // Using fixed positioning relative to viewport is easiest for "floating".
//         mouseX.set(e.clientX);
//         mouseY.set(e.clientY);
//     };

//     return (
//         <div
//             ref={containerRef}
//             onMouseMove={handleMouseMove}
//             className="relative w-full py-10"
//         >
//             <div className="flex flex-col">
//                 {items.map((item, index) => (
//                     <MenuItem
//                         key={item.title}
//                         index={index}
//                         img={item.img}
//                         title={item.title}
//                         description={item.description}
//                         setHoveredIndex={setHoveredIndex}
//                     />
//                 ))}
//             </div>

//             {/* Floating Image Reveal */}
//             <motion.div
//                 style={{
//                     position: "fixed",
//                     top: 0,
//                     left: 0,
//                     x: smoothX,
//                     y: smoothY,
//                     pointerEvents: "none",
//                     width: "300px",
//                     height: "400px",
//                     zIndex: 50, // On top or behind? CodePen was -1. Let's try high z-index but with blend mode? Or separate.
//                     // If we want "ultra premium", maybe a nice card float.
//                     translateX: "-50%",
//                     translateY: "-50%",
//                 }}
//                 className="hidden md:block pointer-events-none"
//             >
//                 <AnimatePresence mode="wait">
//                     {hoveredIndex !== null && (
//                         <motion.div
//                             key={hoveredIndex}
//                             initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
//                             animate={{ opacity: 1, scale: 1, rotate: 0 }}
//                             exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
//                             transition={{ duration: 0.4, ease: "circOut" }}
//                             className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20"
//                         >
//                             <Image
//                                 src={items[hoveredIndex].img}
//                                 alt=""
//                                 fill
//                                 className="object-cover"
//                                 priority
//                             />
//                             {/* Overlay for premium feel */}
//                             <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
//                         </motion.div>
//                     )}
//                 </AnimatePresence>
//             </motion.div>
//         </div>
//     );
// }
