import type { Metadata } from 'next';
import { Cormorant, Lato, Red_Hat_Mono } from 'next/font/google';
import './globals.css';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { StoreProvider } from '@/components/StoreContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ModalsAndDrawers } from '@/components/ModalsAndDrawers';

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-red-hat-mono',
});

export const metadata: Metadata = {
  title: 'Zambial Emeralds | Certified Natural Loose Gemstones & Bespoke Fine Jewelry',
  description:
    'Certified natural Zambian emeralds, unheated Ceylon sapphires, Mozambique rubies, and bespoke Three-Step Ring Atelier in New York.',
  openGraph: {
    title: 'Zambial Emeralds | Certified Natural Loose Gemstones & Bespoke Fine Jewelry',
    description:
      'Certified natural Zambian emeralds, unheated Ceylon sapphires, Mozambique rubies, and bespoke Three-Step Ring Atelier in New York.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zambial Emeralds | Certified Natural Loose Gemstones & Bespoke Fine Jewelry',
    description:
      'Certified natural Zambian emeralds, unheated Ceylon sapphires, Mozambique rubies, and bespoke Three-Step Ring Atelier in New York.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lato.variable} ${redHatMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-body bg-light-surface text-light-on-surface antialiased selection:bg-light-primary selection:text-light-on-primary"
      >
        <ErrorBoundary>
          <StoreProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <ModalsAndDrawers />
          </StoreProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
