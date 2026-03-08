"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Star, ArrowRight } from 'lucide-react';
import { providers } from '@/constants';

export default function FeaturedProviders() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const cardsXOffset = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  
  return (
    <section ref={containerRef} className="py-32 bg-slate-950 relative overflow-hidden z-10">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 relative">
          <div className="max-w-2xl relative z-10">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-emerald-400 font-bold uppercase tracking-widest text-xs mb-4 block"
            >
              Elite Professionals
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 sm:mb-6 tracking-tighter"
            >
              Master craftsmen,<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                at your fingertips.
              </span>
            </motion.h2>
          </div>
        </div>

        <motion.div 
          style={{ x: cardsXOffset }}
          className="flex flex-nowrap md:grid md:grid-cols-3 gap-8 pb-12 overflow-x-auto snap-x snap-mandatory md:overflow-x-visible md:snap-none hide-scrollbar"
        >
          {providers.map((provider, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.7, type: "spring" }}
              className={`snap-center shrink-0 w-[85vw] md:w-auto bg-slate-900 border border-white/5 rounded-[2rem] p-8 hover:border-emerald-500/30 transition-all group relative overflow-hidden flex flex-col shadow-2xl z-10`}
            >
              {/* Card internal gradient */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${provider.color} to-transparent rounded-bl-full -z-10 opacity-30 group-hover:scale-110 transition-transform duration-700 ease-out`}></div>
              
              <div className="flex items-start justify-between mb-10 relative z-10">
                <div className="relative group-hover:scale-105 transition-transform duration-500">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl relative">
                    <img src={provider.img} alt={provider.name} className="w-full h-full object-cover filter brightness-90 group-hover:brightness-110 transition-all" />
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-emerald-500 text-slate-950 rounded-xl p-1.5 shadow-lg">
                    <ShieldCheck size={16} className="fill-emerald-500 text-slate-950 stroke-[3]" />
                  </div>
                </div>
                
                <div className="bg-white/5 backdrop-blur-md border border-white/10 flex items-center px-3 py-1.5 rounded-full gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white text-sm">{provider.rating}</span>
                </div>
              </div>

              <div className="relative z-10 mt-auto">
                <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors tracking-tight">{provider.name}</h3>
                <p className="text-slate-400 font-medium mb-6 uppercase tracking-wider text-xs">{provider.role}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {provider.tags.map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-white/5 border border-white/10 text-slate-300 rounded-lg text-xs font-semibold tracking-wide backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center group-hover:border-emerald-500/30 transition-colors relative z-10 overflow-hidden rounded-b-xl">
                 <div className="text-slate-500 text-sm font-semibold">{provider.reviews} jobs completed</div>
                 
                 {/* Sliding animated button */}
                 <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:w-full group-hover:rounded-xl transition-all duration-300 overflow-hidden relative cursor-pointer">
                    <ArrowRight className="w-4 h-4 text-white absolute group-hover:translate-x-12 transition-transform duration-300" />
                    <span className="text-slate-950 font-bold text-sm absolute opacity-0 -translate-x-12 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 delay-75">
                      Book {provider.name.split(' ')[0]}
                    </span>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
