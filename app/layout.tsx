import './globals.css';
import type { Metadata } from 'next/head';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AccessibilityToolbar from '@/components/AccessibilityToolbar';
import SkipToContent from '@/components/SkipToContent';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Green Stay - Ekologik Turizm va Ijara | O\'zbekiston',
  description: 'O\'zbekistonda eng yaxshi ekologik turizm va barqaror dam olish joylari. Quyosh energiyasi, suvni tejash va EV zaryadlash imkoniyatlari.',
  keywords: 'ekologik turizm, green tourism, Uzbekistan, sustainable travel, eco-friendly rentals',
  authors: [{ name: 'Green Stay Team' }],
  openGraph: {
    title: 'Green Stay - Ekologik Turizm | O\'zbekiston',
    description: 'Barqaror va ekologik dam olish uchun eng yaxshi tanlov',
    type: 'website',
    locale: 'uz_UZ',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className={inter.className}>
        <SkipToContent />
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <AccessibilityToolbar />
        <Toaster />
      </body>
    </html>
  );
}