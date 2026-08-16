'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { STYLES } from '@/data/site';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { ArrowUpRight } from 'lucide-react';

export const StyleSelector = () => {
  const [activeStyle, setActiveStyle] = useState(STYLES[0]);

  return (
    <section className="py-24 bg-[#111111] text-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
              Visual Discovery
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-white">
              Find The Architecture <br />
              <span className="italic font-serif">That Feels Like You.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-neutral-400 text-sm max-w-sm font-light">
            Every client has an aesthetic signature. Explore our core design vocabularies and see how we execute each style.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {STYLES.map((style) => {
            const isSelected = activeStyle.id === style.id;
            return (
              <button
                key={style.id}
                onClick={() => setActiveStyle(style)}
                className={`px-6 py-3 text-xs tracking-widest uppercase font-medium rounded-sm border transition-all ${
                  isSelected
                    ? 'bg-white text-black border-white shadow-md'
                    : 'bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-white'
                }`}
              >
                {style.title}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStyle.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#161616] p-6 md:p-10 border border-neutral-800 rounded-sm"
          >
            <div className="lg:col-span-7 relative h-[380px] md:h-[480px] w-full overflow-hidden rounded-sm">
              <Image
                src={activeStyle.image}
                alt={activeStyle.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:pl-6">
              <div className="h-1 w-12 bg-[#C35A38]" />
              <h3 className="font-heading text-2xl md:text-3xl font-light text-white">
                {activeStyle.title}
              </h3>
              <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-light">
                {activeStyle.description}
              </p>

              <div className="pt-4">
                <a
                  href={generateWhatsAppLink({ intent: 'style', style: activeStyle.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-transparent text-[#F4F1EA] border border-white/20 px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:border-white hover:bg-white hover:text-black transition-all rounded-sm"
                >
                  <span>Discuss This Style on WhatsApp</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};