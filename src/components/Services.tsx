"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { services } from '@/constants';

export default function Services() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);

  return (
    <section ref={containerRef} id="services" className="py-32 bg-slate-950 relative z-20 overflow-hidden">
      
      {/* Heavy grid bg */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6 md:gap-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-4 md:mb-6 leading-[1.1] md:leading-[0.9]">
              Every trade, <br className="hidden sm:block"/>
              <span className="text-slate-600">mastered.</span>
            </h2>
          </div>
          <button className="flex items-center text-white/50 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold group pb-2 border-b border-white/10 hover:border-white">
            View full catalog <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <motion.div 
          style={{ rotateY, scale, transformPerspective: 1000 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        >
          {services.map((svc, idx) => (
             <motion.div 
               key={svc.id}
               custom={idx}
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ delay: idx * 0.1, duration: 0.8, type: "spring", bounce: 0.4 }}
               whileHover={{ y: -10, scale: 1.02 }}
               className="group relative bg-slate-900 border border-white/5 p-8 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:border-white/20 transition-all"
             >
                {/* Dynamic hover glow */}
                <div className={`absolute top-0 right-0 w-48 h-48 ${svc.bg} rounded-bl-full filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                <div className="flex justify-between items-start mb-16 relative z-10">
                  <div className={`w-16 h-16 rounded-2xl ${svc.bg} flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500`}>
                    <svc.icon className={`w-8 h-8 ${svc.color}`} />
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-3xl font-bold text-white mb-2 tracking-tight group-hover:tracking-normal transition-all">{svc.title}</h3>
                  <p className="text-slate-400 font-light text-lg">{svc.desc}</p>
                </div>
             </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
