'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, generateWhatsAppLink } from '@/lib/whatsapp';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#111111]/90 backdrop-blur-md border-b border-white/10 py-4 shadow-xl'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="group flex flex-col focus:outline-none">
            <span className="font-heading tracking-[0.2em] text-lg md:text-xl font-bold text-white uppercase group-hover:text-[#C35A38] transition-colors">
              WONDERWALL
            </span>
            <span className="text-[9px] tracking-[0.3em] text-[#8E8D8A] uppercase font-medium">
              Architects & Construction
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors ${
                    isActive ? 'text-[#C35A38]' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center space-x-6">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors p-1"
              aria-label="Instagram Profile"
            >
              <Instagram size={18} />
            </a>

            <a
              href={generateWhatsAppLink({ intent: 'general' })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest bg-[#F4F1EA] text-[#111111] px-5 py-2.5 font-semibold hover:bg-[#C35A38] hover:text-white transition-all duration-300 rounded-sm"
            >
              <span>Start Your Project</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="flex items-center space-x-4 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#111111] flex flex-col justify-between px-8 pt-32 pb-12 md:hidden">
          <div className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-heading font-light tracking-wider text-neutral-200 hover:text-[#C35A38] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col space-y-6 pt-8 border-t border-neutral-800">
            <a
              href={generateWhatsAppLink({ intent: 'general' })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-4 bg-[#C35A38] text-white font-medium text-sm tracking-widest uppercase rounded-sm"
            >
              Start Your Project
            </a>
            <div className="flex justify-center space-x-6 text-neutral-400">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-xs tracking-widest uppercase"
              >
                <Instagram size={16} />
                <span>@{SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};