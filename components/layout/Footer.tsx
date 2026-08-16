import React from 'react';
import Link from 'next/link';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, generateWhatsAppLink } from '@/lib/whatsapp';

export const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] text-[#8E8D8A] pt-20 pb-12 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-neutral-900">
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-heading tracking-[0.2em] text-xl font-bold text-white uppercase">
                WONDERWALL
              </span>
              <span className="block text-[9px] tracking-[0.3em] text-[#8E8D8A] uppercase font-medium">
                Architects & Construction
              </span>
            </Link>
            <p className="text-sm font-light text-neutral-400 max-w-sm leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-all"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-medium">Navigation</h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/work" className="hover:text-white transition-colors">Work</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/process" className="hover:text-white transition-colors">Process</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-medium">Direct Inquiries</h4>
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Connect directly with our team for ongoing or upcoming architectural projects.
            </p>
            <a
              href={generateWhatsAppLink({ intent: 'general' })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C35A38] hover:text-white transition-colors pt-2"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] tracking-wider uppercase text-neutral-600 space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} Wonderwall Architects & Construction. All rights reserved.
          </div>
          <div className="flex items-center space-x-2 text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-[#C35A38] inline-block animate-pulse" />
            <span>Preview &bull; Wonderwall</span>
          </div>
        </div>
      </div>
    </footer>
  );
};