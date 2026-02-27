# Visual System & Styling Documentation
## Based on modes_wireframe.html Analysis

This document maps the wireframe CSS to your Next.js/Tailwind implementation, providing exact values for colors, typography, spacing, and component structures.

---

## Global CSS Variables (Add to globals.css)

```css
:root {
  /* Brand Mode - Editorial */
  --brand-bg: #faf7f2;
  --brand-primary: #c0622f;
  --brand-text: #1a1209;
  --brand-muted: #7a6a58;
  
  /* Advertising Mode - Campaign */
  --ad-bg: #000000;
  --ad-primary: #ffffff;
  --ad-accent: #ff3a00;
  
  /* Corporate Mode - Dashboard */
  --corp-bg: #f0f2f5;
  --corp-sidebar: #1e2532;
  --corp-primary: #1d4ed8;
  --corp-text: #1a1a2e;
  
  /* Public Mode - Accessible */
  --pub-bg: #ffffff;
  --pub-text: #111111;
  --pub-accent: #1a5276;
}
```

---

## Mode 1: Brand (Editorial Magazine)

### Layout Structure
```
┌─────────────────────────────────────┐
│  HERO (80px padding top)            │
│  - Eyebrow (11px uppercase)         │
│  - Headline (72px Playfair)          │
│  - Subhead (16px, max 480px)         │
│  - CTA Row (flex gap-4)              │
├─────────────────────────────────────┤
│  STATS ROW (border-y, 40px padding)  │
│  - 4 stats, gap-12                   │
│  - Numbers: 36px Playfair            │
├─────────────────────────────────────┤
│  WORK SECTION (60px padding)          │
│  - Section label (11px uppercase)    │
│  - 2-col grid (2fr + 1fr)            │
│  - Cards with pull quote hover       │
├─────────────────────────────────────┤
│  FOOTNOTES (flex wrap)               │
├─────────────────────────────────────┤
│  ABOUT (2-col grid, 80px gap)        │
│  - Left: Bio paragraphs              │
│  - Right: How I Think list           │
├─────────────────────────────────────┤
│  BOTTOM NAV (fixed, 56px height)     │
│  - 5 items, gap-12                   │
│  - 12px uppercase, letter-spacing    │
└─────────────────────────────────────┘
```

### Typography Scale
| Element | Font | Size | Weight | Letter-Spacing | Color |
|---------|------|------|--------|----------------|-------|
| Eyebrow | DM Sans | 11px | 500 | 0.18em | --brand-primary |
| Headline | Playfair Display | 72px | 400 | - | --brand-text |
| Subhead | DM Sans | 16px | 400 | - | --brand-muted |
| CTA Primary | DM Sans | 13px | 600 | 0.08em | #fff |
| CTA Secondary | DM Sans | 13px | 400 | - | --brand-muted |
| Stat Number | Playfair Display | 36px | 400 | - | --brand-primary |
| Stat Label | DM Sans | 11px | 500 | 0.12em | --brand-muted |
| Section Label | DM Sans | 11px | 600 | 0.18em | --brand-primary |
| Card Title | Playfair Display | 26px | 400 | - | --brand-text |
| Card Problem | DM Sans | 12px | 400 | - | --brand-muted (italic) |
| Card Body | DM Sans | 13px | 400 | - | --brand-muted |
| Chip | DM Sans | 10px | 500 | 0.06em | --brand-muted |
| About Heading | Playfair Display | 42px | 400 | - | --brand-text |
| About Text | DM Sans | 14px | 400 | - | --brand-muted |
| Think Number | Playfair Display | 48px | 400 | - | #e5ddd4 |
| Think Title | DM Sans | 13px | 600 | - | --brand-text |
| Think Text | DM Sans | 12px | 400 | - | --brand-muted |
| Nav Link | DM Sans | 12px | 500 | 0.12em | --brand-muted |

### Component Styles

