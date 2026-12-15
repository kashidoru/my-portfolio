"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useMode } from "@/context/ModeContext";
import { Mode } from "@/types";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { developerProfile } from "@/models/PortfolioData";
import { ArrowRight, ArrowLeft } from "lucide-react";

type ModeCardItem = {
  mode: Mode;
  num: string;
  name: string;
  audience: string;
  tag: string;
  pitch: string;
  accent: string;
  accentBg: string;
};

class ModeLandingCatalog {
  public getIntro() {
    const contact = developerProfile.getContact();
    return {
      eyebrow: "UI Showcase · 2026",
      firstName: "Jade",
      middleName: "Lawrence",
      lastName: "Arcenal.",
      roleLine: `${developerProfile.getRole()} · ${contact.location}`,
      bio: "One developer, four visual directions. Choose a mode to explore my work, UI craft, and system architecture.",
      stats: [
        { val: "3", lbl: "Web Projects" },
        { val: "2", lbl: "Live Clients" },
        { val: "4", lbl: "UI Modes" },
        { val: "Next.js", lbl: "Core Stack" },
      ],
    };
  }

  public getCards(): ModeCardItem[] {
    return [
      {
        mode: "brand",
        num: "01",
        name: "Brand",
        audience: "Editorial & Clean",
        tag: "Story · Craft",
        pitch: "Warm, airy layout focused on design taste and engineering choices.",
        accent: "#c0622f",
        accentBg: "#fdf4ef",
      },
      {
        mode: "advertising",
        num: "02",
        name: "Advertising",
        audience: "Bold & High-Contrast",
        tag: "Impact · Fast Scan",
        pitch: "Sharp visual hierarchy built for a 10-second portfolio review.",
        accent: "#e8450a",
        accentBg: "#fff2ee",
      },
      {
        mode: "corporate",
        num: "03",
        name: "Corporate",
        audience: "Structured Dashboard",
        tag: "System · Architecture",
        pitch: "Clean sidebar workspace organizing projects and technical stack.",
        accent: "#2563eb",
        accentBg: "#eff6ff",
      },
      {
        mode: "ecommerce",
        num: "04",
        name: "E-commerce",
        audience: "Product Storefront",
        tag: "Interactive · Catalog",
        pitch: "Filterable product-style grid with interactive project previews.",
        accent: "#059669",
        accentBg: "#ecfdf5",
      },
    ];
  }
}

