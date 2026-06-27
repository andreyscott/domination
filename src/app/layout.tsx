import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '../context/AppContext';
import Navbar from '../components/Navbar';
import OwnerPortalContainer from '../components/OwnerPortalContainer';
import SeoFootnotes from '../components/SeoFootnotes';
import Footer from '../components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Premium DomiNations Accounts | Safe & Verified Trading Portal',
  description: 'Looking for high-level DomiNations accounts? Discover verified high-end accounts (Space, Digital, Drone & Automation Ages) with maximum level wonders, advanced library research, and extensive crown balances. Trade securely via verified Discord channels.',
  keywords: 'buy dominations account, sell dominations account, dominations space age for sale, dominations drone age account, safe game trade, dominations discord seller, dominations account, buy dominations crowns, safe mobile game trade, big huge games',
  authors: [{ name: 'DomiNations Account Showroom' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Premium DomiNations Accounts Store - Safe Trade Hub',
    description: 'Discover verified high-end DomiNations strategy accounts (Space, Digital, Drone & Automation Ages). Browse detailed stats, secure transfer guides, and trade directly on Discord with escrow protection.',
    type: 'website',
    siteName: 'DomiNations Safe Trades',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="bg-[#0f0c08] text-gray-100 antialiased font-sans selection:bg-[#d49e53] selection:text-black" suppressHydrationWarning>
        <AppProvider>
          <div className="min-h-screen radial-glow text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
              <SeoFootnotes />
            </main>
            <OwnerPortalContainer />
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
