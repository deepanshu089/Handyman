import { Home, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#04081c] border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 border-b md:border-b-0 pb-8 md:pb-0">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Home className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                HandyFlow
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              The easiest way to book trusted home services. Professional results, highly rated pros.
            </p>
            <div className="flex space-x-4 text-gray-400 hover:text-gray-600">
              <Link href="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-pink-600 transition-colors"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-blue-700 transition-colors"><Linkedin size={20} /></Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-sm tracking-wider">Customers</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li><Link href="#how-it-works" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">How it works</Link></li>
              <li><Link href="/safety" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Safety Guarantee</Link></li>
              <li><Link href="/services" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Services Directory</Link></li>
              <li><Link href="/login" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-sm tracking-wider">Professionals</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li><Link href="/provider" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Become a Provider</Link></li>
              <li><Link href="/pro-login" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pro Portal</Link></li>
              <li><Link href="/success-stories" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-sm tracking-wider">Contact</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li>support@handyflow.com</li>
              <li>1-800-123-4567</li>
              <li>123 Repair Lane<br />San Francisco, CA 94103</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} HandyFlow Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-gray-900 dark:hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/sitemap" className="hover:text-gray-900 dark:hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
