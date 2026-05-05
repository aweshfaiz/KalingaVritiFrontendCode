// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";

// const flashCards = [
//     {
//         src: "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_16 PM.webp",
//         tag: "Grace in Motion",
//         caption: "The eternal dance of devotion",
//     },
//     {
//         src: "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_23 PM.webp",
//         tag: "Ancient Rhythms",
//         caption: "Sculptures coming to life",
//     },
//     {
//         src: "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_10_42 PM.webp",
//         tag: "Divine Expression",
//         caption: "Storytelling through abhinaya",
//     },
//     {
//         src: "/images/aboutpage-images/ChatGPT Image Feb 9, 2026, 02_58_07 PM.webp",
//         tag: "Living Heritage",
//         caption: "Preserving tradition for tomorrow",
//     },
// ];

// const FlashCard: React.FC = () => {
//     const [index, setIndex] = useState(0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setIndex((prev) => (prev + 1) % flashCards.length);
//         }, 4500); // Change image every 4.5 seconds
//         return () => clearInterval(timer);
//     }, []);

//     const current = flashCards[index];

//     return (
//         <div className="relative w-full h-full min-h-[500px] md:min-h-[600px] bg-[#0d0002]">
//             <AnimatePresence mode="wait">
//                 <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 1.05 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 1.2, ease: "easeInOut" }}
//                     className="absolute inset-0"
//                 >
//                     <Image
//                         src={current.src}
//                         alt={current.tag}
//                         fill
//                         className="object-cover opacity-90"
//                         priority
//                     />
//                     {/* Gradient Overlay for text readability */}
//                     <div className="absolute inset-0 bg-gradient-to-t from-[#0d0002] via-transparent to-transparent opacity-90" />
//                 </motion.div>
//             </AnimatePresence>

//             {/* Rotating Corners/Accents */}
//             <motion.div
//                 className="absolute top-4 right-4 border-t border-r border-[#f4c430]/40 rounded-tr-xl w-12 h-12"
//                 animate={{ opacity: [0.5, 1, 0.5] }}
//                 transition={{ duration: 3, repeat: Infinity }}
//             />
//             <motion.div
//                 className="absolute bottom-4 left-4 border-b border-l border-[#f4c430]/40 rounded-bl-xl w-12 h-12"
//                 animate={{ opacity: [0.5, 1, 0.5] }}
//                 transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
//             />

//             {/* Text Content */}
//             <div className="absolute bottom-8 left-8 right-8 z-10">
//                 <motion.div
//                     key={`text-${index}`}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -10 }}
//                     transition={{ duration: 0.6, delay: 0.3 }}
//                 >
//                     <div className="flex items-center gap-3 mb-2">
//                         <div className="h-[1px] w-8 bg-[#f4c430]" />
//                         <p className="text-[#f4c430] text-[11px] font-bold tracking-[0.25em] uppercase">
//                             {current.tag}
//                         </p>
//                     </div>
//                     <h3 className="text-white/90 text-xl font-serif italic mb-1">
//                         {current.caption}
//                     </h3>
//                 </motion.div>
//             </div>

//             {/* Progress Indicators */}
//             <div className="absolute top-8 right-8 flex gap-2 z-10">
//                 {flashCards.map((_, i) => (
//                     <motion.div
//                         key={i}
//                         className={`h-1 rounded-full ${i === index ? 'w-6 bg-[#f4c430]' : 'w-2 bg-white/20'}`}
//                         animate={{ width: i === index ? 24 : 8, backgroundColor: i === index ? '#f4c430' : 'rgba(255,255,255,0.2)' }}
//                         transition={{ duration: 0.3 }}
//                     />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default FlashCard;
