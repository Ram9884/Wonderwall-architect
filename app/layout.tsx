import type { Metadata } from 'next';
import { Inter, Manrope, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SITE_CONFIG, generateWhatsAppLink } from '@/lib/whatsapp';
import { MessageSquare } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
});

export const metadata: Metadata = {
  title: 'Wonderwall Architects & Construction | Architecture & Construction',
  description: 'Explore architecture, construction and contemporary spaces by Wonderwall Architects & Construction. Discover our work and start your project.',
  openGraph: {
    title: 'Wonderwall Architects & Construction',
    description: 'Build Your Vision. We Build The Rest. Architecture & Turnkey Construction.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${cormorant.variable} scroll-smooth`}>
      <body className="bg-[#111111] text-[#F4F1EA] font-sans antialiased selection:bg-[#C35A38] selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />

        <div className="fixed bottom-6 right-6 z-40">
          <a
            href={generateWhatsAppLink({ intent: 'general' })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex items-center space-x-2 bg-[#25D366] hover:bg-[#20b858] text-white px-4 py-3 rounded-full shadow-2xl transition-transform hover:scale-105 text-xs font-semibold uppercase tracking-wider"
          >
            <MessageSquare size={16} />
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>
        </div>
      </body>
    </html>
  );
}