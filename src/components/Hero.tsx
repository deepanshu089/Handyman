"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, MapPin, ShieldCheck, Zap } from 'lucide-react';
import React, { useRef } from 'react';

const FloatingOrb = ({ color, size, top, left, delay }: { color: string, size: string, top: string, left: string, delay: number }) => {
  return (
    <motion.div
      initial={{ y: 0, x: 0, scale: 1 }}
      animate={{
        y: [0, -30, 20, 0],
        x: [0, 20, -20, 0],
        scale: [1, 1.05, 0.95, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
        delay: delay,
      }}
      className={`absolute ${size} ${color} rounded-full blur-[100px] opacity-40 mix-blend-screen pointer-events-none`}
      style={{ top, left }}
    />
  );
};

export default function ParallaxHero() {
  const containerRef = useRef(null);
  
  // Create beautiful parallax values tied to scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  
  return (
    <div ref={containerRef} className="relative min-h-[110vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950 pt-32 pb-20 z-0">
      
      {/* Dynamic Grid Background */}
      <motion.div 
        style={{ scale: bgScale }}
        className="absolute inset-0 z[-1] pointer-events-none"
      >
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_20%,transparent_100%)]"></div>
         <FloatingOrb color="bg-indigo-600" size="w-96 h-96" top="-10%" left="10%" delay={0} />
         <FloatingOrb color="bg-fuchsia-600" size="w-[30rem] h-[30rem]" top="20%" left="60%" delay={2} />
         <FloatingOrb color="bg-cyan-600" size="w-80 h-80" top="60%" left="-10%" delay={4} />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">
        
        {/* Animated Pill */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative group cursor-pointer mb-10"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-full blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-500"></div>
          <div className="relative bg-slate-900 border border-white/10 px-5 py-2.5 rounded-full flex items-center gap-3 backdrop-blur-xl">
             <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.5)] animate-pulse"></div>
             <span className="text-sm font-semibold text-slate-200 tracking-wide uppercase">Over 500+ professionals online now</span>
          </div>
        </motion.div>

          <motion.h1 
            style={{ y: titleY, opacity: titleOpacity }} 
            className="text-center w-full max-w-5xl will-change-transform"
          >
            <div className="text-[3.5rem] sm:text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tighter text-white mb-6 leading-[1.1] md:leading-[0.9] drop-shadow-2xl flex flex-col items-center">
              <span className="inline-block overflow-hidden pb-1 md:pb-2">
                <motion.span 
                   initial={{ y: "100%" }} 
                   animate={{ y: 0 }} 
                   transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
                   className="block"
                >
                  Service beyond
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden relative">
                <motion.span 
                   initial={{ y: "100%" }} 
                   animate={{ y: 0 }} 
                   transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                   className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-amber-400 pb-2 md:pb-4"
                >
                  expectations.
                </motion.span>
              </span>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
            >
              The ultimate home care platform combining top-tier vetted tradesmen with a seamless booking experience.
            </motion.p>
          </motion.h1>

        {/* High-end Glass Search Component */}
        <motion.div 
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, type: "spring", stiffness: 50 }}
          className="w-full max-w-4xl mt-16 relative"
        >
          {/* Glowing border effect */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-indigo-500/50 via-fuchsia-500/50 to-cyan-500/50 rounded-[2.5rem] md:rounded-full opacity-60 blur-sm z-[-1]"></div>
          
          <div className="bg-slate-900/60 backdrop-blur-2xl p-2 md:p-3 rounded-[2.5rem] md:rounded-full border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <form className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-white/10">
              
              <div className="w-full lg:w-[45%] flex items-center px-4 sm:px-6 py-4 relative group border-b md:border-b-0 md:border-r border-white/10">
                <Search className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-400 group-hover:text-fuchsia-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Electrician, plumber..."
                  className="w-full bg-transparent border-none focus:ring-0 px-3 sm:px-4 text-lg sm:text-xl text-white placeholder-slate-500 outline-none font-medium h-10 sm:h-12"
                />
              </div>

              <div className="w-full lg:w-[35%] flex items-center px-4 sm:px-6 py-4 relative group">
                <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-400 group-hover:text-fuchsia-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Zip code or city"
                  className="w-full bg-transparent border-none focus:ring-0 px-3 sm:px-4 text-lg sm:text-xl text-white placeholder-slate-500 outline-none font-medium h-10 sm:h-12"
                />
              </div>

              <div className="w-full md:w-[20%] p-2">
                <button
                  type="button"
                  className="w-full relative overflow-hidden group bg-white text-slate-950 h-14 md:h-[60px] rounded-2xl md:rounded-full font-bold text-lg flex items-center justify-center transition-transform hover:scale-[1.02]"
                >
                  <span className="relative z-10 flex items-center">
                    Book Pro <Zap className="w-5 h-5 ml-1 inline-block group-hover:fill-amber-400 transition-colors" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-fuchsia-200 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </div>

            </form>
          </div>
        </motion.div>

      </div>

      {/* Hero Bottom Gradient fade into next section */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none z-10"></div>
    </div>
  );
}
