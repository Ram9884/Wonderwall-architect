import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/data/site';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const whatsappInquiry = generateWhatsAppLink({
    intent: 'project_detail',
    projectName: project.title
  });

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F1EA] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
        <Link
          href="/work"
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Projects</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C35A38] font-medium block mb-3">
            {project.category} Architecture
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-light text-white leading-tight mb-6">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 font-light leading-relaxed">
            {project.tagline}
          </p>
        </div>
      </div>

      <div className="relative h-[65vh] w-full max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="relative h-full w-full rounded-sm overflow-hidden border border-neutral-800">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-neutral-800 pb-16">
          <div className="lg:col-span-4 space-y-6">
            <h2 className="font-heading text-2xl font-light text-white">The Concept</h2>
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-[#C35A38] font-semibold">
                Material Palette
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.materials.map((m, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 rounded-sm"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <p className="text-neutral-300 text-base md:text-lg font-light leading-relaxed">
              {project.overview}
            </p>
            <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed">
              {project.concept}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-neutral-900">
              {project.designHighlights.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center space-x-2 text-white font-medium text-sm">
                    <CheckCircle2 size={16} className="text-[#C35A38]" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <h2 className="font-heading text-2xl font-light text-white mb-8">Visual Documentation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.gallery.map((img, idx) => (
            <div
              key={idx}
              className={`relative h-96 w-full rounded-sm overflow-hidden border border-neutral-800 ${
                img.span || 'col-span-1'
              }`}
            >
              <Image
                src={img.url}
                alt={img.caption}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-xs text-neutral-300 font-light">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="bg-[#181818] border border-neutral-800 p-8 md:p-12 rounded-sm flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <div>
            <h3 className="font-heading text-2xl md:text-3xl font-light text-white mb-2">
              Interested in a space like {project.title}?
            </h3>
            <p className="text-sm text-neutral-400 font-light">
              Send this project directly to our team to discuss architectural plans and site suitability.
            </p>
          </div>

          <a
            href={whatsappInquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-[#C35A38] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#a8492c] transition-colors rounded-sm"
          >
            <span>Discuss A Similar Project</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}