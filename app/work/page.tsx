'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PROJECTS } from '@/data/site';
import { ArrowRight } from 'lucide-react';
import { SiteVisitCTA } from '@/components/home/SiteVisitCTA';

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Residential', 'Commercial'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F1EA] pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-3">
            Selected Portfolio
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            Architecture That, <br />
            <span className="font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C35A38] via-[#E27D60] to-[#F4F1EA]">
              Defines Living.
            </span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed">
            Every project represents a tailored dialogue between site geometry, daylighting orientation, structural elegance, and material tactility.
          </p>
        </div>

        <div className="flex items-center space-x-4 mt-12 border-b border-neutral-800 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs uppercase tracking-widest font-medium pb-2 border-b-2 transition-all ${
                activeCategory === cat
                  ? 'border-[#C35A38] text-white'
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group flex flex-col bg-[#161616] border border-neutral-800 hover:border-neutral-600 transition-all rounded-sm overflow-hidden"
            >
              <div className="relative h-96 w-full overflow-hidden">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-300 font-mono">
                  {project.category}
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="font-heading text-2xl font-light text-white group-hover:text-[#C35A38] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-neutral-400 font-light mt-2 line-clamp-2 leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-300 group-hover:text-white pt-4 border-t border-neutral-800">
                  <span>Explore Project</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <SiteVisitCTA />
    </div>
  );
}