import { ProjectDetail, ServiceDetail, StyleShowcase } from '@/types/site';

export const PROJECTS: ProjectDetail[] = [
  {
    slug: 'contemporary-terracotta-residence',
    title: 'The Terracotta Pavilion',
    category: 'Residential',
    tagline: 'Monolithic masonry celebrating natural light and deep shadow geometry.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    overview: 'A multi-generational residential project defined by exposed terracotta brickwork, recessed glazing to shield tropical solar heat gain, and interconnected courtyards.',
    concept: 'Spatial continuity between internal living zones and landscaped perimeter pockets, prioritizing passive cross-ventilation and warm tactile materials.',
    designHighlights: [
      { title: 'Climate-Responsive Facade', description: 'Deep cantilevered overhangs and porous brick jali screens reduce ambient thermal load.' },
      { title: 'Courtyard Integration', description: 'Central double-height courtyard anchoring the spatial flow across ground and mezzanine floors.' },
      { title: 'Material Honesty', description: 'Exposed concrete soffits paired with wire-cut local terracotta and warm brass hardware.' }
    ],
    materials: ['Exposed Brick Jali', 'Board-Formed Concrete', 'Teakwood Millwork', 'Honed Basalt Flooring'],
    gallery: [
      { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', caption: 'Living volume opening directly into courtyard garden', span: 'col-span-2' },
      { url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80', caption: 'Custom kitchen joinery with recessed profile detailing' },
      { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', caption: 'Dusk illumination revealing structural brick grid' }
    ],
    featured: true
  },
  {
    slug: 'modern-cantilever-villa',
    title: 'The Cantilever House',
    category: 'Residential',
    tagline: 'Bold geometric cantilevers over a secluded natural landscape.',
    heroImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
    overview: 'Engineered with structural steel and reinforced concrete, this villa frames unencumbered panoramic vistas through floor-to-ceiling minimal-profile glazing.',
    concept: 'Defying gravity through expressive structural cantilevers while grounding interior spaces in warm natural oak and fluted limestone.',
    designHighlights: [
      { title: 'Floating Upper Tier', description: 'A 4.5m cantilevered master wing suspended above the ground-level terrace.' },
      { title: 'Acoustic & Thermal Buffer', description: 'Insulated low-E glass facades minimizing noise and heat transfer.' }
    ],
    materials: ['Structural Steel', 'Low-E Thermal Glass', 'Brushed Limestone', 'Smoked Oak'],
    gallery: [
      { url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80', caption: 'Cantilever structure evening view', span: 'col-span-2' },
      { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', caption: 'Clean linear elevation' }
    ],
    featured: true
  },
  {
    slug: 'minimalist-urban-atelier',
    title: 'Urban Monolith Studio',
    category: 'Commercial',
    tagline: 'An architectural workplace crafted around acoustic stillness and indirect daylight.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    overview: 'A commercial studio space balancing open collaborative benches with private acoustic alcoves, wrapped in a micro-cement finish.',
    concept: 'Reduction to the essential: daylight, texture, and generous proportions that elevate focused work.',
    designHighlights: [
      { title: 'Diffused Top-Lighting', description: 'North-facing skylights casting soft, shadowless daylight across workstations.' },
      { title: 'Seamless Floors', description: 'Continuous micro-topping cement eliminating visual joint clutter.' }
    ],
    materials: ['Micro-Cement', 'Anodized Black Aluminum', 'Acoustic Felt', 'Matte Glass'],
    gallery: [
      { url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80', caption: 'Main collaborative hall' }
    ],
    featured: true
  }
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'architecture',
    index: '01',
    title: 'Architectural Design',
    subtitle: 'From zoning and massing studies to construction drawings.',
    description: 'We develop bespoke spatial concepts tailored to your lifestyle, site topography, and micro-climate—ensuring every square foot serves a functional and aesthetic purpose.',
    deliverables: ['Site Analysis & Feasibility', 'Schematic 3D Massing & Renders', 'Detailed Architectural Working Drawings', 'Statutory Approval Coordination'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'construction',
    index: '02',
    title: 'Construction & Execution',
    subtitle: 'High-precision engineering and on-site build coordination.',
    description: 'Translating design into physical form with rigid structural standards, transparent bill of quantities (BOQ), and dedicated site supervision.',
    deliverables: ['Structural RCC & Masonry Execution', 'MEP (Mechanical, Electrical, Plumbing)', 'Finishing, Joinery & Material Application', 'Strict Quality Auditing & Timelines'],
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18015f6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'design-build',
    index: '03',
    title: 'Turnkey Design + Build',
    subtitle: 'A single, unified point of accountability from blueprint to handover.',
    description: 'Eliminate friction between architects and contractors. Our integrated team oversees every detail, avoiding cost overruns and misinterpretations.',
    deliverables: ['Single-Point Project Management', 'Integrated Cost Modeling', 'Real-Time Schedule Milestones', 'Turnkey Key Handover'],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'consultation',
    index: '04',
    title: 'Site & Plot Consultation',
    subtitle: 'Clarity on plot potential before committing capital.',
    description: 'Have a plot or planning to acquire one? We evaluate orientation, setback parameters, soil conditions, and structural viability before your design phase begins.',
    deliverables: ['Plot Potential Assessment', 'Floor Area & Setback Feasibility', 'Preliminary Budget Planning', 'Site Visit & Topography Review'],
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80'
  }
];

export const STYLES: StyleShowcase[] = [
  {
    id: 'Modern',
    title: 'Crisp Modernism',
    description: 'Clean planar lines, expansive glass cantilevers, and bold volumetric compositions.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    accent: '#C35A38'
  },
  {
    id: 'Minimal',
    title: 'Quiet Minimalism',
    description: 'Restrained material palettes, concealed joinery, and peaceful spatial openness.',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1400&q=80',
    accent: '#8E8D8A'
  },
  {
    id: 'Contemporary',
    title: 'Warm Contemporary',
    description: 'Tactile earthy elements, integrated courtyard gardens, and tropical cross-ventilation.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
    accent: '#D4A373'
  },
  {
    id: 'Luxury',
    title: 'Monolithic Luxury',
    description: 'Grand ceiling volumes, Italian stone cladding, ambient architectural lighting, and bespoke details.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
    accent: '#C5A880'
  }
];

export const INSTAGRAM_CURATION = [
  {
    id: '1',
    caption: 'Facade shadow play: Textured brick jali details filtering evening sun.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    tag: '#ResidentialArchitecture'
  },
  {
    id: '2',
    caption: 'Cantilever beam reinforcement inspection before concrete pour.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18015f6?auto=format&fit=crop&w=800&q=80',
    tag: '#SiteExecution'
  },
  {
    id: '3',
    caption: 'Double-height volume framing internal landscaped courtyard.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    tag: '#SpatialDesign'
  },
  {
    id: '4',
    caption: 'Material selection: Honed basalt, fluted teakwood, and brass trims.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    tag: '#MaterialTactility'
  }
];