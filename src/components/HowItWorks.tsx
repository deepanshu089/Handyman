"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { steps } from '@/constants';

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section ref={containerRef} className="py-32 bg-slate-950 relative overflow-hidden z-20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 flex flex-col items-center">
          <motion.h2 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tighter"
          >
            Three steps to <br className="sm:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-indigo-400">perfect.</span>
          </motion.h2>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-8 pt-10">
          
          {/* Animated Connecting Line */}
          <div className="hidden md:block absolute top-[25%] left-[10%] right-[10%] h-px bg-white/10 z-0 overflow-hidden">
             <motion.div 
               className="h-full bg-gradient-to-r from-transparent via-fuchsia-400 to-indigo-400"
               style={{ width: "100%", x: useTransform(pathProgress, p => `-${100 - p}%`) }}
             />
          </div>

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="relative z-10 flex flex-col items-center group"
            >
              {/* Interactive Node */}
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-24 h-24 rounded-[2rem] bg-slate-900 border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:border-indigo-500/50 transition-colors shadow-2xl">
                   <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-indigo-500/20 to-transparent"></div>
                   <step.icon className="w-10 h-10 text-slate-300 group-hover:text-white transition-colors relative z-10" />
                </div>
                
                {/* Floating Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                  {step.num}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 text-center tracking-tight group-hover:text-indigo-300 transition-colors">{step.title}</h3>
              <p className="text-slate-400 text-center text-lg font-light max-w-[250px]">{step.desc}</p>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
}
