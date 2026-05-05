// "use client";

// import React from "react";
// import { motion } from "framer-motion";

// const GoldenMandala: React.FC<{ className?: string }> = ({ className = "" }) => {
//     return (
//         <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
//             <motion.svg
//                 width="100%"
//                 height="100%"
//                 viewBox="0 0 800 800"
//                 fill="none"
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="opacity-[0.03]"
//                 initial={{ rotate: 0 }}
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
//             >
//                 <circle cx="400" cy="400" r="300" stroke="#f4c430" strokeWidth="1" strokeDasharray="4 4" />
//                 <circle cx="400" cy="400" r="250" stroke="#f4c430" strokeWidth="0.5" />
//                 <circle cx="400" cy="400" r="200" stroke="#f4c430" strokeWidth="1" strokeDasharray="10 10" />
//                 <circle cx="400" cy="400" r="150" stroke="#f4c430" strokeWidth="2" strokeOpacity="0.5" />

//                 {/* Intricate Petals */}
//                 {Array.from({ length: 12 }).map((_, i) => (
//                     <g key={i} transform={`rotate(${i * 30} 400 400)`}>
//                         <path
//                             d="M400 100 Q430 200 400 300 Q370 200 400 100"
//                             stroke="#f4c430"
//                             strokeWidth="1"
//                             fill="none"
//                         />
//                         <path
//                             d="M400 120 Q420 200 400 280 Q380 200 400 120"
//                             stroke="#f4c430"
//                             strokeWidth="0.5"
//                             fill="none"
//                         />
//                     </g>
//                 ))}

//                 {/* Inner Star */}
//                 {Array.from({ length: 8 }).map((_, i) => (
//                     <g key={i} transform={`rotate(${i * 45} 400 400)`}>
//                         <path
//                             d="M400 250 L420 350 L400 380 L380 350 Z"
//                             fill="#f4c430"
//                             opacity="0.2"
//                         />
//                     </g>
//                 ))}
//             </motion.svg>
//         </div>
//     );
// };

// export default GoldenMandala;
