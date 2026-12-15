"use client";

import { useState } from "react";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";
import { TransitionLink } from "@/components/motion/TransitionLink";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Layers,
  Rocket,
  Smartphone,
} from "lucide-react";

const TICKER_ITEMS = [
  "WEB DEVELOPER",
  "NEXT.JS · REACT · TYPESCRIPT",
  "KCMI LIBRARY WEB APP",
  "DEPLOYED ON VERCEL",
  "CHEDRO 12 PORTAL REDESIGN",
  "LARAVEL + REACT",
];

export function AdvertisingHero() {
  const contact = developerProfile.getContact();

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#1e1e1c] px-5 md:px-12 py-14 md:py-20"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1e1e1c 1px, transparent 1px), linear-gradient(to bottom, #1e1e1c 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8450a] mb-4">
          <span className="w-7 h-px bg-[#e8450a]" />
          {developerProfile.getRole()} · Available Now
        </div>

        <h1
          className="font-black uppercase leading-[0.9] tracking-tight mb-8"
          style={{
            fontFamily: "var(--font-barlow)",
            fontSize: "clamp(54px, 9vw, 124px)",
          }}
        >
          <span className="block text-[#f5f4f0]">Clean.</span>
          <span className="block text-[#5a5a55]">Fast.</span>
          <span className="block text-[#e8450a]">Shipped.</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end">
          <p className="text-sm md:text-base text-[#b4b4ae] max-w-md leading-relaxed">
            {developerProfile.getName()} — building clean, responsive web apps
            with{" "}
            <strong className="text-[#f5f4f0] font-semibold">
              Next.js, React, and TypeScript.
            </strong>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2 bg-[#e8450a] text-[#080807] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] no-underline hover:bg-[#ff5a1a] transition-colors"
            >
              See the Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#b4b4ae] hover:text-[#f5f4f0] no-underline transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdvertisingTicker() {
  return (
    <div className="w-full overflow-hidden border-b border-[#1e1e1c] bg-[#0f0f0e] h-10 flex items-center">
      <div className="flex items-center whitespace-nowrap animate-marquee">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b4b4ae] px-6">
              {item}
            </span>
            <span className="text-[#e8450a] text-[10px]">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdvertisingStats() {
  const stats = [
    { icon: Rocket, val: "3", lbl: "Web Projects", sub: "Built & shipped" },
    { icon: Layers, val: "2", lbl: "Live Clients", sub: "Real-world use" },
    { icon: Smartphone, val: "500+", lbl: "Items Tracked", sub: "Web + Mobile" },
    { icon: Code2, val: "6wk", lbl: "Concept to Live", sub: "On Vercel", acc: true },
  ];

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#1e1e1c]">
      {stats.map((s) => (
        <div
          key={s.lbl}
          className="p-6 md:p-8 border-r border-b lg:border-b-0 border-[#1e1e1c] last:border-r-0"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <s.icon
              className="w-4 h-4"
              style={{ color: s.acc ? "#e8450a" : "#9a9a94" }}
            />
            <span
              className="text-3xl md:text-4xl font-black leading-none"
              style={{ color: s.acc ? "#e8450a" : "#f5f4f0" }}
            >
              {s.val}
            </span>
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9a9a94]">
            {s.lbl}
          </div>
          <div className="text-xs text-[#6f6f6a] mt-0.5">{s.sub}</div>
        </div>
      ))}
    </section>
  );
}

