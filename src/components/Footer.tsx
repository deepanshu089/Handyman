"use client";

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-32 pb-12 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-t from-indigo-500/10 to-transparent blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Massive 3D CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring" }}
          className="relative bg-gradient-to-br from-indigo-500 to-fuchsia-600 rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 mb-20 md:mb-32 overflow-hidden shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-12 border border-white/20"
        >
          {/* Internal ambient orbs */}
          <div className="absolute -top-10 -left-10 md:-top-20 md:-left-20 w-40 h-40 md:w-80 md:h-80 bg-white/20 blur-[60px] md:blur-[80px] rounded-full mix-blend-overlay"></div>
          <div className="absolute -bottom-10 -right-10 md:-bottom-20 md:-right-20 w-40 h-40 md:w-80 md:h-80 bg-black/30 blur-[60px] md:blur-[80px] rounded-full mix-blend-overlay"></div>

          <div className="relative z-10 w-full md:max-w-2xl">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-4 md:mb-6 tracking-tighter leading-[1] md:leading-[0.9]">
              Reimagine <br className="hidden sm:block"/> home repairs.
            </h2>
            <p className="text-lg sm:text-xl text-white/80 font-light">Join 100,000+ homeowners skipping the hassle. Sign up today and instantly claim <span className="font-bold text-white relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white">$50 off</span> your first booking.</p>
          </div>

          <button className="relative z-10 w-full md:w-auto justify-center bg-white/10 backdrop-blur-xl border border-white/30 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg flex items-center shrink-0 hover:bg-white hover:text-indigo-950 transition-colors shadow-2xl shadow-black/50 overflow-hidden group">
            <span className="relative z-10 flex items-center">
              Claim Offer <ArrowRight className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>

        {/* Links Array */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-12 md:gap-8 mb-24 border-b border-white/10 pb-20">
          
          <div className="col-span-2 md:col-span-4 pr-12">
            <Link href="/" className="flex items-center space-x-2 group mb-8">
              <div className="bg-white/10 p-2.5 rounded-[1rem] backdrop-blur-md border border-white/10 group-hover:border-white/30 transition-colors">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-3xl tracking-tight text-white">handy<span className="text-slate-500">flow</span></span>
            </Link>
            <p className="text-slate-400 font-light leading-relaxed max-w-sm">The world class operating system for maintaining, repairing, and improving your living spaces.</p>
          </div>

          <div className="col-span-1 md:col-span-2 md:col-start-7">
             <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Platform</h4>
             <ul className="space-y-4">
               {['Find a Pro', 'Pricing', 'Testimonials', 'Safety'].map(l => (
                 <li key={l}><Link href="#" className="text-slate-400 hover:text-white transition-colors">{l}</Link></li>
               ))}
             </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
             <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Professionals</h4>
             <ul className="space-y-4">
               {['Join Network', 'Success Stories', 'Pro Guidelines', 'API'].map(l => (
                 <li key={l}><Link href="#" className="text-slate-400 hover:text-white transition-colors">{l}</Link></li>
               ))}
             </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
             <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">Company</h4>
             <ul className="space-y-4">
               {['About Us', 'Careers', 'Press', 'Contact'].map(l => (
                 <li key={l}><Link href="#" className="text-slate-400 hover:text-white transition-colors">{l}</Link></li>
               ))}
             </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm gap-4">
          <p>HandyFlow Inc. © {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
