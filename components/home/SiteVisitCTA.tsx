import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const SiteVisitCTA = () => {
  return (
    <section className="py-24 bg-[#0d0d0d] text-white border-t border-neutral-800 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        <div className="inline-flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-full mb-6 text-[#C35A38]">
          <MapPin size={20} />
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#F4F1EA] mb-6">
          Have a Plot? <br />
          <span className="italic font-serif">Let&apos;s evaluate what you can build.</span>
        </h2>

        <p className="text-neutral-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-10 font-light">
          Bring your plot dimensions, ideas, or simply your questions. We assess setbacks, daylighting orientation, and spatial efficiency directly on your site.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a
            href={generateWhatsAppLink({ intent: 'site_visit' })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-[#C35A38] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#a8492c] transition-colors rounded-sm"
          >
            <span>Request a Site Visit</span>
            <ArrowRight size={14} />
          </a>

          <a
            href={generateWhatsAppLink({ intent: 'general' })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300 border border-neutral-700 hover:border-white hover:text-white transition-all rounded-sm"
          >
            WhatsApp Consultation
          </a>
        </div>
      </div>
    </section>
  );
};