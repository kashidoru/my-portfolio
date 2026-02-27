"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { Wordmark } from "@/components/nav/Wordmark";
import { NavLinks } from "@/components/nav/NavLinks";
import { ModeSwitcher } from "@/components/nav/ModeSwitcher";
import { TechnicalProfileSidebar } from "@/components/corporate/TechnicalProof";
import { Mode } from "@/types";

interface LayoutProps {
  children: ReactNode;
}

// 1. BRAND MODE - Editorial Magazine Layout
// Minimal navigation, asymmetric hero, art-directed feel
export function BrandLayout({ children }: LayoutProps) {
  const { config, mode, setMode } = useMode();

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "BRAND" },
    { id: "advertising", label: "ADVERTISING" },
    { id: "corporate", label: "CORPORATE" },
    { id: "public", label: "PUBLIC" },
  ];

  return (
    <div
      className="min-h-screen pb-20"
      style={{
        backgroundColor: "#faf7f2",
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      {/* Mode switcher - Brand style: minimal dots with labels */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#e5ddd4]">
        {modeOptions.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-medium transition-all ${
              mode === m.id
                ? "text-[#c0622f]"
                : "text-[#7a6a58] hover:text-[#c0622f]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                mode === m.id ? "bg-[#c0622f]" : "bg-[#c8bfb3]"
              }`}
            />
            {m.label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main id="main-content">{children}</main>

      {/* Fixed bottom navigation - wireframe spec: 56px height, border-top */}
      <motion.nav
        layout
        className="fixed bottom-0 left-0 right-0 z-50 h-14 flex items-center justify-center gap-12"
        style={{
          backgroundColor: "#faf7f2",
          borderTop: "1px solid #e5ddd4",
        }}
      >
        {["Work", "About", "Contact", "View System Demo →"].map((link, i) => (
          <a
            key={link}
            href={
              i === 0
                ? "#work"
                : i === 1
                  ? "#about"
                  : i === 2
                    ? "#contact"
                    : "/systems"
            }
            className="text-xs uppercase tracking-[0.12em] text-[#7a6a58] font-medium hover:text-[#c0622f] transition-colors"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            {link}
          </a>
        ))}
      </motion.nav>
    </div>
  );
}

// 2. ADVERTISING MODE - Campaign/Theatrical Layout
// Bold top navigation with live counter, dramatic sections
export function AdvertisingLayout({ children }: LayoutProps) {
  const { config, mode, setMode } = useMode();
  const projectsShipped = 2; // Real count from systems

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "BRAND" },
    { id: "advertising", label: "ADVERTISING" },
    { id: "corporate", label: "CORPORATE" },
    { id: "public", label: "PUBLIC" },
  ];

  return (
    <div
      className="min-h-screen pt-16"
      style={{
        backgroundColor: "#000000",
        fontFamily: "var(--font-barlow)",
      }}
    >
      {/* Bold top nav - wireframe: 48px height, black bg, red-orange accent */}
      <motion.header
        layout
        className="fixed top-0 left-0 right-0 z-50 h-12 px-10 flex items-center justify-between"
        style={{
          backgroundColor: "#111111",
          borderBottom: "1px solid #222222",
        }}
      >
        {/* Logo */}
        <span className="font-barlow text-base font-black tracking-wide uppercase text-white">
          JLA
        </span>

        {/* Mode switcher - Advertising style: bold, uppercase, colored active state */}
        <div className="flex items-center gap-6">
          {modeOptions.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`text-[11px] uppercase tracking-[0.15em] font-black transition-colors ${
                mode === m.id
                  ? "text-[#ff3a00]"
                  : "text-[#555555] hover:text-white"
              }`}
            >
              {mode === m.id && (
                <span className="inline-block w-1 h-1 bg-[#ff3a00] rounded-full mr-1.5" />
              )}
              {m.label}
            </button>
          ))}
        </div>

        {/* Live counter - wireframe: red-orange color, real number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hidden md:flex items-center gap-2"
        >
          <span className="text-xs tracking-wide text-[#ff3a00] font-bold">
            ⚡ {projectsShipped} systems shipped this year
          </span>
        </motion.div>
      </motion.header>

      {/* Main content */}
      <main id="main-content">{children}</main>

      {/* Shipped Ticker - wireframe: horizontal scroll, projects and dates */}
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
          <span className="text-[#ff3a00]">●</span>
          <span>POSTGRESQL + SUPABASE</span>
          <span className="text-[#ff3a00]">●</span>
        </div>
      </div>

      {/* Pinned CTA - wireframe: fixed bottom-right, red-orange bg */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-6 right-6 z-40 px-6 py-3.5 bg-[#ff3a00] text-white text-xs uppercase tracking-wide font-black flex items-center gap-2.5"
        style={{ fontFamily: "var(--font-barlow)" }}
      >
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
        Open to work — junior full-stack
      </motion.div>
    </div>
  );
}

// 3. CORPORATE MODE - Dashboard/Structured Layout
// Sidebar navigation, contained width, grid-based
export function CorporateLayout({ children }: LayoutProps) {
  const { config, showMetrics, setShowMetrics, mode, setMode } = useMode();

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "Brand" },
    { id: "advertising", label: "Advertising" },
    { id: "corporate", label: "Corporate" },
    { id: "public", label: "Public" },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "#f0f2f5",
        fontFamily: "var(--font-ibm-plex)",
      }}
    >
      {/* Top bar - wireframe: 52px height, white bg, GitHub button */}
      <motion.header
        layout
        className="h-[52px] bg-white border-b border-[#e2e8f0] flex items-center px-6 gap-6 z-50"
      >
        <span className="text-sm font-semibold tracking-wide text-[#1a1a2e]">
          Jade Lawrence S. Arcenal
        </span>
        <div className="w-px h-5 bg-[#e2e8f0]" />
        <span className="text-xs text-[#94a3b8]">Portfolio · Systems View</span>

        {/* Mode switcher - Corporate style: pill buttons, subtle */}
        <div className="ml-auto flex items-center gap-1 bg-[#f1f5f9] rounded-md p-1">
          {modeOptions.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-3 py-1 text-[11px] font-semibold tracking-wide rounded transition-all ${
                mode === m.id
                  ? "bg-white text-[#1d4ed8] shadow-sm"
                  : "text-[#64748b] hover:text-[#1a1a2e]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex gap-3 ml-4">
          <a
            href="https://github.com/kashidoru"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 border border-[#e2e8f0] bg-white text-xs font-semibold tracking-wide flex items-center gap-1.5 text-[#1a1a2e] hover:bg-[#f8fafc] transition-colors"
          >
            ⌥ github.com/kashidoru
          </a>
          <button className="px-3.5 py-1.5 bg-[#1d4ed8] text-white text-xs font-semibold tracking-wide hover:bg-[#1e40af] transition-colors">
            Contact me
          </button>
        </div>
      </motion.header>

      <div className="flex flex-1">
        {/* Sidebar - wireframe: 260px, dark bg */}
        <motion.aside
          layout
          className="hidden lg:block w-64 flex-shrink-0"
          style={{
            backgroundColor: "#1e2532",
          }}
        >
          <div className="p-5">
            {/* Sidebar nav label */}
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#4a5568] mb-2.5 px-1">
              Navigation
            </p>

            <nav className="space-y-0.5 mb-6">
              {[
                "Overview",
                "Projects",
                "Architecture",
                "API Reference",
                "Database Schema",
                "About",
                "Contact",
              ].map((item, i) => (
                <a
                  key={item}
                  href={
                    i === 0
                      ? "#"
                      : i === 1
                        ? "#work"
                        : i === 2
                          ? "#architecture"
                          : i === 3
                            ? "#api"
                            : i === 4
                              ? "#database"
                              : i === 5
                                ? "#about"
                                : "#contact"
                  }
                  className={`flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium rounded cursor-pointer ${
                    i === 0
                      ? "bg-[rgba(29,78,216,0.2)] text-[#93c5fd]"
                      : "text-[#94a3b8] hover:bg-white/5 hover:text-[#cbd5e1]"
                  }`}
                >
                  <span className="text-sm w-4">
                    {i === 0 ? "◈" : i === 5 || i === 6 ? "◈" : "◻"}
                  </span>
                  {item}
                </a>
              ))}
            </nav>

            {/* Tech Profile - wireframe: visible without scrolling */}
            <TechnicalProfileSidebar />

            {/* Metrics toggle */}
            <div className="mt-6 pt-4 border-t border-[#4a5568]">
              <button
                onClick={() => setShowMetrics(!showMetrics)}
                className="w-full text-left px-3 py-2 rounded text-xs transition-colors text-[#94a3b8] hover:text-white"
                style={{
                  backgroundColor: showMetrics
                    ? "rgba(29,78,216,0.2)"
                    : "transparent",
                  color: showMetrics ? "#93c5fd" : "#94a3b8",
                }}
              >
                {showMetrics ? "Hide metrics" : "View metrics"}
              </button>
            </div>
          </div>
        </motion.aside>

        {/* Main content */}
        <main id="main-content" className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}

// 4. PUBLIC MODE - Reading-Focused Layout
// Minimal nav, single column, accessible, content-first
export function PublicLayout({ children }: LayoutProps) {
  const { config, readingMode, setReadingMode, mode, setMode } = useMode();

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "Brand" },
    { id: "advertising", label: "Advertising" },
    { id: "corporate", label: "Corporate" },
    { id: "public", label: "Public" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#ffffff",
        fontFamily: "var(--font-atkinson)",
      }}
    >
      {/* Skip link - wireframe: visible on focus */}
      <a
        href="#main-content"
        className="absolute -top-24 left-2 px-4 py-2 bg-[#1a5276] text-white text-sm font-bold rounded transition-all z-50 focus:top-2"
      >
        Skip to main content
      </a>

      {/* Minimal header - wireframe: border-bottom-2, clean */}
      <motion.header layout className="py-5 border-b-2 border-[#111] mb-12">
        <div className="max-w-3xl mx-auto px-8 flex items-center justify-between">
          <span className="text-sm font-bold tracking-wide text-[#111]">
            Jade Lawrence S. Arcenal
          </span>

          {/* Mode switcher - Public style: simple text links */}
          <nav className="flex gap-6">
            {modeOptions.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`text-sm transition-colors ${
                  mode === m.id
                    ? "text-[#1a5276] font-bold underline underline-offset-4"
                    : "text-[#444] hover:text-[#111]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </nav>
        </div>
      </motion.header>

      {/* Reading mode bar - wireframe: bordered, specific text */}
      <div className="max-w-3xl mx-auto px-8 mb-10">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#f8f8f8] border border-[#e5e5e5] text-xs text-[#444]">
          <span>
            Reading mode:{" "}
            {readingMode
              ? "On — Images hidden, text enlarged"
              : "Off — Images visible, standard layout"}
          </span>
          <button
            onClick={() => setReadingMode(!readingMode)}
            className="px-3.5 py-1.5 bg-[#1a5276] text-white text-xs font-bold"
          >
            {readingMode ? "Restore layout" : "Simplify layout"} [R]
          </button>
        </div>
      </div>

      {/* Single column reading content */}
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-8 pb-24"
        style={{
          lineHeight: readingMode ? "1.8" : "1.6",
        }}
      >
        {children}
      </main>
    </div>
  );
}
