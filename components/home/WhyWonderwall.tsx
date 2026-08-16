import React from 'react';

export const WhyWonderwall = () => {
  const principles = [
    {
      num: '01',
      title: 'Designed Around You',
      desc: 'The starting point is understanding how you live, your daily rituals, and your personal spatial requirements.'
    },
    {
      num: '02',
      title: 'Design With Purpose',
      desc: 'Every elevation, overhang, and window placement has a functional reason—optimizing natural light, cross-breeze, and privacy.'
    },
    {
      num: '03',
      title: 'Attention To Detail',
      desc: 'Materials, shadow gaps, proportions, lighting temperatures, and joinery finishes all contribute to the final sensory atmosphere.'
    },
    {
      num: '04',
      title: 'Built With Intent',
      desc: 'Eliminating guesswork through detailed structural drawings and continuous on-site architectural supervision.'
    }
  ];

  return (
    <section className="py-24 bg-[#161616] text-[#F4F1EA] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
            Studio Values
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-white">
            Good Architecture <br />
            <span className="italic font-serif">Is In The Details.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((p) => (
            <div key={p.num} className="p-8 bg-[#111111] border border-neutral-800 rounded-sm flex flex-col justify-between space-y-6">
              <span className="font-mono text-xl text-[#C35A38] font-semibold">{p.num}</span>
              <div>
                <h3 className="font-heading text-xl font-light text-white mb-2">{p.title}</h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};