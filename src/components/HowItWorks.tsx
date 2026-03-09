"use client";

import { motion } from 'framer-motion';
import { Settings, Users, Monitor, ShieldCheck } from 'lucide-react';

const steps = [
  {
    title: 'Request Service',
    description: 'Easily request the service you need with just a few taps. Get started quickly and effortlessly!',
    icon: Settings,
  },
  {
    title: 'Match with Providers',
    description: 'Find the perfect provider for your service needs. Our smart matching ensures you get the best fit.',
    icon: Users,
  },
  {
    title: 'Monitor Progress',
    description: 'Stay updated on your service progress in real-time. Track every step and stay informed.',
    icon: Monitor,
  },
  {
    title: 'Receive Quality Results',
    description: 'Enjoy top-quality results delivered right to your doorstep. Satisfaction guaranteed with every service.',
    icon: ShieldCheck,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white dark:bg-[#0D1115] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-[#0D1115] dark:text-white mb-6 font-lexend">
          How <span className="text-[#007BFF]">eDemand</span> Work
        </h2>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-lg max-w-3xl mx-auto mb-20 leading-relaxed font-lexend">
          Learn how eDemand streamlines the service booking process for you. From selecting your desired service to tracking its progress, our user-friendly platform ensures a seamless experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center group"
            >
              {/* Circular Icon Container */}
              <div className="relative mb-10">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-blue-100 dark:bg-blue-900/20 rounded-full scale-110 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Visual Circles */}
                <div className="relative w-32 h-32 rounded-full bg-white dark:bg-white/5 flex items-center justify-center p-4 border border-gray-100 dark:border-white/10 shadow-md hover:shadow-xl transition-all duration-500 group-hover:scale-105">
                  <div className="w-20 h-20 rounded-full bg-[#007BFF] flex items-center justify-center shadow-lg shadow-blue-200 dark:shadow-none">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-extrabold text-[#0D1115] dark:text-gray-100 mb-4 group-hover:text-[#007BFF] transition-colors font-lexend">
                {step.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 font-bold leading-relaxed font-lexend text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
