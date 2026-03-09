"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    name: "Hanyan...",
    category: "SAMEERA",
    rating: 5,
    text: "World Cleaning exceeded my expectations with their professional, meticulous, and expert services.",
    avatar: "https://i.pravatar.cc/150?u=hanyan",
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1581578731548-c64695ce6958?w=400&h=400&fit=crop"
    ]
  },
  {
    name: "Hanyan...",
    category: "SAMEERA",
    rating: 5,
    text: "World Cleaning delivered an exceptional kitchen cleaning service that left everything spotless.",
    avatar: "https://i.pravatar.cc/150?u=sameera",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1527515545081-5db817172677?w=400&h=400&fit=crop"
    ],
    hasMore: true
  },
  {
    name: "Wrteam",
    category: "ELECTRIC",
    rating: 5,
    text: "Awesome Service, Polite behaviour, Complete geyser Installation, and explained the usage clearly.",
    avatar: "https://i.pravatar.cc/150?u=wrteam",
    images: [
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=400&fit=crop"
    ]
  },
  {
    name: "Alex",
    category: "PET GROOMING",
    rating: 5,
    text: "My dog looks wonderful! Very gentle and professional team. Highly recommend their services.",
    avatar: "https://i.pravatar.cc/150?u=alex",
    images: [
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=400&fit=crop"
    ]
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setItemsPerView(1);
      else setItemsPerView(2);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => {
    if (currentIndex < reviews.length - itemsPerView) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="py-24 bg-[#f8f9fa] dark:bg-[#0D1115]/50 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Header Content */}
          <div className="w-full lg:w-[35%] shrink-0 pt-8">
            <h2 className="text-5xl md:text-6xl font-black text-[#0D1115] dark:text-white mb-8 leading-[1.1] font-lexend">
              What people say about our services
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl font-medium mb-12 leading-relaxed font-lexend">
              Read feedback from our valued customers to see how we&apos;ve made a difference for them. Your opinion matters to us—share your experience and help others make informed decisions.
            </p>
            
            {/* Navigation Controls */}
            <div className="flex gap-4">
              <button
                onClick={prev}
                disabled={currentIndex === 0}
                className={`w-14 h-14 rounded-full border-2 border-gray-200 dark:border-white/20 flex items-center justify-center transition-all ${
                  currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#007BFF] hover:text-white hover:border-[#007BFF] dark:hover:bg-white dark:hover:text-[#0D1115]'
                } text-[#0D1115] dark:text-white`}
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={next}
                disabled={currentIndex >= reviews.length - itemsPerView}
                className={`w-14 h-14 rounded-full border-2 border-gray-200 dark:border-white/20 flex items-center justify-center transition-all ${
                  currentIndex >= reviews.length - itemsPerView ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#007BFF] hover:text-white hover:border-[#007BFF] dark:hover:bg-white dark:hover:text-[#0D1115]'
                } text-[#0D1115] dark:text-white`}
              >
                <ChevronRight size={28} />
              </button>
            </div>
          </div>

          {/* Testimonial Carousel */}
          <div className="w-full lg:w-[65%]">
            <div className="overflow-visible"> {/* Allow some overlap or extra width if needed, but inner is hidden */}
              <div className="overflow-hidden -my-12 py-12 -mx-4 px-4">
                <motion.div
                  animate={{ x: `-${currentIndex * (100 / itemsPerView)}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 35 }}
                  className="flex gap-8"
                >
                  {reviews.map((review, idx) => (
                    <div 
                      key={idx} 
                      className="flex-shrink-0"
                      style={{ width: `calc((100% - ${(itemsPerView - 1) * 32}px) / ${itemsPerView})` }}
                    >
                      <div className="bg-white dark:bg-[#1a202c] rounded-[2.5rem] p-10 shadow-2xl h-[550px] flex flex-col relative transition-all duration-300 border border-transparent dark:border-white/5">
                        <Quote className="w-16 h-16 text-blue-50/50 dark:text-blue-500/10 absolute top-8 left-8" />
                        
                        <div className="relative z-10 pt-12 flex-1">
                          <p className="text-[#0D1115] dark:text-gray-100 text-xl font-bold mb-10 leading-relaxed font-lexend">
                            {review.text}
                          </p>

                          {/* Image Gallery */}
                          <div className="flex gap-3 mb-12">
                            {review.images.map((img, i) => (
                              <div key={i} className="relative w-20 h-20 rounded-2xl overflow-hidden shadow-md flex-shrink-0 border border-gray-100 dark:border-white/5">
                                <Image 
                                  src={img} 
                                  alt="Service Insight" 
                                  fill 
                                  className="object-cover"
                                  unoptimized
                                />
                                {i === 2 && review.hasMore && (
                                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-lg">
                                    +1
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-50 dark:border-white/10">
                              <Image 
                                src={review.avatar} 
                                alt={review.name} 
                                fill 
                                className="object-cover"
                                unoptimized
                              />
                            </div>
                            <div>
                              <h4 className="font-black text-[#0D1115] dark:text-gray-100 text-lg leading-tight font-lexend">
                                {review.name}
                              </h4>
                              <p className="text-gray-400 dark:text-gray-500 font-extrabold text-[11px] tracking-widest font-lexend uppercase">
                                {review.category}
                              </p>
                            </div>
                          </div>
                          
                          <div className="bg-[#007BFF] text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-blue-200 dark:shadow-none">
                            <Star className="w-4 h-4 fill-white" />
                            <span className="font-black text-sm">{review.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
