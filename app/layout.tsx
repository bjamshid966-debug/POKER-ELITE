import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PokerElite Casino - Premium Poker & Gaming Platform',
  description: 'Professional Texas Hold\'em poker and casino games. Experience the thrill of high-stakes gaming with stunning graphics and fair play.',
  openGraph: {
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511193311914-0346f9efe16d?w=1200',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511193311914-0346f9efe16d?w=1200',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-[#050510] text-white antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
