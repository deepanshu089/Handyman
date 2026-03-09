"use client";

import { MapPin, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600" 
          alt="Home Services Professionals"
          fill
          className="object-cover transition-opacity duration-700"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50 dark:bg-black/80 z-10 transition-colors duration-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col items-center text-center">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-7xl font-black text-white mb-12 leading-tight tracking-tight max-w-5xl font-lexend drop-shadow-lg shadow-black/50"
        >
          One Stop Solution For <br className="hidden md:block" /> Your All Services
        </motion.h1>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-4xl bg-white dark:bg-gray-900/40 backdrop-blur-xl p-2 rounded-2xl shadow-xl flex flex-col md:flex-row items-center transition-all duration-300 border border-transparent dark:border-white/5"
        >
          {/* Location Input */}
          <div className="flex-1 flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 dark:border-white/5 group">
            <MapPin className="w-5 h-5 text-[#007BFF] mr-3" />
            <input
              type="text"
              placeholder="Enter Location, Area or City Name etc..."
              className="w-full bg-transparent border-none focus:ring-0 text-[#0D1115] dark:text-gray-100 font-bold placeholder-gray-400 outline-none font-lexend"
            />
          </div>

          {/* Search Button */}
          <button
            className="w-full md:w-auto px-10 py-4 bg-[#007BFF] hover:bg-blue-600 text-white rounded-xl font-black flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-500/20"
          >
            <Search className="w-5 h-5" />
            <span className="font-lexend">Search</span>
          </button>
        </motion.div>
      </div>

      {/* Decorative Wave at the very bottom if needed to transition to next section */}
      <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none">
        <svg className="w-full h-12 md:h-24 fill-white dark:fill-[#0D1115] transition-colors duration-300" preserveAspectRatio="none" viewBox="0 0 1440 120">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}
