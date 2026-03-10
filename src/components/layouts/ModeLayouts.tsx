"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { Wordmark } from "@/components/nav/Wordmark";
import { NavLinks } from "@/components/nav/NavLinks";
import { ModeSwitcher } from "@/components/nav/ModeSwitcher";
import { TechnicalProfileSidebar } from "@/components/corporate/TechnicalProof";
import { StorefrontLayout } from "@/components/ecommerce/StorefrontLayout";
import { Mode } from "@/types";

interface LayoutProps {
  children?: ReactNode;
}

// 1. BRAND MODE - Editorial Magazine Layout
// Minimal navigation, asymmetric hero, art-directed feel
export function BrandLayout({ children }: LayoutProps) {
  const { config, mode, setModeWithTransition } = useMode();

  const handleLinkHover = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hoverColor: string,
  ) => {
    e.currentTarget.style.color = hoverColor;
  };

  const handleLinkLeave = (
    e: React.MouseEvent<HTMLAnchorElement>,
    baseColor: string,
  ) => {
    e.currentTarget.style.color = baseColor;
  };

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "BRAND" },
    { id: "advertising", label: "ADVERTISING" },
    { id: "corporate", label: "CORPORATE" },
    { id: "ecommerce", label: "E-COMMERCE" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#f5f2ec",
        fontFamily: "var(--font-dm-sans)",
      }}
    >
      <div
        style={{
          background: "#1a1916",
          height: "36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(24px,5vw,64px)",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "10px",
            color: "#8b8178",
            letterSpacing: "0.08em",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c0622f")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#8b8178")}
        >
          ← Back to main portfolio
        </a>
        <div
          style={{
            display: "flex",
            gap: "4px",
            padding: "2px",
            background: "#0f0f0e",
            borderRadius: "4px",
          }}
        >
          {modeOptions.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                data-mode-btn
                data-mode={m.id}
                onClick={() => setModeWithTransition(m.id)}
                style={{
                  padding: "5px 14px",
                  fontSize: "10px",
                  fontWeight: 600,
                  fontFamily: "var(--font-dm-sans)",
                  cursor: "pointer",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  border: "none",
                  borderRadius: "3px",
                  background: active ? "#c0622f" : "transparent",
                  color: active ? "#ffffff" : "#8b8178",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = "#c0622f";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = "#8b8178";
                }}
              >
                {m.label === "E-COMMERCE" ? "E-commerce" : m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(245,242,236,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid #d8d3c8",
        }}
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            padding: "0 clamp(24px,5vw,64px)",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "18px",
              color: "#1a1916",
              letterSpacing: "-0.01em",
            }}
          >
            Jade Lawrence S. Arcenal
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
            {[
              { href: "#work", label: "Work" },
              { href: "#decisions", label: "Decisions" },
              { href: "#about", label: "About" },
              { href: "#contact", label: "Contact" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onMouseEnter={(e) => handleLinkHover(e, "#1a1916")}
                onMouseLeave={(e) => handleLinkLeave(e, "#6b6560")}
                style={{
                  fontSize: "12px",
                  fontWeight: 400,
                  color: "#6b6560",
                  textDecoration: "none",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  transition: "color 0.15s",
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="/systems"
              onMouseEnter={(e) => handleLinkHover(e, "#1a1916")}
              onMouseLeave={(e) => handleLinkLeave(e, "#c0622f")}
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#c0622f",
                textDecoration: "none",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              System Demo <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main id="main-content">{children}</main>

      <footer
        style={{
          borderTop: "1px solid #d8d3c8",
          padding: "22px clamp(32px,5vw,64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "11px",
            color: "#b5b0a8",
            letterSpacing: "0.04em",
          }}
        >
          © 2025 Jade Lawrence S. Arcenal · Junior Business Systems Analyst
        </span>
        <a
          href="/systems"
          onMouseEnter={(e) => handleLinkHover(e, "#1a1916")}
          onMouseLeave={(e) => handleLinkLeave(e, "#6b6560")}
          style={{
            fontSize: "11px",
            color: "#6b6560",
            textDecoration: "none",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            transition: "color 0.15s",
          }}
        >
          View System Demo <span aria-hidden="true">→</span>
        </a>
      </footer>
    </div>
  );
}

// 2. ADVERTISING MODE - Campaign/Theatrical Layout
// Bold top navigation with live counter, dramatic sections
export function AdvertisingLayout({ children }: LayoutProps) {
  const { config, mode, setModeWithTransition } = useMode();
  const projectsShipped = 2; // Real count from systems

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "BRAND" },
    { id: "advertising", label: "ADVERTISING" },
    { id: "corporate", label: "CORPORATE" },
    { id: "ecommerce", label: "E-COMMERCE" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#000000",
        fontFamily: "var(--font-barlow)",
      }}
    >
      {/* TOPBAR (v2) - Improved */}
      <div
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
        style={{
          height: "52px",
          background: "#0a0a09",
          borderBottom: "1px solid #252522",
          padding: "0 clamp(20px,4vw,56px)",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "11px",
            letterSpacing: "0.08em",
            color: "#757572",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#757572")}
        >
          ← Back to main portfolio
        </a>

        <div
          className="flex items-center"
          style={{
            gap: "3px",
            padding: "3px",
            background: "#141412",
            borderRadius: "6px",
            border: "1px solid #252522",
          }}
        >
          {modeOptions.map((m) => (
            <button
              key={m.id}
              data-mode-btn
              data-mode={m.id}
              onClick={() => setModeWithTransition(m.id)}
              className="uppercase"
              style={{
                fontFamily: "var(--font-barlow-semi)",
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: mode === m.id ? "#ffffff" : "#757572",
                background: mode === m.id ? "#e8450a" : "transparent",
                border: "none",
                padding: "7px 14px",
                cursor: "pointer",
                borderRadius: "4px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (mode !== m.id) e.currentTarget.style.color = "#f5f4f0";
              }}
              onMouseLeave={(e) => {
                if (mode !== m.id) e.currentTarget.style.color = "#757572";
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* NAV (v2) */}
      <div
        className="fixed left-0 right-0 z-40 flex items-center justify-between"
        style={{
          top: "44px",
          height: "52px",
          background: "rgba(8,8,7,0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #1e1e1c",
          padding: "0 clamp(20px,4vw,56px)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "22px",
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: "#f5f4f0",
            textTransform: "uppercase",
          }}
        >
          JL<span style={{ color: "#e8450a" }}>A</span>
        </div>

        <div className="flex items-center" style={{ gap: "28px" }}>
          <a
            href="#works"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#555552",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
          >
            Work
          </a>
          <a
            href="#who"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#555552",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
          >
            About
          </a>
          <a
            href="#hire"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#555552",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
          >
            Contact
          </a>
          <a
            href="https://github.com/kashidoru"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#555552",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
          >
            GitHub ↗
          </a>
          <a
            href="#hire"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              background: "#e8450a",
              color: "#080807",
              padding: "6px 16px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#ff5a1a")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#e8450a")}
          >
            Open to Work
          </a>
        </div>
      </div>

      {/* Main content */}
      <main id="main-content" style={{ paddingTop: "96px" }}>
        {children}
      </main>

      {/* PINNED CTA (v2) */}
      <a
        href="#hire"
        className="fixed bottom-6 right-6 z-50"
        style={{
          background: "#e8450a",
          color: "#080807",
          fontFamily: "var(--font-barlow-cond)",
          fontSize: "13px",
          fontWeight: 800,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          boxShadow: "0 4px 24px rgba(232,69,10,0.35)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "999px",
            background: "#080807",
          }}
        />
        Open to Work — Junior Systems Analyst
      </a>
    </div>
  );
}

// 3. CORPORATE MODE - Dashboard/Structured Layout
// Sidebar navigation, contained width, grid-based
export function CorporateLayout({ children }: LayoutProps) {
  const { config, showMetrics, setShowMetrics, mode, setModeWithTransition } =
    useMode();
  const pathname = usePathname();

  const sidebarWidthPx = 252;

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "Brand" },
    { id: "advertising", label: "Advertising" },
    { id: "corporate", label: "Corporate" },
    { id: "ecommerce", label: "E-commerce" },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "#f1f5f9",
        fontFamily: "var(--font-ibm-plex)",
      }}
    >
      <header className="h-[52px] bg-white border-b border-[#e2e8f0] flex items-center px-5 gap-4 z-50">
        <a
          href="/"
          className="text-[12px] font-medium text-[#64748b] no-underline flex items-center gap-1.5 transition-colors"
          onMouseEnter={(e) => (e.currentTarget.style.color = "#0f172a")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
        >
          ← Back to main portfolio
        </a>
        <div className="w-px h-5 bg-[#e2e8f0]" />
        <span className="text-[13px] text-[#94a3b8] flex-1">
          Portfolio · <span className="text-[#475569]">Systems View</span>
        </span>

        <div
          className="flex items-center mr-4"
          style={{
            position: "relative",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "999px",
            padding: "3px",
            gap: "2px",
          }}
        >
          {modeOptions.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                data-mode-btn
                data-mode={m.id}
                onClick={() => setModeWithTransition(m.id)}
                className="text-[12px] font-semibold px-4 py-2 rounded-full transition-all"
                style={{
                  fontFamily: "var(--font-ibm-plex)",
                  background: active ? "#2563eb" : "transparent",
                  color: active ? "#ffffff" : "#64748b",
                  border: "none",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: active
                    ? "0 1px 2px rgba(37, 99, 235, 0.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (active) return;
                  e.currentTarget.style.color = "#0f172a";
                  e.currentTarget.style.background = "#e2e8f0";
                }}
                onMouseLeave={(e) => {
                  if (active) return;
                  e.currentTarget.style.color = "#64748b";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <a
          href="https://github.com/kashidoru"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-[#475569] no-underline flex items-center gap-1.5 px-2.5 py-1.5 border border-[#e2e8f0] rounded transition-all whitespace-nowrap"
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#0f172a";
            e.currentTarget.style.borderColor = "#475569";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "#475569";
            e.currentTarget.style.borderColor = "#e2e8f0";
          }}
        >
          ⌥ github.com/kashidoru
        </a>
        <Link
          href="/systems/corporate/contact"
          prefetch
          className="text-[12px] font-semibold text-white no-underline px-4 py-1.5 rounded"
          style={{ background: "#2563eb" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#1d4ed8")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#2563eb")}
        >
          Contact me
        </Link>
      </header>

      <div className="flex flex-1" style={{ paddingTop: "0" }}>
        {/* Sidebar - wireframe: 260px, dark bg */}
        <aside
          className="hidden lg:block shrink-0"
          style={{
            backgroundColor: "#0f172a",
            position: "fixed",
            top: "52px",
            left: 0,
            bottom: 0,
            width: `${sidebarWidthPx}px`,
            borderRight: "1px solid #1e293b",
            overflowY: "hidden",
          }}
        >
          <div
            className="pt-3"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Sidebar Header with Logo */}
            <div className="px-4 pb-2 mb-1">
              <div className="text-[15px] font-semibold text-white leading-tight mb-1">
                Jade Lawrence
              </div>
              <div className="text-[15px] font-semibold text-white leading-tight mb-1">
                S.{" "}
                <span className="text-[#93c5fd] italic font-serif">
                  Arcenal
                </span>
              </div>
              <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#64748b]">
                Junior Systems Analyst
              </div>
            </div>

            <div
              style={{
                height: "1px",
                background: "#1e293b",
                margin: "8px 12px",
              }}
            />

            {/* Portfolio Modules */}
            <div className="px-3 pb-2">
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#475569",
                  padding: "0 8px",
                  marginBottom: "6px",
                }}
              >
                Portfolio Modules
              </div>

              {[
                {
                  label: "Overview",
                  href: "/systems/corporate",
                  icon: "◈",
                },
                {
                  label: "Projects",
                  href: "/systems/corporate/projects",
                  icon: "◻",
                },
                {
                  label: "Governance Toolkit",
                  href: "/systems/corporate/governance",
                  icon: "◆",
                },
                {
                  label: "Architecture",
                  href: "/systems/corporate/architecture",
                  icon: "◇",
                },
                {
                  label: "API & Database",
                  href: "/systems/corporate/api-database",
                  icon: "⌘",
                },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded text-[13px] no-underline transition-all"
                    style={{
                      color: active ? "#ffffff" : "#94a3b8",
                      background: active ? "#2563eb" : "transparent",
                      fontWeight: active ? 500 : 400,
                    }}
                    onMouseEnter={(e) => {
                      if (active) return;
                      e.currentTarget.style.background = "#1e293b";
                      e.currentTarget.style.color = "#cbd5e1";
                    }}
                    onMouseLeave={(e) => {
                      if (active) return;
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#94a3b8";
                    }}
                  >
                    <span style={{ width: "16px", textAlign: "center" }}>
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div
              style={{
                height: "1px",
                background: "#1e293b",
                margin: "5px 12px",
              }}
            />

            {/* Profile */}
            <div className="px-3 pb-2">
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#475569",
                  padding: "0 8px",
                  marginBottom: "6px",
                }}
              >
                Profile
              </div>
              {[
                {
                  label: "About",
                  href: "/systems/corporate/about",
                  icon: "◎",
                },
                {
                  label: "Contact",
                  href: "/systems/corporate/contact",
                  icon: "✉",
                },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded text-[13px] no-underline transition-all"
                    style={{
                      color: active ? "#ffffff" : "#94a3b8",
                      background: active ? "#2563eb" : "transparent",
                      fontWeight: active ? 500 : 400,
                    }}
                    onMouseEnter={(e) => {
                      if (active) return;
                      e.currentTarget.style.background = "#1e293b";
                      e.currentTarget.style.color = "#cbd5e1";
                    }}
                    onMouseLeave={(e) => {
                      if (active) return;
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#94a3b8";
                    }}
                  >
                    <span style={{ width: "16px", textAlign: "center" }}>
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Tech Stack - fills remaining space */}
            <div className="mt-auto px-3 pt-2 pb-2 border-t border-[#1e293b]">
              <TechnicalProfileSidebar />
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto"
          style={{
            padding: "24px 24px",
            marginLeft: `${sidebarWidthPx}px`,
          }}
        >
          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>{children}</div>
        </main>
      </div>
    </div>
  );
}

// 4. E-COMMERCE MODE - Storefront/Showcase Layout
// Placeholder wrapper: keeps reading-friendly structure until storefront UI is implemented
export function EcommerceLayout() {
  return <StorefrontLayout />;
}
