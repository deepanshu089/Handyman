"use client";

import ProviderCard from './ProviderCard';
import Link from 'next/link';

const providers = [
  { name: 'Elite Cleaners', distance: '1.2 KM', rating: 4.8 },
  { name: 'Pro Fixers', distance: '0.5 KM', rating: 4.9 },
  { name: 'Pure Water Solutions', distance: '2.3 KM', rating: 4.5 },
  { name: 'Master Painters', distance: '1.8 KM', rating: 4.7 },
];

export default function FeaturedProviders() {
  return (
    <section className="py-24 bg-white dark:bg-[#0D1115] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-[#0D1115] dark:text-white mb-4 font-lexend">
              Our Elite <span className="text-[#007BFF]">Providers</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Top rated professionals selected for you</p>
          </div>
          <Link href="/providers" className="text-[#007BFF] font-black hover:underline font-lexend">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {providers.map((provider) => (
            <ProviderCard 
              key={provider.name}
              name={provider.name}
              distance={provider.distance}
              rating={provider.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
