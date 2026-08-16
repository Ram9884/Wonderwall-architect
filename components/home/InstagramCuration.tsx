import React from 'react';
import Image from 'next/image';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_CURATION } from '@/data/site';
import { SITE_CONFIG } from '@/lib/whatsapp';

export const InstagramCuration = () => {
  return (
    <section className="py-24 bg-[#141414] text-[#F4F1EA] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#C35A38] text-xs font-semibold uppercase tracking-[0.25em] mb-2">
              <Instagram size={14} />
              <span>Digital Archive</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-white">
              From Social Feed to <br />
              <span className="italic font-serif">Structural Reality.</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-300 hover:text-white border-b border-neutral-700 hover:border-white pb-1 transition-all"
            >
              <span>Follow @{SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_CURATION.map((item) => (
            <div
              key={item.id}
              className="group bg-[#1a1a1a] border border-neutral-800 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase tracking-wider text-neutral-300 font-mono">
                  {item.tag}
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-neutral-400 font-light line-clamp-2 mb-4">
                  {item.caption}
                </p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-widest text-[#C35A38] hover:text-white flex items-center space-x-1"
                >
                  <span>View on Instagram</span>
                  <ArrowUpRight size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};