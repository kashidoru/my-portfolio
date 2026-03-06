export type Mode = 'public' | 'brand' | 'advertising' | 'corporate' | 'ecommerce';

export type SectionId = 'hero' | 'work' | 'about' | 'contact';

export type LayoutVariant = {
  heroAlignment: 'left' | 'center';
  heroSize: 'large' | 'xlarge' | 'medium' | 'small';
  gridCols: 1 | 2 | 3;
  cardImagePosition: 'top' | 'left' | 'hidden';
  aboutLayout: 'two-col-img' | 'stats' | 'two-col-text' | 'single';
  contactLayout: 'email-display' | 'cta-dominant' | 'form' | 'accessible-form';
  navAlignment: 'center' | 'right';
  ctaPosition: 'below' | 'corner' | 'inline';
  // New: Mode-specific layout structure
  sectionOrder: SectionId[];
  layoutStructure: 'standard' | 'editorial' | 'campaign' | 'dashboard' | 'reading';
  navPosition: 'top' | 'sidebar' | 'minimal';
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  pullQuote?: string;
  problemStatement?: string;
  metrics?: {
    timeline: string;
    teamSize: string;
    impact: string;
  };
  links?: {
    live?: string;
    github?: string;
  };
};

export type ModeConfig = {
  layout: LayoutVariant;
  microcopy: {
    heroTagline: string;
    ctaLabel: string;
    aboutHeading: string;
    contactHeading: string;
  };
  spring: {
    stiffness: number;
    damping: number;
    mass: number;
  };
};

export type SpringConfig = {
  stiffness: number;
  damping: number;
  mass: number;
};

export const STAGGER_DELAY = {
  nav: 0,
  navLinks: 0.04,
  heroHeading: 0.08,
  heroSub: 0.12,
  heroCta: 0.14,
  sectionHeadings: 0.16,
  cards: 0.20,
  cardInternals: 0.24,
  buttons: 0.28,
} as const;

export const SPRING_CONFIGS = {
  default: { stiffness: 120, damping: 14, mass: 1.0 },
  heavy: { stiffness: 80, damping: 12, mass: 1.4 },
  light: { stiffness: 180, damping: 18, mass: 0.7 },
} as const;
