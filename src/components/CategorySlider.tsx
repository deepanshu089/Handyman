"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Bug, 
  Zap, 
  Car, 
  Scissors, 
  Hammer,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const categories = [
  { name: 'Pest Control Services', icon: Bug, bgColor: 'bg-cyan-50', iconBg: 'bg-cyan-100', iconColor: 'text-cyan-500' },
  { name: 'Electronic Services', icon: Zap, bgColor: 'bg-blue-50', iconBg: 'bg-blue-100', iconColor: 'text-blue-500' },
  { name: 'Mechanic Services', icon: Car, bgColor: 'bg-indigo-50', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-500' },
  { name: 'Salon Services', icon: Scissors, bgColor: 'bg-red-50', iconBg: 'bg-red-100', iconColor: 'text-red-500' },
  { name: 'Carpenter Services', icon: Hammer, bgColor: 'bg-sky-50', iconBg: 'bg-sky-100', iconColor: 'text-sky-500' },
  // Adding more to make carousel meaningful
  { name: 'Cleaning Services', icon: Bug, bgColor: 'bg-emerald-50', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-500' },
  { name: 'Paint Services', icon: Zap, bgColor: 'bg-purple-50', iconBg: 'bg-purple-100', iconColor: 'text-purple-500' },
];

export default function CategorySlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(5);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 768) setItemsPerView(2);
      else if (window.innerWidth < 1024) setItemsPerView(3);
      else setItemsPerView(5);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => {
    if (currentIndex < categories.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-[#0D1115] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#0D1115] dark:text-white mb-4 font-lexend">
              Essential Repair <span className="text-[#007BFF]">Services</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium font-lexend">Get your home issues fixed by our experts</p>
          </div>
          <Link href="/services" className="text-[#007BFF] font-black hover:underline font-lexend">
            View All
          </Link>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden -my-8 py-8 -mx-4 px-4">
            <motion.div
              animate={{ x: `-${currentIndex * (100 / itemsPerView)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex gap-6"
            >
              {categories.map((cat, idx) => (
                <div 
                  key={idx} 
                  className={`flex-shrink-0`}
                  style={{ width: `calc((100% - ${(itemsPerView - 1) * 24}px) / ${itemsPerView})` }}
                >
                  <motion.div 
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`bg-white dark:bg-gray-800/40 border border-gray-100 dark:border-white/5 rounded-[2rem] p-8 flex flex-col items-center justify-center transition-all cursor-pointer h-[240px] shadow-sm hover:shadow-xl dark:shadow-none`}
                  >
                    <div className={`w-16 h-16 ${cat.iconBg} dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                      <cat.icon className={cat.iconColor} size={28} />
                    </div>
                    <span className="text-sm font-bold text-[#0D1115] dark:text-gray-100 text-center max-w-[120px] leading-tight font-lexend">
                      {cat.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-6 mt-12">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className={`w-14 h-14 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center transition-all shadow-sm ${
              currentIndex === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:border-[#007BFF] hover:text-[#007BFF] dark:text-gray-200 dark:hover:text-[#007BFF] bg-white dark:bg-white/5'
            }`}
          >
            <ChevronLeft size={28} />
          </button>
          <button
            onClick={next}
            disabled={currentIndex >= categories.length - itemsPerView}
            className={`w-14 h-14 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center transition-all shadow-sm ${
              currentIndex >= categories.length - itemsPerView ? 'opacity-20 cursor-not-allowed' : 'hover:border-[#007BFF] hover:text-[#007BFF] dark:text-gray-200 dark:hover:text-[#007BFF] bg-white dark:bg-white/5'
            }`}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      </div>
    </section>
  );
}
