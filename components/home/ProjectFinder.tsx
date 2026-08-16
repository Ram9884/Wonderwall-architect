'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const ProjectFinder = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: 'Dream Home',
    style: 'Modern',
    stage: 'Have a plot',
    scope: 'Architecture + Construction',
  });

  const options = {
    step1: ['Dream Home', 'Villa', 'Apartment', 'Commercial Space', 'Renovation', 'Not Sure Yet'],
    step2: ['Modern', 'Minimal', 'Contemporary', 'Luxury', 'Traditional', 'Industrial'],
    step3: ['Just exploring', 'Have a plot', 'Have a design idea', 'Ready to build', 'Looking for turnkey'],
    step4: ['Architecture Only', 'Construction Only', 'Architecture + Construction', 'Site Consultation']
  };

  const handleSelect = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const whatsappHref = generateWhatsAppLink({
    intent: 'project_finder',
    projectType: formData.projectType,
    style: formData.style,
    stage: formData.stage,
    scope: formData.scope
  });

  return (
    <section id="project-finder" className="py-24 bg-[#161616] text-[#F4F1EA] border-y border-neutral-800">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-[#C35A38] text-xs font-semibold uppercase tracking-[0.25em] mb-3">
            <Sparkles size={14} />
            <span>Interactive Project Configurator</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            What Are You Planning To Build?
          </h2>
          <p className="text-neutral-400 text-sm md:text-base font-light">
            Tell us about your spatial requirements in 4 quick clicks. We’ll generate a curated brief ready for architectural review.
          </p>
        </div>

        <div className="flex items-center justify-between mb-12 border-b border-neutral-800 pb-6">
          {[
            { num: 1, label: 'Typology' },
            { num: 2, label: 'Aesthetic' },
            { num: 3, label: 'Timeline / Stage' },
            { num: 4, label: 'Scope' }
          ].map((item) => (
            <div
              key={item.num}
              className={`flex items-center space-x-2 ${
                step === item.num ? 'text-[#C35A38]' : step > item.num ? 'text-white' : 'text-neutral-600'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border ${
                  step === item.num
                    ? 'border-[#C35A38] bg-[#C35A38]/10'
                    : step > item.num
                    ? 'border-white bg-white text-black'
                    : 'border-neutral-700'
                }`}
              >
                {step > item.num ? <Check size={12} /> : item.num}
              </div>
              <span className="hidden sm:inline text-xs uppercase tracking-wider font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-light text-neutral-300">Select your project type:</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {options.step1.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSelect('projectType', item)}
                      className={`p-4 text-left border rounded-sm text-sm tracking-wide transition-all ${
                        formData.projectType === item
                          ? 'border-[#C35A38] bg-[#C35A38]/10 text-white font-medium'
                          : 'border-neutral-800 hover:border-neutral-600 text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-light text-neutral-300">What architectural style resonates with you?</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {options.step2.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSelect('style', item)}
                      className={`p-4 text-left border rounded-sm text-sm tracking-wide transition-all ${
                        formData.style === item
                          ? 'border-[#C35A38] bg-[#C35A38]/10 text-white font-medium'
                          : 'border-neutral-800 hover:border-neutral-600 text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-light text-neutral-300">Where are you in your journey?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {options.step3.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSelect('stage', item)}
                      className={`p-4 text-left border rounded-sm text-sm tracking-wide transition-all ${
                        formData.stage === item
                          ? 'border-[#C35A38] bg-[#C35A38]/10 text-white font-medium'
                          : 'border-neutral-800 hover:border-neutral-600 text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="text-lg font-light text-neutral-300">What service level do you require?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {options.step4.map((item) => (
                    <button
                      key={item}
                      onClick={() => handleSelect('scope', item)}
                      className={`p-4 text-left border rounded-sm text-sm tracking-wide transition-all ${
                        formData.scope === item
                          ? 'border-[#C35A38] bg-[#C35A38]/10 text-white font-medium'
                          : 'border-neutral-800 hover:border-neutral-600 text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between pt-8 mt-8 border-t border-neutral-800">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`text-xs uppercase tracking-widest font-medium transition-colors ${
              step === 1 ? 'opacity-30 cursor-not-allowed text-neutral-500' : 'text-neutral-400 hover:text-white'
            }`}
          >
            &larr; Previous Step
          </button>

          {step < 4 ? (
            <button
              onClick={nextStep}
              className="inline-flex items-center space-x-2 bg-neutral-200 text-black px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-white transition-all rounded-sm"
            >
              <span>Next</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-[#C35A38] text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#a8492c] transition-all rounded-sm shadow-lg shadow-[#C35A38]/20"
            >
              <span>Let&apos;s Discuss Your Project on WhatsApp</span>
              <ArrowRight size={14} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};