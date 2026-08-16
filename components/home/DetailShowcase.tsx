import React from 'react';
import Image from 'next/image';

export const DetailShowcase = () => {
  const details = [
    { title: 'Textured Jali Screens', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
    { title: 'Board-Formed Concrete', img: 'https://images.unsplash.com/photo-1541888946425-d0fbb18015f6?auto=format&fit=crop&w=600&q=80' },
    { title: 'Recessed Warm Lighting', img: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=600&q=80' },
    { title: 'Internal Courtyards', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <section className="py-24 bg-[#111111] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-xl mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
            Material Palette
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-light">
            Details Change Everything.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {details.map((item, idx) => (
            <div key={idx} className="group relative h-64 overflow-hidden rounded-sm border border-neutral-800">
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs tracking-wider uppercase font-medium text-white">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};