import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Hero } from '@/components/home/Hero';
import { ProjectFinder } from '@/components/home/ProjectFinder';
import { ExperienceSelector } from '@/components/home/ExperienceSelector';
import { StyleSelector } from '@/components/home/StyleSelector';
import { ConceptReality } from '@/components/home/ConceptReality';
import { WhyWonderwall } from '@/components/home/WhyWonderwall';
import { DetailShowcase } from '@/components/home/DetailShowcase';
import { InstagramCuration } from '@/components/home/InstagramCuration';
import { SiteVisitCTA } from '@/components/home/SiteVisitCTA';
import { PROJECTS, SERVICES } from '@/data/site';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Philosophy Statement */}
      <section className="py-28 bg-[#111111] text-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block">
                The Philosophy
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-white">
                We don&apos;t just build spaces. <br />
                <span className="italic font-serif text-neutral-300">We shape how they are experienced.</span>
              </h2>
              <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed max-w-xl">
                Every architectural plan begins with how light, climate, materials, and circulation interact. We unify rigorous design thinking with on-site construction craftsmanship to deliver homes that endure.
              </p>
            </div>
            <div className="lg:col-span-5 relative h-96 sm:h-[450px] w-full rounded-sm overflow-hidden border border-neutral-800">
              <Image
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1000&q=80"
                alt="Architectural Material Details"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <ProjectFinder />

      {/* Project Showcase */}
      <section className="py-28 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
                Selected Portfolio
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light">
                Work That Speaks <br />
                <span className="italic font-serif">For Itself.</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-300 hover:text-white border-b border-neutral-700 hover:border-white pb-1 transition-all"
            >
              <span>View All Projects</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group flex flex-col bg-[#161616] border border-neutral-800 hover:border-neutral-600 transition-all rounded-sm overflow-hidden"
              >
                <div className="relative h-80 w-full overflow-hidden">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-300 font-mono">
                    {project.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading text-xl font-medium text-white group-hover:text-[#C35A38] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-400 font-light mt-2 line-clamp-2 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-300 group-hover:text-white pt-4 border-t border-neutral-800">
                    <span>View Project</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ExperienceSelector />
      <StyleSelector />
      <ConceptReality />
      <WhyWonderwall />
      <DetailShowcase />

      {/* Services Section */}
      <section className="py-28 bg-[#141414] text-white border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
              Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-2 leading-tight">
              From First Sketch to, <br />
              <span className="font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C35A38] via-[#E27D60] to-[#F4F1EA]">
                Final Handover.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="p-8 bg-[#191919] border border-neutral-800 rounded-sm flex flex-col justify-between space-y-8"
              >
                <div>
                  <div className="text-xs font-mono text-[#C35A38] mb-4">{service.index}</div>
                  <h3 className="font-heading text-2xl font-light text-white mb-2">{service.title}</h3>
                  <p className="text-xs text-neutral-400 font-medium tracking-wide uppercase mb-4">{service.subtitle}</p>
                  <p className="text-sm text-neutral-300 font-light leading-relaxed mb-6">{service.description}</p>

                  <div className="space-y-2 pt-4 border-t border-neutral-800">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-neutral-400">
                        <span className="w-1.5 h-1.5 bg-[#C35A38] rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={generateWhatsAppLink({ intent: 'service', scope: service.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C35A38] hover:text-white transition-colors"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InstagramCuration />
      <SiteVisitCTA />
    </>
  );
}