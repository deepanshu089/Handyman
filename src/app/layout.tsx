import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'eDemand | One Stop Solution For Your All Services',
  description: 'Find the best service providers for all your home needs. Vetted, professional, and reliable.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased overflow-x-hidden min-h-screen bg-white dark:bg-[#0D1115] transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
