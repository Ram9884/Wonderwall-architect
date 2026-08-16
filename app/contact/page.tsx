'use client';

import React, { useState } from 'react';
import { SITE_CONFIG, generateWhatsAppLink } from '@/lib/whatsapp';
import { Send, Instagram, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    projectType: 'Residential Home',
    scope: 'Architecture + Construction',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const link = generateWhatsAppLink({
      intent: 'contact_form',
      name: form.name,
      projectType: form.projectType,
      location: form.location,
      scope: form.scope,
      message: form.message
    });
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F1EA] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-3">
                Direct Consultation
              </span>
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
                Tell Us What <br />
                <span className="font-serif italic font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C35A38] via-[#E27D60] to-[#F4F1EA]">
                  You&apos;re Planning.
                </span>
              </h1>
              <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
                Whether you have an empty plot, an architectural elevation concept, or want turnkey execution, we are ready to discuss your space.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-neutral-800">
              <a
                href={generateWhatsAppLink({ intent: 'general' })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-4 bg-[#1a1a1a] border border-neutral-800 rounded-sm hover:border-[#C35A38] transition-colors"
              >
                <MessageSquare className="text-[#25D366]" size={20} />
                <div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">WhatsApp Consultation</div>
                  <div className="text-sm font-medium text-white">Message Us Directly</div>
                </div>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-4 bg-[#1a1a1a] border border-neutral-800 rounded-sm hover:border-[#C35A38] transition-colors"
              >
                <Instagram className="text-[#E1306C]" size={20} />
                <div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">Instagram Portfolio</div>
                  <div className="text-sm font-medium text-white">@{SITE_CONFIG.instagramHandle}</div>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#161616] border border-neutral-800 p-8 sm:p-12 rounded-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                    placeholder="Sachin"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Project Typology</label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                  >
                    <option>Residential Home / Villa</option>
                    <option>Commercial Space</option>
                    <option>Institutional Building</option>
                    <option>Renovation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Approximate Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                    placeholder="e.g. Chennai, ECR, Coimbatore"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">What Do You Need Help With?</label>
                <select
                  value={form.scope}
                  onChange={(e) => setForm({ ...form, scope: e.target.value })}
                  className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                >
                  <option>Architecture + Turnkey Construction</option>
                  <option>Architectural Planning Only</option>
                  <option>Construction Only</option>
                  <option>Site / Plot Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2">Brief Spatial Notes</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#111111] border border-neutral-800 p-3.5 text-sm text-white focus:outline-none focus:border-[#C35A38] rounded-sm"
                  placeholder="Plot dimensions, number of floors, desired architectural style..."
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2 bg-[#C35A38] text-white py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#a8492c] transition-colors rounded-sm"
              >
                <span>Send via WhatsApp</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}