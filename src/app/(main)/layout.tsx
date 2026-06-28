import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { LoadingScreen } from '@/components/loading/LoadingScreen';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Intel Core i5 - Powering the Future',
    template: '%s | Intel Core i5 Showcase',
  },
  description: 'Experience the future of computing with Intel Core i5 processors. Up to 14 cores, AI acceleration, and revolutionary performance for gaming, creation, and productivity.',
  keywords: ['Intel', 'Core i5', 'processor', 'CPU', 'gaming', 'AI', 'performance', 'computing'],
  authors: [{ name: 'Intel' }],
  creator: 'Intel',
  publisher: 'Intel',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://intel.com/core-i5',
    siteName: 'Intel Core i5 Showcase',
    title: 'Intel Core i5 - Powering the Future',
    description: 'Experience the future of computing with Intel Core i5 processors.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Intel Core i5 Processor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intel Core i5 - Powering the Future',
    description: 'Experience the future of computing with Intel Core i5 processors.',
    images: ['/og-image.jpg'],
    creator: '@intel',
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#030408',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.intel.com" />
      </head>
      <body className="min-h-full flex flex-col bg-intel-dark-900 text-white">
        <SmoothScrollProvider>
          <LoadingScreen />
          <main className="flex-1 relative">{children}</main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}