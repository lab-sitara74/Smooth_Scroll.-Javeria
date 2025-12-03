// "use client";
// import React from "react";
// import { SparklesCore } from "@/components/ui/sparkles";
// import { motion } from "motion/react";

// export const ColourfulText: React.FC<{ text: string }> = ({ text }) => {
//   return (
//     <div className="relative inline-block mt-8 px-10 py-6 rounded-2xl bg-gradient-to-br from-gray-900 via-black to-gray-900 shadow-2xl border border-white/10 overflow-hidden group transition-all duration-500 hover:scale-105">
//       {/* 🌌 Animated glowing border */}
//       <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-75 blur-lg animate-pulse"></div>

//       {/* ✨ Sparkle Layers */}
//       <div className="absolute inset-0 rounded-2xl overflow-hidden z-0">
//         <SparklesCore
//           background="transparent"
//           minSize={0.6}
//           maxSize={2.5}
//           particleDensity={120}
//           particleColor="#ffffff"
//           className="w-full h-full animate-pulse"
//         />
//         <SparklesCore
//           background="transparent"
//           minSize={0.4}
//           maxSize={1.8}
//           particleDensity={80}
//           particleColor="#ff6ec7"
//           className="w-full h-full"
//         />
//         <SparklesCore
//           background="transparent"
//           minSize={0.2}
//           maxSize={1.2}
//           particleDensity={60}
//           particleColor="#8b5cf6"
//           className="w-full h-full"
//         />
//       </div>

//       {/* 🌈 Soft background gradient for depth */}
//       <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-purple-500/10 to-indigo-500/10 blur-3xl opacity-70 z-0"></div>

//       {/* 🌟 Animated Text */}
//       <motion.h1
//         initial={{ opacity: 0, scale: 0.9, y: 20 }}
//         whileInView={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className="relative z-10 text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent leading-tight text-center drop-shadow-lg"
//       >
//         {text}
//       </motion.h1>
//     </div>
//   );
// };

