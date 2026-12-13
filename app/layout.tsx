import type { Metadata } from 'next';
import { Cormorant, Lato, Red_Hat_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ModalsAndDrawers } from '@/components/ModalsAndDrawers';

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Zambial Emeralds — Certified Loose Gemstones & Bespoke Fine Jewelry',
  description:
    'Explore over 14,000 GIA, IGI, and AGL certified natural loose emeralds, rubies, sapphires, and diamonds—or commission a bespoke heirloom setting.',
  openGraph: {
    title: 'Zambial Emeralds — Certified Loose Gemstones & Bespoke Fine Jewelry',
    description:
      'Explore over 14,000 GIA, IGI, and AGL certified natural loose emeralds, rubies, sapphires, and diamonds—or commission a bespoke heirloom setting.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zambial Emeralds — Certified Loose Gemstones & Bespoke Fine Jewelry',
    description:
      'Explore over 14,000 GIA, IGI, and AGL certified natural loose emeralds, rubies, sapphires, and diamonds—or commission a bespoke heirloom setting.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} ${redHatMono.variable}`}
    >
      <body className="bg-light-surface text-light-on-surface antialiased min-h-screen flex flex-col">
        <StoreProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <ModalsAndDrawers />
        </StoreProvider>
      </body>
    </html>
  );
}
