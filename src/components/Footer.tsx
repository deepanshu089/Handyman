"use client";

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0D1115] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: About */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 bg-[#007BFF] rounded-2xl flex items-center justify-center transform group-hover:rotate-6 transition-transform shadow-lg shadow-blue-500/20">
                <span className="text-white text-3xl font-black italic">e</span>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#0D1115] rounded-full border-4 border-[#007BFF]"></div>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl font-black text-white leading-none tracking-tight">
                  eDemand
                </span>
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mt-1">
                  Home service
                </span>
              </div>
            </Link>
            <p className="text-gray-400 font-medium leading-relaxed">
              eDemand is your one-stop solution for all service needs at your doorstep. We connect you with top-rated professionals for a seamless experience.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#007BFF] transition-all transform hover:scale-110">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-[#007BFF]">
              Page Links
            </h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'Sub Categories', 'Providers', 'Blogs', 'About Us', 'Contact Us'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-gray-400 hover:text-[#007BFF] hover:pl-2 transition-all font-medium">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-[#007BFF]">
              Contact Us
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#007BFF]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Email</p>
                  <p className="text-gray-300 font-bold">support@edemand.com</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#007BFF]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-gray-300 font-bold">+91 123 456 7890</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#007BFF]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Address</p>
                  <p className="text-gray-300 font-bold">Bhuj, Gujarat, India</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: App Store */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-3 after:left-0 after:w-12 after:h-1 after:bg-[#007BFF]">
              Download App
            </h4>
            <p className="text-gray-400 mb-8 font-medium">
              Get the eDemand app for a better experience on your mobile device.
            </p>
            <div className="flex flex-col gap-4">
              <Link href="#" className="flex items-center gap-3 bg-gray-800 p-3 rounded-xl border border-gray-700 hover:border-[#007BFF] transition-all">
                <div className="w-8 h-8 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M17.523 15.341c-.551 0-1 .449-1 1s.449 1 1 1h1c.551 0 1-.449 1-1s-.449-1-1-1h-1zm.477-3c-.551 0-1 .449-1 1s.449 1 1 1h2.5c.551 0 1-.449 1-1s-.449-1-1-1h-2.5zm-5 6c-.551 0-1 .449-1 1s.449 1 1 1h1c.551 0 1-.449 1-1s-.449-1-1-1h-1zm-6-3c-.551 0-1 .449-1 1s.449 1 1 1h2.5c.551 0 1-.449 1-1s-.449-1-1-1h-2.5zm-1.477-9h-1.5c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h15c1.103 0 2-.897 2-2v-12c0-1.103-.897-2-2-2h-11.233l2.843-4.264c.266-.399.157-.937-.242-1.203s-.938-.157-1.203.242l-3.665 5.225zm8.477 12c.551 0 1 .449 1 1s-.449 1-1 1h-2.5c-.551 0-1-.449-1-1s.449-1 1-1h2.5zm0-3c.551 0 1 .449 1 1s-.449 1-1 1h-2.5c-.551 0-1-.449-1-1s.449-1 1-1h2.5zm-3-6c.551 0 1 .449 1 1s-.449 1-1 1h-2.5c-.551 0-1-.449-1-1s.449-1 1-1h2.5z"/></svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none mb-1">Get it on</p>
                  <p className="text-sm font-bold leading-none">Google Play</p>
                </div>
              </Link>
              <Link href="#" className="flex items-center gap-3 bg-gray-800 p-3 rounded-xl border border-gray-700 hover:border-[#007BFF] transition-all">
                <div className="w-8 h-8 flex items-center justify-center">
                   <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.31-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.24-1.99 1.1-3.14-1.01.04-2.24.67-2.96 1.51-.64.73-1.2 1.91-1.05 3.02 1.12.09 2.23-.6 2.91-1.39z"/></svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none mb-1">Download on the</p>
                  <p className="text-sm font-bold leading-none">App Store</p>
                </div>
              </Link>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} eDemand. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
