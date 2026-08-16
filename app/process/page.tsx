import React from 'react';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { ArrowRight, Compass, PencilRuler, ShieldCheck, KeyRound } from 'lucide-react';
import { SiteVisitCTA } from '@/components/home/SiteVisitCTA';

export default function ProcessPage() {
  const steps = [
    {
      num: '01',
      icon: Compass,
      title: 'Site Discovery & Briefing',
      desc: 'We analyze your plot geometry, solar orientation, wind flow, and family lifestyle brief to outline spatial boundaries.'
    },
    {
      num: '02',
      icon: PencilRuler,
      title: 'Architectural Concept & 3D',
      desc: 'Developing 3D massing, elevations, spatial layouts, and mood boards until the architecture mirrors your vision.'
    },
    {
      num: '03',
      icon: ShieldCheck,
      title: 'Technical Drawings & BOQ',
      desc: 'Producing detailed structural, plumbing, electrical, and finish specifications with transparent material line-items.'
    },
    {
      num: '04',
      icon: KeyRound,
      title: 'Execution & Key Handover',
      desc: 'Precision site management, structural testing, joinery fit-outs, and delivery of a ready-to-inhabit residence.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F1EA] pt-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-3">
            Methodology
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            From Blueprint to <br />
            <span className="font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C35A38] via-[#E27D60] to-[#F4F1EA]">
              Structural Reality.
            </span>
          </h1>
          <p className="text-neutral-400 text-base md:text-lg font-light leading-relaxed">
            Our 4-stage process ensures transparent budgets, rigorous engineering, and zero ambiguity between design concepts and construction delivery.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-8 bg-[#161616] border border-neutral-800 rounded-sm flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xl text-[#C35A38] font-bold">{step.num}</span>
                    <Icon size={24} className="text-neutral-500" />
                  </div>
                  <h3 className="font-heading text-xl font-light text-white mb-3">{step.title}</h3>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href={generateWhatsAppLink({ intent: 'general' })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-[#C35A38] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#a8492c] transition-colors rounded-sm"
          >
            <span>Start With A Conversation</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <SiteVisitCTA />
    </div>
  );
}