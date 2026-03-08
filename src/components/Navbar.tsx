"use client";

import { useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  const { scrollY } = useScroll();
  const navBg = useTransform(
    scrollY,
    [0, 50],
    ["rgba(15, 23, 42, 0)", "rgba(15, 23, 42, 0.70)"]
  );
  
  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.08)"]
  );

  const navBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(16px)"]
  );

  const navY = useTransform(scrollY, [0, 50], [20, 10]);

  return (
    <motion.div 
      style={{ y: navY }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      <motion.nav
        style={{ 
          backgroundColor: navBg, 
          borderColor: navBorder,
          backdropFilter: navBlur,
          WebkitBackdropFilter: navBlur
        }}
        className="mt-6 border border-transparent rounded-full px-5 py-3 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.1)] transition-shadow duration-300"
      >
        <div className="flex justify-between items-center relative">
          
          <Link href="/" className="flex items-center space-x-2 group z-20">
            <div className="bg-indigo-500 rounded-xl p-2 text-white shadow-lg shadow-indigo-500/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white/90">
              handy<span className="text-indigo-400">flow.</span>
            </span>
          </Link>
          
          {/* Desktop Center Menu - Floating effect */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-1">
            {['Services', 'How it Works', 'Professionals'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                className="relative px-5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-full group transition-colors"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute inset-0 bg-white/5 rounded-full scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3 z-20">
            <Link href="/login" className="px-5 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <div className="h-4 w-px bg-white/10 mx-1"></div>
            <Link 
              href="/signup" 
              className="relative overflow-hidden px-6 py-2 bg-white text-slate-900 text-sm font-bold rounded-full group"
            >
              <span className="relative z-10 group-hover:text-indigo-900 transition-colors">Get Started</span>
              <div className="absolute inset-0 bg-indigo-100 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center z-20">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-white/5 p-2 rounded-full border border-white/10 text-white hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden absolute top-20 left-4 right-4 z-[60] pointer-events-auto"
          >
            <div className="bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-2xl flex flex-col space-y-2">
              {['Services', 'How it Works', 'Professionals'].map((item) => (
                <Link 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-5 py-3.5 text-base font-semibold text-slate-200 hover:bg-white/5 rounded-2xl transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <div className="h-px bg-white/10 my-3" />
              <Link href="/signup" className="px-5 py-4 bg-white text-slate-900 rounded-2xl text-center font-bold tracking-wide">
                Get Started Today
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