export function AdvertisingWorks() {
  const projects = portfolioCatalog.getPrimaryProjects();

  return (
    <section id="works" className="border-b border-[#1e1e1c]">
      <div className="px-5 md:px-12 py-8 border-b border-[#1e1e1c] flex items-baseline justify-between">
        <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-[#f5f4f0]">
          Selected Work
        </h2>
        <span className="text-xs uppercase tracking-[0.1em] text-[#9a9a94]">
          0{projects.length} featured
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#1e1e1c]">
        {projects.map((p) => (
          <article key={p.id} className="bg-[#080807] p-6 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e8450a]">
                  {p.category}
                </span>
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1"
                  style={
                    p.statusTone === "live"
                      ? { background: "#052e16", color: "#4ade80" }
                      : { background: "#0c1d3d", color: "#93c5fd" }
                  }
                >
                  {p.status}
                </span>
              </div>

              {p.images[0] && (
                <div className="mb-5 overflow-hidden border border-[#1e1e1c] bg-[#121210] aspect-video">
                  <img
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[#f5f4f0] mb-3">
                {p.title}
              </h3>

              <p className="text-sm text-[#b4b4ae] leading-relaxed mb-5">
                {p.summary}
              </p>

              <div className="grid grid-cols-3 gap-px bg-[#1e1e1c] border border-[#1e1e1c] mb-5">
                {p.metrics.map((m) => (
                  <div key={m.label} className="bg-[#0f0f0e] p-3">
                    <div className="text-lg font-extrabold text-[#f5f4f0] leading-none">
                      {m.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-[#9a9a94] mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1e1e1c]">
              <div className="flex flex-wrap gap-1.5">
                {p.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 border border-[#2a2a28] text-[#b4b4ae]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                {p.links.live && (
                  <a
                    href={p.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#e8450a] hover:text-[#ff5a1a] no-underline"
                  >
                    Live <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {p.links.github && (
                  <a
                    href={p.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#b4b4ae] hover:text-[#f5f4f0] no-underline"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AdvertisingWho() {
  const stack = portfolioCatalog.getStackGroups();

  return (
    <section
      id="who"
      className="px-5 md:px-12 py-14 md:py-20 border-b border-[#1e1e1c] grid grid-cols-1 lg:grid-cols-2 gap-10"
    >
      <div>
        <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e8450a] mb-4">
          <span>Developer Profile</span>
          <span className="flex-1 h-px bg-[#1e1e1c]" />
        </div>

        <h2 className="text-4xl md:text-5xl font-black uppercase leading-[0.92] tracking-tight text-[#f5f4f0] mb-4">
          Built to look good
          <span className="block text-[#e8450a]">and work fast.</span>
        </h2>

        <p className="text-sm md:text-base text-[#b4b4ae] leading-relaxed max-w-md">
          {developerProfile.getBio()}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#1e1e1c] border border-[#1e1e1c]">
        {stack.map((group) => (
          <div key={group.id} className="bg-[#0f0f0e] p-5">
            <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#e8450a] mb-2">
              {group.title}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.tools.map((tool) => (
                <span key={tool} className="text-xs text-[#d4d4ce]">
                  {tool}
                  {group.tools[group.tools.length - 1] !== tool ? " ·" : ""}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AdvertisingHire() {
  const [copied, setCopied] = useState(false);
  const contact = developerProfile.getContact();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section
      id="hire"
      className="bg-[#e8450a] px-5 md:px-12 py-14 md:py-20 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center"
    >
      <div>
        <h2 className="text-5xl md:text-7xl font-black uppercase leading-[0.88] tracking-tight text-[#080807] mb-3">
          Hire Me.
        </h2>
        <p className="text-sm text-black/75 max-w-md leading-relaxed">
          {contact.availability}. {contact.location} · {contact.responseTime}.
        </p>
      </div>

      <div className="flex flex-col md:items-end gap-3">
        <a
          href={`mailto:${contact.email}`}
          className="text-lg md:text-xl font-bold text-[#080807] no-underline hover:underline"
        >
          {contact.email}
        </a>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 bg-[#080807] text-[#e8450a] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] no-underline hover:bg-[#1a1a18] transition-colors"
          >
            Send Email <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 border border-[#080807]/30 bg-black/10 text-[#080807] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-black/20 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export function AdvertisingFooter() {
  return (
    <footer className="border-t border-[#1e1e1c] px-5 md:px-12 py-5 flex flex-wrap items-center justify-between gap-3 bg-[#0a0a09] text-xs text-[#9a9a94]">
      <span>
        © 2026 {developerProfile.getName()} · {developerProfile.getRole()}
      </span>
      <TransitionLink
        href="/start"
        className="text-[#b4b4ae] hover:text-[#f5f4f0] no-underline transition-colors"
      >
        All Modes →
      </TransitionLink>
    </footer>
  );
}

export function AdvertisingPage() {
  return (
    <div>
      <AdvertisingHero />
      <AdvertisingTicker />
      <AdvertisingStats />
      <AdvertisingWorks />
      <AdvertisingWho />
      <AdvertisingHire />
      <AdvertisingFooter />
    </div>
  );
}
