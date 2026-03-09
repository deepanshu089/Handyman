"use client";

import Image from 'next/image';
import ServiceCard from './ServiceCard';
import Link from 'next/link';

const laundryServices = [
  { title: 'Laundry', providerCount: 12, image: 'https://images.unsplash.com/photo-1545173168-9f1947eeba01?w=800&auto=format&fit=crop&q=60' },
  { title: 'Deep Cleaning', providerCount: 8, image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&auto=format&fit=crop&q=60' },
  { title: 'Full Home Cleaning', providerCount: 15, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=60' },
  { title: 'Sofa Cleaning', providerCount: 5, image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=60' },
];

export default function Services() {
  return (
    <section className="py-20 bg-white dark:bg-[#0D1115]/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#0D1115] dark:text-white mb-4 font-lexend">
              Laundry & Cleaning <span className="text-[#007BFF]">Services</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Professional cleaning for your home and clothes</p>
          </div>
          <Link href="/services/laundry" className="text-[#007BFF] font-black hover:underline font-lexend">
            View All
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {laundryServices.map((service, idx) => (
            <ServiceCard 
              key={service.title} 
              title={service.title} 
              providerCount={service.providerCount} 
              image={service.image} 
            />
          ))}
        </div>

        {/* Promotional Banner */}
        <div className="mt-24 relative w-full h-80 rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-2xl transition-all duration-700">
          <Image 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&auto=format&fit=crop&q=80" 
            alt="Promotion" 
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700/90 via-blue-600/70 to-blue-400/40 dark:from-blue-900/95 dark:via-blue-800/80 dark:to-blue-600/30 flex flex-col justify-center px-8 md:px-16 text-white transition-all duration-500">
            <h3 className="text-3xl md:text-5xl font-black mb-4 max-w-xl leading-tight font-lexend">
              Power Your Business with eDemand
            </h3>
            <p className="text-lg text-white/90 mb-8 max-w-md font-bold font-lexend">
              Join thousands of professionals and grow your service business today.
            </p>
            <button className="w-fit px-10 py-4 bg-white text-[#007BFF] rounded-full font-black text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl hover:shadow-white/20 active:scale-95">
              Register As Provider
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