**Hero Section:**
```tsx
<section className="pt-20 pb-16 px-16 max-w-4xl">
  <p className="text-[11px] uppercase tracking-[0.18em] text-[#c0622f] font-medium mb-5">
    Junior Full-Stack Developer
  </p>
  <h1 className="font-playfair text-7xl leading-none text-[#1a1209] mb-6 max-w-2xl">
    Systems built<br />with intent.
  </h1>
  <p className="text-base text-[#7a6a58] leading-relaxed max-w-md mb-10">
    I build complete web systems — from data model to deployment —
    and I care about why each decision is made.
  </p>
  <div className="flex gap-4 items-center">
    <button className="px-8 py-3.5 bg-[#c0622f] text-white text-sm uppercase tracking-wide font-semibold">
      See the work
    </button>
    <a className="text-sm text-[#7a6a58] underline italic">
      View design system demo →
    </a>
  </div>
</section>
```

**Stats Row:**
```tsx
<div className="flex gap-12 px-16 py-10 border-y border-[#e5ddd4]">
  {stats.map(stat => (
    <div key={stat.label}>
      <div className="font-playfair text-4xl text-[#c0622f]">{stat.value}</div>
      <div className="text-[11px] uppercase tracking-wide text-[#7a6a58] mt-1">
        {stat.label}
      </div>
    </div>
  ))}
</div>
```

**Project Card (with pull quote):**
```tsx
<article className="relative bg-[#f0ebe3] border border-[#e0d9cf] p-9 overflow-hidden group">
  <div className="text-[10px] uppercase tracking-wide text-[#c0622f] font-semibold mb-3">
    Next.js · Prisma · MySQL
  </div>
  <h3 className="font-playfair text-[26px] text-[#1a1209] mb-3 leading-tight">
    KCMI Library<br />Management System
  </h3>
  <p className="text-xs text-[#7a6a58] leading-relaxed mb-4 border-l-2 border-[#c0622f] pl-3 italic">
    The library tracked 500+ books with paper records...
  </p>
  <p className="text-sm text-[#7a6a58] leading-relaxed mb-5">
    Built a full-stack web system with real-time availability...
  </p>
  <div className="flex gap-2 flex-wrap">
    <span className="text-[10px] px-2.5 py-1 border border-[#c8bfb3] text-[#7a6a58] tracking-wide">
      Deployed
    </span>
  </div>
  
  {/* Pull Quote - slides up on hover */}
  <div className="absolute bottom-0 left-0 right-0 p-6 bg-[rgba(250,247,242,0.96)] border-t border-[#e0d9cf] font-playfair text-sm italic text-[#c0622f] translate-y-full group-hover:translate-y-0 transition-transform duration-300">
    "Built for the librarian who lost track of 200 books a year."
  </div>
</article>
```

**Bottom Navigation (Fixed):**
```tsx
<nav className="fixed bottom-0 left-0 right-0 h-14 bg-[#faf7f2] border-t border-[#ddd] flex items-center justify-center gap-12 z-10">
  {['Work', 'About', 'Contact', 'View System Demo →'].map(link => (
    <a key={link} className="text-xs uppercase tracking-[0.12em] text-[#7a6a58] font-medium hover:text-[#c0622f]">
      {link}
    </a>
  ))}
</nav>
```

---

## Mode 2: Advertising (Campaign Energy)

### Layout Structure
```
┌─────────────────────────────────────┐
│  TOP BAR (48px height)               │
│  - Logo left | Nav center | Counter  │
├─────────────────────────────────────┤
│  HERO (60px padding)                 │
│  - Label (11px accent)               │
│  - Headline (120px, 900 weight)      │
│  - Subtext (18px gray)               │
│  - CTA row                           │
├─────────────────────────────────────┤
│  STATS BAR (4-col grid, borders)     │
│  - Icon + number + label             │
├─────────────────────────────────────┤
│  SWINGING CARD + FEATURE (2-col)     │
│  - Left: Card with clip              │
│  - Right: Large headline             │
├─────────────────────────────────────┤
│  TICKER (horizontal scroll)          │
├─────────────────────────────────────┤
│  PINNED CTA (fixed bottom-right)     │
│  - Red-orange bg, pulse dot          │
└─────────────────────────────────────┘
```

