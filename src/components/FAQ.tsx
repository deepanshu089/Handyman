"use client";

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "Can I get a refund for a service on eDemand?",
    answer: "Yes, refunds are processed according to our cancellation policy. If a service is not delivered as promised, you can request a refund through our support channel."
  },
  {
    question: "How does eDemand handle payments?",
    answer: "We support various secure payment methods including credit/debit cards, digital wallets, and net banking to ensure a smooth transaction process."
  },
  {
    question: "Can I book services in advance on eDemand?",
    answer: "Absolutely! You can schedule services at your convenience by selecting your preferred date and time during the booking process."
  },
  {
    question: "What types of services can be offered on eDemand?",
    answer: "We offer a wide range of services including cleaning, plumbing, electrical work, beauty treatments, pest control, and much more."
  },
  {
    question: "Can I request a specific service provider on eDemand?",
    answer: "Yes, you can browse through provider profiles, read reviews, and choose the specific professional you'd like to hire for your task."
  },
  {
    question: "Is eDemand easy to use for customers and service providers?",
    answer: "Definitely. Our platform is designed with a user-friendly interface to make booking and managing services effortless for everyone."
  },
  {
    question: "How do I rate and provide feedback on a service provider on eDemand?",
    answer: "After your service is completed, you'll be prompted to rate your experience and leave a detailed review for the professional."
  },
  {
    question: "What is the technology used to build eDemand?",
    answer: "eDemand is built using cutting-edge technologies like Next.js, React, and Tailwind CSS to ensure a fast, reliable, and secure experience."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#f0f7ff] dark:bg-[#0D1115] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-[#0D1115] dark:text-white mb-6 font-lexend">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-500 dark:text-gray-400 font-medium text-lg max-w-3xl mx-auto mb-20 leading-relaxed font-lexend">
          Find answers to common questions about our services, how to use the app, and more. If you have any additional questions, feel free to reach out to our support team for further assistance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-left items-start">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`rounded-lg overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md dark:shadow-none ring-1 ring-gray-100 dark:ring-white/5' : 'shadow-sm dark:shadow-none'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full px-6 py-5 flex justify-between items-center text-left transition-colors duration-300 ${
                    isOpen 
                      ? 'bg-[#2d3748] dark:bg-[#1a202c] text-white' 
                      : 'bg-white dark:bg-[#1a202c] text-[#0D1115] dark:text-white hover:bg-gray-50 dark:hover:bg-[#2d3748]/50'
                  }`}
                >
                  <span className={`text-[15px] font-bold pr-4 leading-snug font-lexend ${isOpen ? 'text-white' : 'text-[#0D1115] dark:text-white'}`}>
                    {faq.question}
                  </span>
                  <div className="shrink-0">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-white" strokeWidth={3} />
                    ) : (
                      <Plus className="w-5 h-5 text-[#0D1115] dark:text-white" strokeWidth={3} />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden bg-white dark:bg-[#0D1115] border-t-0 border-x border-b border-gray-100 dark:border-white/5 rounded-b-lg"
                    >
                      <div className="p-6 text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed font-lexend">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
