# Portfolio Documentation

## Portfolio Owner
**Jade Lawrence S. Arcenal** — Design Systems Strategist

---

## Purpose & Concept

This portfolio demonstrates a unique two-layer architecture:

### Layer 1: Main Portfolio (`/`)
A clean, neutral, fast-loading portfolio that immediately communicates who I am and what I do. This is the "business card" — professional, accessible, and focused on converting visitors into inquiries.

### Layer 2: Systems Showcase (`/systems`)
An experimental playground demonstrating four distinct design approaches applied to the same content structure. This shows my ability to adapt design thinking across different contexts while maintaining core information architecture.

---

## The Four Design Modes

Each mode embodies a different design philosophy with unique visual treatment, interaction patterns, and layout structure:

### 1. Brand Mode — Editorial Magazine
**Philosophy:** Art-directed, warm, confident  
**Visual Treatment:**
- Warm cream background (#faf7f2)
- Terracotta primary color (#c0622f)
- Playfair Display (serif) for display text
- DM Sans for UI text
- Asymmetric layouts, generous whitespace

**Unique Feature:** Editorial pull-quote hover reveal  
When hovering project cards, a large serif pull quote fades in behind the card at 15% opacity — creating that magazine editorial feel without overwhelming the content.

**Use Case:** Brand identity projects, editorial design, luxury goods

---

### 2. Advertising Mode — Campaign Energy
**Philosophy:** Bold, theatrical, high-impact, urgent  
**Visual Treatment:**
- Black background (#000000) with high contrast
- Bold condensed typography (Barlow Condensed)
- X-large uppercase headlines (-0.04em tracking)
- Full-bleed sections, dramatic scale

**Unique Feature:** Swinging featured card with live counter  
- First project card appears "clipped" from top
- Drops and swings 2-3 times with spring physics
- Amplitude decreases until settled
- Live counter: "Projects shipped this year: 12"

**Motion Logic:**
```
Rotation: 0 → 10° → -8° → 6° → -4° → 2° → -1° → 0°
Spring physics with natural decay
```

**Use Case:** Campaign microsites, product launches, promotional pages

---

### 3. Corporate Mode — Structured Dashboard
**Philosophy:** Systematic, measurable, professional, organized  
**Visual Treatment:**
- Neutral grays with structured layout
- IBM Plex Sans (technical, precise)
- Sidebar navigation
- Grid-based, contained width

**Unique Feature:** Data overlay toggle  
"View metrics" button reveals:
- Timeline (e.g., "6 months")
- Team size (e.g., "3 designers")
- Impact metric (e.g., "40% brand recall increase")

**Layout:** Sidebar navigation, structured expansion, no dramatic motion — just controlled height animation.

**Use Case:** SaaS products, enterprise tools, professional services

---

### 4. Public Mode — Accessible Reading
**Philosophy:** Inclusion over style, clarity over decoration, user control  
**Visual Treatment:**
- Maximum readability
- Atkinson Hyperlegible (designed for low-vision readers)
- Single column, generous line-height (1.8)
- High contrast, clear hierarchy

**Unique Feature:** Reading mode toggle  
"Simplify layout" button instantly transforms:
- Increases body text size (+2px)
- Increases line-height (1.6 → 1.8)
- Increases section spacing
- Hides images (text-only view)
- Shows "Optimized for easier reading" confirmation

**Accessibility:**
- Skip-to-content link
- Keyboard navigable
- Focus outlines maintained
- No flashing or motion without consent

**Use Case:** Government services, educational content, accessibility-first projects

---

## Technical Architecture

### Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Typography:** Google Fonts (next/font)
- **Deployment:** Static export (Netlify-ready)

### Key Technical Decisions

#### Token-Based Styling System
```css
:root {
  --color-bg: #faf7f2;
  --color-primary: #c0622f;
  --font-display: var(--font-playfair);
  --font-ui: var(--font-dm-sans);
}
```

CSS custom properties allow instant mode switching without re-rendering components.

#### Context-Based Mode Management
```typescript
const { mode, layout, config, showMetrics, readingMode } = useMode();
```

All components read from a single source of truth, ensuring consistency across the entire page.

#### Spring Physics for Mode Transitions
```typescript
spring: {
  stiffness: 120,  // How fast it moves
  damping: 14,     // How much it settles
  mass: 1.0        // Weight/heaviness
}
```

Different spring configs per mode create distinct "feel" — Brand is smooth, Advertising is snappy, Corporate is controlled, Public is gentle.

#### Layout Structure System
Each mode has completely different layout architecture:
- **Brand:** Bottom navigation, asymmetric hero, editorial flow
- **Advertising:** Top bar with live counter, full-bleed sections, pinned CTA
- **Corporate:** Sidebar navigation, dashboard grid, contained content
- **Public:** Minimal nav, single column, reading-focused

---

## Project Data Structure

```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  pullQuote?: string;        // For Brand mode
  metrics?: {               // For Corporate mode
    timeline: string;
    teamSize: string;
    impact: string;
  };
}
```

Each project contains data for all modes, but only relevant data displays based on active mode.

---

## Animation Philosophy

### Principles
1. **Purposeful motion** — Every animation serves a functional or emotional goal
2. **Physics-based** — Spring animations feel natural and responsive
3. **Accessible** — Respect `prefers-reduced-motion`
4. **Performance** — GPU-accelerated transforms, no layout thrashing

### Animation Types
- **Layout transitions:** Elements morph between positions
- **Text morphing:** Headlines crossfade smoothly
- **Mode switches:** Coordinated choreography across all elements
- **Micro-interactions:** Hover states, button feedback, card reveals

---

## Navigation Architecture

### Two-Layer Navigation

**Main Portfolio (`/`):**
- Sticky top nav with simple anchor links
- Link to `/systems` as "Design system demo"
- Focus: Conversion, clarity, speed

**Systems Page (`/systems`):**
- Mode-specific navigation (bottom/sidebar/top/minimal)
- Always-visible mode switcher
- "Back to main portfolio" link in header
- Focus: Exploration, demonstration, experimentation

---

## Content Strategy

### Sections (consistent across all modes)
1. **Hero** — Tagline, bio, primary CTA
2. **Work** — 4 featured projects with mode-specific display
3. **About** — Bio + stats (presented differently per mode)
4. **Contact** — Email + CTA (form or display per mode)

### Microcopy per Mode
```typescript
brand: {
  heroTagline: 'Work I made.',
  ctaLabel: 'See the work',
  aboutHeading: 'About me',
  contactHeading: "Let's talk",
}
advertising: {
  heroTagline: 'Results. Speed.',
  ctaLabel: "Let's work",
  aboutHeading: 'Who am I?',
  contactHeading: 'Hire me.',
}
```

Tone shifts from editorial warmth → campaign urgency → corporate precision → public clarity.

---

## What This Portfolio Demonstrates

### Technical Skills
- Advanced React patterns (Context, hooks, dynamic imports)
- CSS architecture (design tokens, theming)
- Animation implementation (Framer Motion, spring physics)
- Accessibility compliance (WCAG 2.1 AA)
- Static site generation (Next.js export)

### Design Skills
- Systems thinking (one structure, multiple expressions)
- Typography (pairing fonts for different moods)
- Color theory (emotional associations per mode)
- Interaction design (meaningful micro-interactions)
- Layout design (responsive, adaptive structures)

### Strategic Thinking
- User segmentation (different audiences need different presentations)
- Information architecture (maintaining clarity across variations)
- Content strategy (same message, different tones)
- Performance awareness (static export, optimized assets)

---

## How to Evaluate This Portfolio

### For Recruiters/Hiring Managers
✅ **Look for:**
- Can this designer adapt to different brand voices?
- Do they understand systems thinking?
- Is the code clean and maintainable?
- Do they consider accessibility?

### For Design Leaders
✅ **Look for:**
- Does the concept demonstrate strategic thinking?
- Are the mode distinctions meaningful or arbitrary?
- Does the interaction design support the narrative?
- Is there attention to detail in micro-interactions?

### For Developers
✅ **Look for:**
- Clean component architecture
- Separation of concerns (layout vs content)
- Performance optimization
- TypeScript implementation

---

## Known Limitations & Future Improvements

1. **Images:** Currently using placeholder divs — need real project imagery
2. **Content:** Bio and project descriptions are draft quality
3. **Mobile:** Some complex layouts need refinement at small breakpoints
4. **SEO:** Need meta tags, Open Graph, structured data
5. **Analytics:** No tracking implementation yet

---

## Questions for Feedback

1. Does the two-layer concept communicate effectively?
2. Are the four modes distinct enough to be meaningful?
3. Is the mode switcher discoverable enough?
4. Does the main portfolio feel too simple compared to /systems?
5. Should there be more content differentiation between modes?
6. Are the physics animations adding value or distraction?
7. Is the navigation between / and /systems intuitive?

---

## Contact

**Jade Lawrence S. Arcenal**  
Email: hello@jadelawrence.design  
Portfolio: https://jadelawrence.design  
LinkedIn: [Add your URL]

---

*Last updated: February 27, 2026*