### Typography Scale
| Element | Font | Size | Weight | Letter-Spacing | Color |
|---------|------|------|--------|----------------|-------|
| Logo | Barlow Condensed | 16px | 900 | 0.1em | #fff |
| Nav Link | Barlow Condensed | 12px | 700 | 0.12em | #888 |
| Hero Label | Barlow Condensed | 11px | 700 | 0.2em | #ff3a00 |
| Headline | Barlow Condensed | 120px | 900 | -0.04em | #fff |
| Subtext | Barlow Condensed | 18px | 400 | 0.04em | #888 |
| CTA | Barlow Condensed | 14px | 900 | 0.12em | #fff |
| Stat Number | Barlow Condensed | 48px | 900 | -0.03em | #fff |
| Stat Label | Barlow Condensed | 11px | 700 | 0.12em | #555 |
| Card Title | Barlow Condensed | 36px | 900 | -0.02em | #fff |
| Card Metric | Barlow Condensed | 64px | 900 | -0.04em | #ff3a00 |
| Feature Head | Barlow Condensed | 64px | 900 | -0.03em | #fff |
| Ticker | Barlow Condensed | 11px | 700 | 0.14em | #444 |
| Pinned CTA | Barlow Condensed | 12px | 900 | 0.12em | #fff |

### Component Styles

**Top Bar:**
```tsx
<header className="h-12 bg-[#111] border-b border-[#222] px-10 flex items-center justify-between">
  <span className="font-barlow text-base font-black tracking-wide uppercase">JLA</span>
  <nav className="flex gap-8">
    {['Work', 'About', 'Contact', '↗ System Demo'].map(link => (
      <a key={link} className="text-xs font-bold uppercase tracking-wide text-[#888] hover:text-white">
        {link}
      </a>
    ))}
  </nav>
  <span className="text-xs tracking-wide text-[#ff3a00] font-bold">
    ⚡ 2 systems shipped this year
  </span>
</header>
```

**Hero:**
```tsx
<section className="px-10 py-16 border-b border-[#1a1a1a]">
  <p className="text-[11px] uppercase tracking-[0.2em] text-[#ff3a00] font-bold mb-3">
    Junior Full-Stack Developer — Available Now
  </p>
  <h1 className="font-barlow text-[120px] font-black leading-[0.88] uppercase tracking-tight text-white mb-5">
    Shipped.<br />
    On<br />
    <span className="text-[#ff3a00]">Time.</span>
  </h1>
  <p className="text-lg text-[#888] tracking-wide max-w-lg leading-relaxed mb-7">
    KCMI Library System — deployed in 6 weeks.
    Next.js + Prisma + MySQL + React Native. For a real client.
  </p>
  <div className="flex gap-4">
    <button className="px-9 py-3.5 bg-[#ff3a00] text-white text-sm uppercase tracking-wide font-black">
      See the work
    </button>
    <a className="text-sm text-[#555] uppercase tracking-wide font-bold underline">
      View on GitHub →
    </a>
  </div>
</section>
```

**Stats Bar:**
```tsx
<div className="grid grid-cols-4 border-b border-[#1a1a1a]">
  {stats.map(stat => (
    <div key={stat.label} className="p-7 border-r border-[#1a1a1a] last:border-r-0 flex items-center gap-4">
      <span className="text-2xl text-[#ff3a00]">{stat.icon}</span>
      <div>
        <div className="font-barlow text-5xl font-black text-white leading-none">{stat.value}</div>
        <div className="text-[11px] uppercase tracking-wide text-[#555] font-bold mt-0.5">
          {stat.label}
        </div>
      </div>
    </div>
  ))}
</div>
```