export default function StartPage() {
  const router = useRouter();
  const { setModeWithTransition } = useMode();
  const [pendingMode, setPendingMode] = useState<Mode | null>(null);

  const catalog = useMemo(() => new ModeLandingCatalog(), []);
  const intro = useMemo(() => catalog.getIntro(), [catalog]);
  const cards = useMemo(() => catalog.getCards(), [catalog]);
  const contact = useMemo(() => developerProfile.getContact(), []);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", "public");
  }, []);

  // Prefetch all mode routes for instant navigation
  useEffect(() => {
    const modePaths = [
      "/systems", // brand, advertising, ecommerce
      "/systems/corporate", // corporate
    ];
    modePaths.forEach((path) => router.prefetch(path));
  }, [router]);

  const handleSelectMode = async (targetMode: Mode) => {
    if (pendingMode) return;
    setPendingMode(targetMode);
    try {
      await setModeWithTransition(targetMode, { forceNavigate: true });
    } finally {
      setPendingMode(null);
    }
  };

  const handleHoverMode = (targetMode: Mode) => {
    const path = targetMode === "corporate" ? "/systems/corporate" : "/systems";
    router.prefetch(path);
  };

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{
        background: "#f7f6f2",
        color: "#111110",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
      }}
    >
      {/* Top Bar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-5 md:px-10 border-b"
        style={{
          background: "rgba(247,246,242,0.9)",
          backdropFilter: "blur(12px)",
          borderColor: "#e2e1db",
        }}
      >
        <div className="flex items-center gap-4">
          <TransitionLink
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b6b68] hover:text-[#111110] transition-colors no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Portfolio
          </TransitionLink>
          <span className="hidden sm:inline-block w-px h-4 bg-[#e2e1db]" />
          <span className="hidden sm:inline text-xs font-medium text-[#111110]">
            {developerProfile.getName()}
          </span>
        </div>

        <a
          href={`mailto:${contact.email}`}
          className="text-xs text-[#6b6b68] hover:text-[#111110] transition-colors no-underline"
        >
          {contact.email}
        </a>
      </header>

      {/* Main Split View */}
      <section className="flex-1 pt-14 grid grid-cols-1 lg:grid-cols-2">
        {/* Left Panel: Identity */}
        <div className="flex flex-col justify-center px-6 py-10 md:px-14 lg:px-16 border-b lg:border-b-0 lg:border-r border-[#e2e1db]">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8a8a84] mb-5">
            <span className="w-7 h-px bg-[#d6d5ce]" />
            {intro.eyebrow}
          </div>

          <h1
            className="mb-3"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(38px, 4.4vw, 56px)",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              color: "#111110",
              fontWeight: 700,
            }}
          >
            {intro.firstName}
            <br />
            {intro.middleName}
            <br />
            <em className="italic font-normal text-[#6b6b68]">
              {intro.lastName}
            </em>
          </h1>

          <p className="text-xs font-medium tracking-wide uppercase text-[#8a8a84] mb-5">
            {intro.roleLine}
          </p>

          <p className="text-sm leading-relaxed text-[#5e5e5a] max-w-md mb-8">
            {intro.bio}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#e2e1db]">
            {intro.stats.map((stat) => (
              <div key={stat.lbl}>
                <div
                  className="text-2xl font-bold text-[#111110] leading-none mb-1"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {stat.val}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#8a8a84]">
                  {stat.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Mode Selector Cards */}
        <div className="flex flex-col justify-center px-6 py-10 md:px-14 lg:px-16">
          <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8a8a84] mb-4">
            <span>Select a UI Mode</span>
            <span className="flex-1 h-px bg-[#e2e1db]" />
          </div>

          <div className="flex flex-col gap-2.5">
            {cards.map((c) => {
              const isSelecting = pendingMode === c.mode;
              return (
                <button
                  key={c.mode}
                  type="button"
                  disabled={Boolean(pendingMode)}
                  onClick={() => void handleSelectMode(c.mode)}
                  onMouseEnter={() => handleHoverMode(c.mode)}
                  className="group w-full text-left flex items-stretch rounded-lg border border-[#e2e1db] bg-white overflow-hidden transition-all duration-200 hover:translate-x-1 hover:shadow-md cursor-pointer disabled:opacity-70"
                  style={{
                    borderColor: isSelecting ? c.accent : undefined,
                  }}
                >
                  <div
                    className="w-1.5 shrink-0 transition-all"
                    style={{ background: c.accent }}
                  />

                  <div className="flex-1 px-5 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="text-[11px] font-mono text-[#a8a8a4]">
                          {c.num}
                        </span>
                        <span className="text-sm font-semibold text-[#111110]">
                          {c.name}
                        </span>
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                          style={{ background: c.accentBg, color: c.accent }}
                        >
                          {c.tag}
                        </span>
                      </div>

                      <p className="text-xs text-[#6b6b68] leading-relaxed">
                        {c.pitch}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 text-xs font-medium text-[#8a8a84] group-hover:text-[#111110] transition-colors">
                      <span className="hidden sm:inline">{c.audience}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e2e1db] px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8a8a84]">
        <span>
          © 2026 {developerProfile.getName()} · {developerProfile.getRole()}
        </span>
        <div className="flex items-center gap-5">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110] transition-colors no-underline text-[#6b6b68]"
          >
            GitHub ↗
          </a>
          <TransitionLink
            href="/"
            className="hover:text-[#111110] transition-colors no-underline text-[#6b6b68]"
          >
            Main Portfolio →
          </TransitionLink>
        </div>
      </footer>
    </main>
  );
}
