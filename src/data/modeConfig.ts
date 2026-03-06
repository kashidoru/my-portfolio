import { ModeConfig, Mode } from '@/types';

export const modeConfigs: Record<Mode, ModeConfig> = {
  public: {
    layout: {
      heroAlignment: 'left',
      heroSize: 'large',
      gridCols: 2,
      cardImagePosition: 'top',
      aboutLayout: 'two-col-img',
      contactLayout: 'email-display',
      navAlignment: 'center',
      ctaPosition: 'below',
      sectionOrder: ['hero', 'work', 'about', 'contact'],
      layoutStructure: 'editorial',
      navPosition: 'minimal',
    },
    microcopy: {
      heroTagline: 'Systems built\nwith intent.',
      ctaLabel: 'See the work',
      aboutHeading: 'How I work',
      contactHeading: "Let's talk",
    },
    spring: {
      stiffness: 120,
      damping: 14,
      mass: 1.0,
    },
  },
  brand: {
    layout: {
      heroAlignment: 'left',
      heroSize: 'large',
      gridCols: 2,
      cardImagePosition: 'top',
      aboutLayout: 'two-col-img',
      contactLayout: 'email-display',
      navAlignment: 'center',
      ctaPosition: 'below',
      // New: Editorial magazine layout
      sectionOrder: ['hero', 'work', 'about', 'contact'],
      layoutStructure: 'editorial',
      navPosition: 'minimal',
    },
    microcopy: {
      heroTagline: 'Systems built\nwith intent.',
      ctaLabel: 'See the work',
      aboutHeading: 'How I work',
      contactHeading: "Let's talk",
    },
    spring: {
      stiffness: 120,
      damping: 14,
      mass: 1.0,
    },
  },
  advertising: {
    layout: {
      heroAlignment: 'left',
      heroSize: 'xlarge',
      gridCols: 3,
      cardImagePosition: 'left',
      aboutLayout: 'stats',
      contactLayout: 'cta-dominant',
      navAlignment: 'right',
      ctaPosition: 'corner',
      // New: Campaign/theatrical layout
      sectionOrder: ['hero', 'work', 'about', 'contact'],
      layoutStructure: 'campaign',
      navPosition: 'top',
    },
    microcopy: {
      heroTagline: 'Shipped.\nOn\nTime.',
      ctaLabel: 'See the work',
      aboutHeading: 'Who am I?',
      contactHeading: 'Hire me.',
    },
    spring: {
      stiffness: 160,
      damping: 10,
      mass: 1.0,
    },
  },
  corporate: {
    layout: {
      heroAlignment: 'left',
      heroSize: 'medium',
      gridCols: 2,
      cardImagePosition: 'top',
      aboutLayout: 'two-col-text',
      contactLayout: 'form',
      navAlignment: 'right',
      ctaPosition: 'inline',
      // New: Dashboard/structured layout
      sectionOrder: ['hero', 'work', 'about', 'contact'],
      layoutStructure: 'dashboard',
      navPosition: 'sidebar',
    },
    microcopy: {
      heroTagline: 'Design Systems.',
      ctaLabel: 'View case studies',
      aboutHeading: 'Background',
      contactHeading: 'Get in touch',
    },
    spring: {
      stiffness: 140,
      damping: 16,
      mass: 1.0,
    },
  },
  ecommerce: {
    layout: {
      heroAlignment: 'left',
      heroSize: 'small',
      gridCols: 1,
      cardImagePosition: 'hidden',
      aboutLayout: 'single',
      contactLayout: 'accessible-form',
      navAlignment: 'right',
      ctaPosition: 'below',
      // New: Reading-focused layout
      sectionOrder: ['hero', 'work', 'about', 'contact'],
      layoutStructure: 'reading',
      navPosition: 'minimal',
    },
    microcopy: {
      heroTagline: 'E-commerce mode.',
      ctaLabel: 'Browse storefront UI',
      aboutHeading: 'Storefront notes',
      contactHeading: 'Contact',
    },
    spring: {
      stiffness: 100,
      damping: 18,
      mass: 1.0,
    },
  },
};