**Swinging Card:**
```tsx
<div className="bg-[#111] border border-[#222] p-10 relative">
  {/* Hanging clip */}
  <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-xl">📎</span>
  
  <p className="text-[10px] uppercase tracking-[0.2em] text-[#ff3a00] font-bold mb-3">
    Featured Project
  </p>
  <h3 className="font-barlow text-4xl font-black uppercase leading-none mb-4 tracking-tight">
    KCMI Library System
  </h3>
  <div className="font-barlow text-6xl font-black text-[#ff3a00] leading-none">
    6<span className="text-2xl text-white">wks</span>
  </div>
  <p className="text-sm text-[#555] uppercase tracking-wide mb-6">
    Conception to deployment
  </p>
  <div className="flex gap-2 flex-wrap">
    {['Next.js', 'Prisma', 'MySQL', 'React Native'].map(tag => (
      <span key={tag} className="text-[10px] px-3 py-1 border border-[#333] text-[#777] uppercase tracking-wide font-bold">
        {tag}
      </span>
    ))}
  </div>
</div>
```

**Ticker:**
```tsx
<div className="border-y border-[#1a1a1a] py-3 overflow-hidden bg-[#0a0a0a]">
  <div className="flex gap-10 text-[11px] font-bold uppercase tracking-wide text-[#444] whitespace-nowrap animate-marquee">
    <span>KCMI LIBRARY SYSTEM</span>
    <span className="text-[#ff3a00]">●</span>
    <span>DEPLOYED 2024</span>
    <span className="text-[#ff3a00]">●</span>
    <span>NEXT.JS + PRISMA + MYSQL</span>
    <span className="text-[#ff3a00]">●</span>
    <span>DRESS RENTAL PLATFORM</span>
    <span className="text-[#ff3a00]">●</span>
    <span>IN PROGRESS 2025</span>
  </div>
</div>
```

**Pinned CTA:**
```tsx
<div className="fixed bottom-6 right-6 bg-[#ff3a00] text-white px-6 py-3.5 text-xs uppercase tracking-wide font-black flex items-center gap-2.5 z-20">
  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
  Open to work — junior full-stack
</div>
```

---

## Mode 3: Corporate (Dashboard)

### Layout Structure
```
┌─────────────────────────────────────────────┐
│  TOP BAR (52px, full width)                  │
│  - Logo | Divider | Breadcrumb | GH | Hire   │
├─────────────────────────────────────────────┤
│  SIDEBAR (260px)  │  MAIN CONTENT            │
│  (fixed)          │  (scrollable)          │
│                   │                          │
│  ┌─────────────┐  │  Page Title            │
│  │ NAVIGATION  │  │  Subtitle              │
│  │             │  │                          │
│  │ Overview    │  │  ┌───────────────────┐ │
│  │ Projects    │  │  │  STAT CARDS (4)   │ │
│  │ Architecture│  │  └───────────────────┘ │
│  │ API Ref     │  │                          │
│  │ DB Schema   │  │  ┌──────────┬─────────┐ │
│  │ About       │  │  │ ARCH     │ API REF │ │
│  │ Contact     │  │  └──────────┴─────────┘ │
│  └─────────────┘  │                          │
│                   │  ┌───────────────────┐ │
│  ┌─────────────┐  │  │  DB SCHEMA        │ │
│  │ TECH STACK  │  │  └───────────────────┘ │
│  │             │  │                          │
│  │ Frontend    │  │  ┌───────────────────┐ │
│  │ Backend     │  │  │  DECISIONS (3-col)│ │
│  │ Database    │  │  └───────────────────┘ │
│  │ Deploy      │  │                          │
│  └─────────────┘  │  ┌───────────────────┐ │
│                   │  │  PROJECT CARDS    │ │
│                   │  └───────────────────┘ │
└─────────────────────────────────────────────┘
```

