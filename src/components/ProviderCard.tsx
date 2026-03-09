"use client";

import { motion } from 'framer-motion';
import { Settings, MapPin, Star } from 'lucide-react';

interface ProviderCardProps {
  name: string;
  distance: string;
  rating: number;
}

export default function ProviderCard({ name, distance, rating }: ProviderCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-[#1a202c] rounded-[2rem] border border-gray-100 dark:border-white/5 p-8 flex flex-col items-center text-center shadow-lg shadow-gray-100/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-100/30 transition-all cursor-pointer group"
    >
      <div className="w-24 h-24 bg-blue-50 dark:bg-blue-500/10 rounded-full flex items-center justify-center mb-6 border border-transparent dark:border-blue-500/20 transition-all">
        <Settings className="w-10 h-10 text-[#007BFF] group-hover:rotate-45 transition-transform" />
      </div>
      
      <h3 className="text-xl font-extrabold text-[#0D1115] dark:text-gray-100 mb-2 group-hover:text-[#007BFF] transition-colors leading-tight">
        {name}
      </h3>
      
      <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 font-bold text-sm mb-4">
        <MapPin className="w-4 h-4" />
        <span>{distance} Away</span>
      </div>
      
      <div className="flex items-center gap-1 mb-8">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200 dark:text-gray-700'}`} 
          />
        ))}
        <span className="text-xs font-bold text-gray-400 ml-1">{rating}</span>
      </div>
      
      <button className="w-full py-3.5 border-2 border-[#007BFF] text-[#007BFF] rounded-full font-bold text-sm group-hover:bg-[#007BFF] group-hover:text-white transition-all">
        View Services
      </button>
    </motion.div>
  );
}
