import React from 'react';
import { LucideIcon } from 'lucide-react';
import Image from 'next/image';

interface ServiceCardProps {
  title: string;
  icon: LucideIcon;
  image: string;
  description: string;
}

export default function ServiceCard({ title, icon: Icon, image, description }: ServiceCardProps) {
  return (
    <div className="group rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer flex flex-col h-full transform hover:-translate-y-1">
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute bottom-4 left-4 z-20 flex items-center space-x-2">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <Icon size={20} />
          </div>
          <h3 className="text-xl font-bold text-white drop-shadow-md">{title}</h3>
        </div>
      </div>
      <div className="p-5 flex-grow flex flex-col justify-between">
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
          View Details
          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
