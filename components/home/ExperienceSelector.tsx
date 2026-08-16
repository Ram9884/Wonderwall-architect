import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const ExperienceSelector = () => {
  const experiences = [
    {
      title: 'Residential',
      desc: 'Bespoke individual residences, villas, and modern estates crafted around lifestyle patterns and thermal comfort.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    },
    {
      title: 'Commercial',
      desc: 'Workspaces, design studios, and retail environments expressing bold brand identities and spatial efficiency.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
    },
    {
      title: 'Institutional',
      desc: 'Large-scale learning, cultural, and community facilities balancing heavy user flows with monumental architecture.',
      image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  return (
    <section className="py-24 bg-[#141414] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
            Typologies
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light">
            What Kind Of Space <br />
            <span className="italic font-serif">Are You Creating?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp) => (
            <div key={exp.title} className="group bg-[#1a1a1a] border border-neutral-800 rounded-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-light text-white mb-2">{exp.title}</h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">{exp.desc}</p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="/work"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C35A38] hover:text-white transition-colors"
                >
                  <span>Explore {exp.title} Projects</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};