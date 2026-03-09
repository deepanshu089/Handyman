"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  title: string;
  image: string;
  providerCount: number;
}

export default function ServiceCard({ title, image, providerCount }: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer group shadow-lg shadow-blue-100/20"
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700"
        unoptimized
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
        <h3 className="text-xl font-extrabold text-white mb-1 group-hover:text-[#007BFF] transition-colors">
          {title}
        </h3>
        <p className="text-white/80 text-sm font-medium">
          {providerCount} Providers
        </p>
      </div>
      
      {/* Decorative Border on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#007BFF]/50 rounded-3xl transition-all duration-300"></div>
    </motion.div>
  );
}
