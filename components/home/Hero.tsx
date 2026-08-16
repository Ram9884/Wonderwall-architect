'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-[#111111] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90"
          alt="Modern Architectural Residence"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.45] contrast-[1.1] scale-105 transition-transform duration-[10000ms] ease-out hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40" />
      </div>

      <div className="h-28" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-3 mb-6">
            <span className="h-px w-8 bg-[#C35A38]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#F4F1EA]/80 font-medium">
              Architecture &bull; Construction &bull; Turnkey Execution
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.08] text-[#F4F1EA] mb-8">
            Spaces That <br />
            <span className="italic font-serif font-normal text-white">Feel Like You.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-neutral-300 font-light max-w-xl leading-relaxed mb-10">
            Architecture, design, and construction shaped around the way you want to live. From blueprint to final turnkey detail.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href={generateWhatsAppLink({ intent: 'general' })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 bg-[#C35A38] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#a8492c] transition-colors rounded-sm group"
            >
              <span>Start Your Project</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <Link
              href="/work"
              className="inline-flex items-center justify-center px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] border border-white/20 hover:border-white hover:bg-white/5 transition-all rounded-sm"
            >
              Explore Our Work
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs tracking-widest uppercase text-neutral-400">
          <div className="flex items-center space-x-8 mb-4 sm:mb-0">
            <span className="text-white font-medium">01. Residential</span>
            <span className="text-neutral-500">&bull;</span>
            <span className="text-white font-medium">02. Commercial</span>
            <span className="text-neutral-500">&bull;</span>
            <span className="text-white font-medium">03. Institutional</span>
          </div>

          <a
            href="#project-finder"
            className="flex items-center space-x-2 text-neutral-300 hover:text-[#C35A38] transition-colors"
          >
            <span>Find Your Project Style</span>
            <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};