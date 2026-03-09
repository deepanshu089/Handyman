"use client";

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Moon, Sun, Monitor, UserPlus } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Initialize dark mode from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#007BFF] text-white py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-semibold">
          <Link href="/become-provider" className="flex items-center gap-2 hover:text-white/80 transition-opacity">
            <UserPlus size={16} />
            <span>Become Provider</span>
          </Link>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer hover:text-white/80 transition-opacity">
              <Image src="https://flagcdn.com/w20/gb.png" alt="English" width={20} height={14} className="rounded-sm shadow-sm" unoptimized />
              <span>English</span>
              <ChevronDown size={14} />
            </div>
            
            {/* Theme Toggle */}
            <div className="flex items-center gap-3">
              <Sun size={17} className={!isDarkMode ? 'text-yellow-300' : 'text-white/30'} />
              <button 
                onClick={toggleDarkMode}
                className="relative w-11 h-6 bg-white/20 rounded-full transition-all duration-300 hover:bg-white/30 focus:outline-none border border-white/20"
                aria-label="Toggle Theme"
              >
                <motion.div 
                  animate={{ x: isDarkMode ? 22 : 2.5 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <Moon size={17} className={isDarkMode ? 'text-indigo-200' : 'text-white/30'} />
            </div>
          </div>
        </div>
      </div>

      <nav 
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'shadow-xl py-3 bg-white/90 dark:bg-[#0D1115]/95 backdrop-blur-xl border-b border-black/5 dark:border-white/5' 
            : 'py-5 bg-white dark:bg-[#0D1115]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 bg-[#007BFF] rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-blue-500/30">
                <span className="text-white text-3xl font-black italic">e</span>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white dark:bg-[#0D1115] rounded-full border-4 border-[#007BFF]"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-[#0D1115] dark:text-gray-100 leading-none tracking-tight">
                  eDemand
                </span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mt-1">
                  Home service
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-10">
              {navLinks.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href} 
                  className="relative text-[15px] font-bold text-[#0D1115] dark:text-gray-300 hover:text-[#007BFF] dark:hover:text-[#007BFF] transition-colors font-lexend group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#007BFF] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
              <Link 
                href="/login" 
                className="hidden md:block px-10 py-3 bg-[#007BFF] text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all hover:scale-105 active:scale-95"
              >
                Login
              </Link>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-3 text-[#0D1115] dark:text-gray-300 bg-gray-50 dark:bg-white/5 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/10 transition-all border border-gray-100 dark:border-white/10"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-[#0D1115] shadow-2xl border-t border-gray-50 dark:border-white/5 overflow-hidden px-4 py-8 rounded-b-[2.5rem]"
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="px-6 py-4 text-lg font-black text-[#0D1115] dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-white/5 hover:text-[#007BFF] rounded-2xl transition-all font-lexend"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 mt-2 border-t border-gray-100 dark:border-white/5">
                  <Link
                    href="/login"
                    className="flex w-full items-center justify-center py-5 bg-[#007BFF] text-white rounded-[2rem] font-black text-xl shadow-xl shadow-blue-500/20"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