### Typography Scale
| Element | Font | Size | Weight | Color |
|---------|------|------|--------|-------|
| Logo | IBM Plex Sans | 13px | 600 | --corp-text |
| Breadcrumb | IBM Plex Sans | 12px | 400 | #94a3b8 |
| GitHub Button | IBM Plex Sans | 11px | 600 | --corp-text |
| Hire Button | IBM Plex Sans | 11px | 600 | #fff |
| Sidebar Label | IBM Plex Sans | 9px | 700 | #4a5568 |
| Nav Item | IBM Plex Sans | 12px | 500 | #94a3b8 |
| Tech Category | IBM Plex Sans | 9px | 700 | dynamic |
| Tech Skill | IBM Plex Sans | 10px | 500 | #94a3b8 |
| Page Title | IBM Plex Sans | 20px | 600 | --corp-text |
| Stat Label | IBM Plex Sans | 10px | 600 | #94a3b8 |
| Stat Value | IBM Plex Sans | 28px | 600 | --corp-text |
| Panel Title | IBM Plex Sans | 12px | 600 | --corp-text |
| API Method | IBM Plex Sans | 10px | 700 | dynamic bg |
| API Route | IBM Plex Mono | 11px | 600 | --corp-text |
| Model Header | IBM Plex Mono | 11px | 700 | #93c5fd |
| Model Field | IBM Plex Mono | 10px | 400 | #475569 |

### Component Styles

**Top Bar:**
```tsx
<header className="h-[52px] bg-white border-b border-[#e2e8f0] flex items-center px-6 gap-6">
  <span className="text-sm font-semibold tracking-wide text-[#1a1a2e]">
    Jade Lawrence S. Arcenal
  </span>
  <div className="w-px h-5 bg-[#e2e8f0]" />
  <span className="text-xs text-[#94a3b8]">Portfolio · Systems View</span>
  
  <div className="ml-auto flex gap-3">
    <button className="px-3.5 py-1.5 border border-[#e2e8f0] bg-white text-xs font-semibold tracking-wide flex items-center gap-1.5">
      ⌥ github.com/kashidoru
    </button>
    <button className="px-3.5 py-1.5 bg-[#1d4ed8] text-white text-xs font-semibold tracking-wide">
      Contact me
    </button>
  </div>
</header>
```

**Sidebar Tech Profile:**
```tsx
<div className="bg-[#1e2532] p-5">
  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#4a5568] mb-2.5 px-1">
    Tech Stack
  </p>
  
  {techCards.map(card => (
    <div key={card.category} className="bg-white/5 border border-white/[0.08] rounded-md p-2.5 mb-2">
      <p className="text-[9px] font-bold uppercase tracking-wide mb-1.5" style={{ color: card.color }}>
        {card.category}
      </p>
      <div className="flex flex-wrap gap-1">
        {card.skills.map(skill => (
          <span key={skill} className="text-[10px] px-1.5 py-0.5 bg-white/[0.08] text-[#94a3b8] rounded-sm font-medium">
            {skill}
          </span>
        ))}
      </div>
    </div>
  ))}
</div>
```

**API Reference Item:**
```tsx
<div className="flex items-start gap-3 py-2.5 border-b border-[#f1f5f9] last:border-b-0 text-xs">
  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wide min-w-[40px] text-center ${
    method === 'GET' ? 'bg-[#dbeafe] text-[#1d4ed8]' :
    method === 'POST' ? 'bg-[#dcfce7] text-[#166534]' :
    method === 'PATCH' ? 'bg-[#fef9c3] text-[#854d0e]' :
    'bg-[#fee2e2] text-[#991b1b]'
  }`}>
    {method}
  </span>
  <div className="flex-1">
    <code className="font-mono text-xs font-semibold text-[#1a1a2e]">{path}</code>
    <p className="text-[11px] text-[#64748b] mt-0.5">{desc}</p>
  </div>
  <span className={`text-[10px] px-1.5 py-0.5 rounded ${
    auth === 'Public' ? 'bg-[#f1f5f9] text-[#64748b]' :
    auth === 'JWT Required' ? 'bg-[#fef9c3] text-[#854d0e]' :
    'bg-[#fee2e2] text-[#991b1b]'
  }`}>
    {auth}
  </span>
