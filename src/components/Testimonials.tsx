"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Thompson",
    role: "Homeowner in Austin",
    content: "I've never experienced anything like HandyFlow. The plumber arrived in 30 minutes, diagnosed the issue instantly, and charged exactly what was quoted on the app. An absolute game changer for home maintenance.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&q=80"
  },
  {
    name: "Samantha Lee",
    role: "Real Estate Agent",
    content: "As someone who flips houses, finding reliable contractors was my biggest bottleneck. HandyFlow gives me access to top-tier vetted professionals on demand. I use it at least twice a week.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80"
  },
  {
    name: "Marcus Johnson",
    role: "New Dad",
    content: "When our AC broke during the hottest week of the year with a newborn in the house, I panicked. HandyFlow connected me with an HVAC pro who fixed it same-day. Worth every single penny.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80"
  },
  {
    name: "Emily Chen",
    role: "Interior Designer",
    content: "The painters I booked through this platform were meticulous. They protected all the furniture, gave perfect lines, and cleaned up so well you wouldn't know they were here. Flawless execution.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"
  },
  {
    name: "David Wright",
    role: "Property Manager",
    content: "Handling maintenance requests used to be a nightmare of phone tag. Now I just plug the details into HandyFlow, a pro accepts it, and my tenants are thrilled. Saves me dozens of hours a month.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80"
  }
];

export default function Testimonials() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={containerRef} className="py-32 bg-slate-950 relative overflow-hidden z-20">
      
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0">
        <motion.div 
           style={{ y: y1 }}
           className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-screen"
        ></motion.div>
        <motion.div 
           style={{ y: y2 }}
           className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-fuchsia-500/10 rounded-full blur-[100px] mix-blend-screen"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20">
        <motion.div 
          style={{ scale, opacity }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-fuchsia-400 font-bold uppercase tracking-widest text-xs mb-4 block">Wall of Love</span>
          <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-6 leading-tight">
            Don&apos;t just take <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-indigo-400 italic font-medium">our word for it.</span>
          </h2>
        </motion.div>
      </div>

      {/* 3D Parallax Marquee Sets */}
      <div className="relative z-10 flex flex-col gap-6 transform -rotate-2 scale-105">
        
        <Marquee speed={40} gradient={true} gradientColor="slate-950" gradientWidth={200} pauseOnHover className="py-4">
          {testimonials.map((t, i) => (
            <TestimonialCard key={`top-${i}`} testimonial={t} />
          ))}
        </Marquee>

        <Marquee speed={35} direction="right" gradient={true} gradientColor="slate-950" gradientWidth={200} pauseOnHover className="py-4">
          {[...testimonials].reverse().map((t, i) => (
            <TestimonialCard key={`bottom-${i}`} testimonial={t} />
          ))}
        </Marquee>

      </div>
    </section>
  );
}

interface TestimonialType {
  name: string;
  role: string;
  content: string;
  rating: number;
  img: string;
}

// Extracted inner component for complex individual card hover physics
function TestimonialCard({ testimonial }: { testimonial: TestimonialType }) {
  return (
    <motion.div 
      whileHover={{ y: -10, rotate: -2, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="mx-4 w-[400px] md:w-[450px] bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 relative overflow-hidden group cursor-grab active:cursor-grabbing shadow-xl shadow-black/50"
    >
      {/* Glowing cursor-tracking orb effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-fuchsia-500/0 to-indigo-500/0 group-hover:from-indigo-500/10 group-hover:via-fuchsia-500/10 group-hover:to-indigo-500/10 transition-colors duration-500 -z-10"></div>
      
      <Quote className="absolute top-6 right-8 w-24 h-24 text-white/5 -z-10 rotate-12 group-hover:rotate-0 transition-transform duration-500 group-hover:text-white/10" />

      <div className="flex gap-1 mb-6">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-emerald-400 fill-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
        ))}
      </div>

      <p className="text-lg text-slate-300 font-light leading-relaxed mb-8 relative z-10 group-hover:text-white transition-colors">
        &quot;{testimonial.content}&quot;
      </p>

      <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-fuchsia-400/50 transition-all">
          <img src={testimonial.img} alt={testimonial.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
        </div>
        <div>
          <h4 className="text-white font-bold tracking-tight">{testimonial.name}</h4>
          <p className="text-slate-500 text-sm uppercase tracking-wider font-semibold">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
