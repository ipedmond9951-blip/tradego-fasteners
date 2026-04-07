import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'TradeGo Fasteners | Professional Fastener Manufacturer & Supplier',
    template: '%s | TradeGo Fasteners',
  },
  description: 'TradeGo Fasteners is a professional fastener manufacturer and supplier specializing in drywall screws, fiberboard screws, self-drilling screws, bolts, and nuts. Quality products, competitive prices, global delivery.',
  keywords: ['fastener manufacturer', 'fastener supplier', 'drywall screws', 'fiberboard screws', 'self-drilling screws', 'bolts', 'nuts', 'hardware exporter'],
  authors: [{ name: 'TradeGo Fasteners' }],
  creator: 'TradeGo Fasteners',
  publisher: 'TradeGo Fasteners',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tradego-fasteners.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'TradeGo Fasteners | Professional Fastener Manufacturer & Supplier',
    description: 'Professional fastener manufacturer specializing in drywall screws, fiberboard screws, self-drilling screws, bolts, and nuts. Quality products, competitive prices, global delivery.',
    url: 'https://tradego-fasteners.com',
    siteName: 'TradeGo Fasteners',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TradeGo Fasteners | Professional Fastener Manufacturer',
    description: 'Professional fastener manufacturer specializing in quality fasteners for global markets.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
