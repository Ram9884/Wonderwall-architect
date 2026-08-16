import React from 'react';
import Image from 'next/image';
import { SERVICES } from '@/data/site';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { ArrowUpRight } from 'lucide-react';
import { SiteVisitCTA } from '@/components/home/SiteVisitCTA';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F1EA] pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-3">
            What We Do
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            From First Sketch to, <br />
            <span className="font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C35A38] via-[#E27D60] to-[#F4F1EA]">
              Final Handover.
            </span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed">
            We provide integrated architectural planning and execution services under one unified studio roof, removing contractor fragmentation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-28 space-y-16">
        {SERVICES.map((service, index) => (
          <div
            key={service.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center p-8 sm:p-12 bg-[#161616] border border-neutral-800 rounded-sm ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-sm text-[#C35A38] font-semibold">{service.index}</span>
              <h2 className="font-heading text-3xl font-light text-white">{service.title}</h2>
              <p className="text-xs uppercase tracking-widest text-neutral-400 font-medium">{service.subtitle}</p>
              <p className="text-neutral-300 text-sm md:text-base font-light leading-relaxed">{service.description}</p>

              <div className="space-y-2 pt-4 border-t border-neutral-800">
                <h4 className="text-xs uppercase tracking-wider text-neutral-400 font-medium mb-3">Key Deliverables</h4>
                {service.deliverables.map((del, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-neutral-300">
                    <span className="w-1.5 h-1.5 bg-[#C35A38] rounded-full" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={generateWhatsAppLink({ intent: 'service', scope: service.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-[#C35A38] text-white px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-[#a8492c] transition-colors rounded-sm"
                >
                  <span>Enquire About {service.title}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-80 sm:h-[400px] w-full rounded-sm overflow-hidden border border-neutral-800">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      <SiteVisitCTA />
    </div>
  );
}