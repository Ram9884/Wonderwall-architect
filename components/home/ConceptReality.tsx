'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export const ConceptReality = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="py-24 bg-[#111111] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-2">
            Execution Precision
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light">
            From Lines on a Screen <br />
            <span className="italic font-serif">To a Place You Can Live In.</span>
          </h2>
        </div>

        {/* Interactive Comparison Container */}
        <div className="relative h-[450px] sm:h-[580px] w-full overflow-hidden rounded-sm border border-neutral-800 select-none">
          {/* Reality Image (Base) */}
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
            alt="Completed Reality"
            fill
            className="object-cover"
          />
          <div className="absolute top-6 right-6 bg-black/70 backdrop-blur-md px-4 py-1.5 text-xs font-mono tracking-widest uppercase text-white border border-white/10 rounded-sm">
            Reality / Handover
          </div>

          {/* Concept Image (Clipped Overlay) */}
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative h-full w-[100vw] max-w-7xl">
              <Image
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1800&q=85"
                alt="Architectural Render Concept"
                fill
                className="object-cover grayscale contrast-125"
              />
              <div className="absolute top-6 left-6 bg-black/70 backdrop-blur-md px-4 py-1.5 text-xs font-mono tracking-widest uppercase text-[#C35A38] border border-white/10 rounded-sm">
                3D Concept Model
              </div>
            </div>
          </div>

          {/* Slider Divider Bar */}
          <div
            className="absolute inset-y-0 w-1 bg-[#C35A38] cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-xs shadow-2xl">
              &harr;
            </div>
          </div>

          {/* Hidden Range Input for full touch/mouse control */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
            aria-label="Comparison Slider"
          />
        </div>
      </div>
    </section>
  );
};