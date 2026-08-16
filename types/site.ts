export type ProjectCategory = 'Residential' | 'Commercial' | 'Institutional';
export type ArchitecturalStyle = 'Modern' | 'Minimal' | 'Contemporary' | 'Luxury' | 'Traditional' | 'Industrial';

export interface ProjectDetail {
  slug: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  heroImage: string;
  overview: string;
  concept: string;
  designHighlights: {
    title: string;
    description: string;
  }[];
  materials: string[];
  gallery: {
    url: string;
    caption: string;
    span?: 'col-span-1' | 'col-span-2' | 'row-span-2';
  }[];
  featured?: boolean;
}

export interface ServiceDetail {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface StyleShowcase {
  id: ArchitecturalStyle;
  title: string;
  description: string;
  image: string;
  accent: string;
}