</div>
```

**Database Model Card:**
```tsx
<div className="bg-[#f8fafc] border border-[#e2e8f0] rounded overflow-hidden">
  <div className="bg-[#1e2532] text-[#93c5fd] px-3 py-2 text-xs font-bold tracking-wide font-mono">
    User
  </div>
  <div className="px-3 py-1 text-[10px] font-mono border-b border-[#e2e8f0] flex justify-between text-[#475569] last:border-b-0">
    <span>id</span>
    <span className="text-[#7c3aed]">Int</span>
  </div>
  {/* More fields... */}
</div>
```

**Decision Panel:**
```tsx
<div className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
  <div className="p-4 border-b border-[#e2e8f0]">
    <h3 className="text-sm font-semibold tracking-wide text-[#1a1a2e]">
      Why {decision.title}
    </h3>
  </div>
  <p className="p-4 text-sm text-[#64748b] leading-relaxed">
    {decision.content}
  </p>
</div>
```

---

## Mode 4: Public (Accessible)

### Layout Structure
```
┌─────────────────────────────────────┐
│  (max-width: 760px, centered)       │
│                                     │
│  SKIP LINK (absolute, focusable)    │
│                                     │
│  NAV (border-bottom-2, 48px margin) │
│  - Logo left | Links right          │
│                                     │
│  READING MODE BAR (bordered)        │
│  - Status left | Button right       │
│                                     │
│  HERO                               │
│  - Role tag (bordered)              │
│  - Name (40px, bold)                │
│  - Bio (17px, 1.8 line-height)      │
│  - Stack chips (2px border)         │
│  - CTA buttons                      │
│                                     │
│  ACCESSIBILITY STATEMENT            │
│  - Left border accent               │
│  - Checkmarks with specific claims  │
│                                     │
│  PROJECTS (text-first, no images)   │
│  - Title → Desc → Stack → Link      │
│                                     │
│  KEYBOARD SHORTCUTS                 │
│  - Key badges + descriptions        │
│                                     │
│  CONTACT (border-2 box)             │
│  - Email underlined                 │
│                                     │
│  FOOTER (print note)                │
└─────────────────────────────────────┘
```

### Typography Scale
| Element | Font | Size | Weight | Line-Height | Color |
|---------|------|------|--------|-------------|-------|
| Skip Link | Atkinson | 13px | 700 | - | #fff |
| Logo | Atkinson | 14px | 700 | - | --pub-text |
| Nav Link | Atkinson | 13px | 400 | - | #444 |
| Role Tag | Atkinson | 11px | 700 | - | --pub-accent |
| Name | Atkinson | 40px | 700 | 1.1 | --pub-text |
| Bio | Atkinson | 17px | 400 | 1.8 | #333 |
| Stack Chip | Atkinson | 12px | 700 | - | #111 |
| CTA | Atkinson | 14px | 700 | - | #fff/#111 |
| Section Heading | Atkinson | 13px | 700 | - | --pub-text |
| Project Title | Atkinson | 20px | 700 | - | --pub-text |
| Project Desc | Atkinson | 15px | 400 | 1.8 | #333 |
| A11y Title | Atkinson | 13px | 700 | - | --pub-text |
| A11y Item | Atkinson | 13px | 400 | 1.5 | #333 |
| Shortcut Key | Mono | 11px | 700 | - | #111 |
| Contact Heading | Atkinson | 22px | 700 | - | --pub-text |
| Email | Atkinson | 16px | 700 | - | --pub-accent |

### Component Styles

**Skip Link:**
```tsx
<a href="#main-content" className="absolute -top-24 left-2 px-4 py-2 bg-[#1a5276] text-white text-sm font-bold rounded transition-all focus:top-2 z-50">
  Skip to main content
</a>
```

**Reading Mode Bar:**
```tsx
<div className="flex items-center justify-between px-4 py-2.5 bg-[#f8f8f8] border border-[#e5e5e5] mb-10 text-xs text-[#444]">
  <span>Reading mode: {isReadingMode ? 'On — Images hidden, text enlarged' : 'Off — Images visible, standard layout'}</span>
  <button 
    onClick={toggleReadingMode}
    className="px-3.5 py-1.5 bg-[#1a5276] text-white text-xs font-bold"
  >
    {isReadingMode ? 'Restore layout' : 'Simplify layout'} [R]
  </button>
