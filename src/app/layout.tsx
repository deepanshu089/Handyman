import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import SmoothScroller from '@/components/SmoothScroller';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'HandyFlow | Premium Home Services',
  description: 'Book trusted and certified home service professionals instantly.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-[initial] bg-slate-950">
      <body suppressHydrationWarning className={`${outfit.variable} font-sans antialiased text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden min-h-screen bg-slate-950`}>
        <SmoothScroller>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