</div>
```

**Accessibility Statement:**
```tsx
<div className="bg-[#f8f8f8] border border-[#ddd] border-l-4 border-l-[#1a5276] p-5 mb-7">
  <h3 className="text-sm font-bold uppercase tracking-wide mb-3.5 text-[#111]">
    Accessibility
  </h3>
  {claims.map(claim => (
    <div key={claim} className="flex gap-2.5 text-sm text-[#333] mb-2 leading-relaxed">
      <span className="text-[#1a5276] font-bold flex-shrink-0">✓</span>
      {claim}
    </div>
  ))}
</div>
```

**Project Card:**
```tsx
<div className="p-6 border border-[#ddd] mb-4">
  <h3 className="text-xl font-bold mb-2 text-[#111]">{title}</h3>
  <p className="text-[15px] leading-relaxed text-[#333] mb-3.5">
    {description}
  </p>
  <p className="text-xs font-bold text-[#555] mb-3.5">
    Stack: {stack}
  </p>
  <a className="text-sm font-bold text-[#1a5276] underline cursor-pointer">
    View case study →
  </a>
</div>
```

**Keyboard Shortcuts:**
```tsx
<div className="bg-white border border-[#ddd] p-5 mb-7">
  <h3 className="text-sm font-bold uppercase tracking-wide mb-3.5">
    Keyboard Shortcuts
  </h3>
  <div className="flex gap-3 text-sm text-[#333] mb-2">
    <kbd className="px-2 py-0.5 border border-[#bbb] bg-[#f5f5f5] font-mono text-xs font-bold rounded min-w-7 text-center">
      R
    </kbd>
    <span>Toggle reading mode</span>
  </div>
  {/* More shortcuts... */}
</div>
```

**Contact Section:**
```tsx
<div className="border-2 border-[#111] p-7 mb-14">
  <h3 className="text-[22px] font-bold mb-3">Get in touch</h3>
  <p className="text-[15px] leading-relaxed text-[#333] mb-5">
    I am currently available for junior full-stack developer roles.
    Please contact me by email. I respond within 48 hours.
  </p>
  <a className="text-base font-bold text-[#1a5276] underline" href="mailto:...">
    jade.arcenal@example.com
  </a>
</div>
```

---

## Animation Specifications

### Brand Mode
| Animation | Type | Duration | Easing |
|-----------|------|----------|--------|
| Pull quote reveal | translateY | 300ms | ease |
| Card hover | opacity | 200ms | ease |
| Nav link hover | color | 200ms | ease |

### Advertising Mode
| Animation | Type | Duration | Easing |
|-----------|------|----------|--------|
| Swing card | rotate + y | 2.5s | easeOut |
| Ticker | translateX | 20s | linear |
| Pulse dot | scale + opacity | 1.5s | ease-in-out (infinite) |

### Corporate Mode
| Animation | Type | Duration | Easing |
|-----------|------|----------|--------|
| Nav hover | background | 150ms | ease |
| Panel expand | height | 300ms | ease-in-out |

### Public Mode
| Animation | Type | Duration | Easing |
|-----------|------|----------|--------|
| Skip link | top | 200ms | ease |
| Reading mode | opacity | 250ms | ease |

---

## Spacing Scale (Consistent Across Modes)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight gaps, padding in chips |
| sm | 8px | Between related items |
| md | 16px | Section internal spacing |
| lg | 24px | Between major elements |
| xl | 32px | Section padding |
| 2xl | 48px | Large section gaps |
| 3xl | 60px | Hero padding |

---

## Implementation Priority

**Week 1:** Global variables + Brand mode styling
**Week 2:** Advertising + Corporate modes
**Week 3:** Public mode + animations
**Week 4:** Polish + responsive refinements
