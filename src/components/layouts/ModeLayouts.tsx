"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeBar } from "@/components/ui/ModeBar";
import { TechnicalProfileSidebar } from "@/components/corporate/TechnicalProof";
import { StorefrontLayout } from "@/components/ecommerce/StorefrontLayout";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { developerProfile } from "@/models/PortfolioData";

interface LayoutProps {
  children?: ReactNode;
}

export function BrandLayout({ children }: LayoutProps) {
  const contact = developerProfile.getContact();

  return (
    <div
      className="min-h-screen bg-[#f5f2ec] text-[#1a1916]"
      style={{ fontFamily: "var(--font-dm-sans)" }}
    >
      <ModeBar
        theme={{
          barBg: "#1a1916",
          barBorder: "#2c2924",
          backColor: "#9c9488",
          backHoverColor: "#c0622f",
          pillContainerBg: "#0f0f0e",
          activeBg: "#c0622f",
          activeText: "#ffffff",
          inactiveText: "#9c9488",
          inactiveHoverText: "#f5f2ec",
          height: "42px",
        }}
      />

      <header
        className="sticky top-0 z-40 border-b border-[#d8d3c8] backdrop-blur-md"
        style={{ background: "rgba(245,242,236,0.92)" }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:px-12">
          <span
            className="text-lg text-[#1a1916]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {developerProfile.getName()}
          </span>

          <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.08em] text-[#6b6560]">
            {[
              { href: "#work", label: "Work" },
              { href: "#decisions", label: "Choices" },
              { href: "#about", label: "About" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="no-underline text-inherit hover:text-[#1a1916] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-[#d8d3c8] px-6 md:px-12 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#8b857c]">
        <span>
          © 2026 {developerProfile.getName()} · {developerProfile.getRole()}
        </span>
        <div className="flex items-center gap-5">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline text-[#6b6560] hover:text-[#1a1916] transition-colors"
          >
            GitHub ↗
          </a>
          <TransitionLink
            href="/start"
            className="no-underline text-[#6b6560] hover:text-[#1a1916] transition-colors"
          >
            All Modes →
          </TransitionLink>
        </div>
      </footer>
    </div>
  );
}

export function AdvertisingLayout({ children }: LayoutProps) {
  const contact = developerProfile.getContact();

  return (
    <div
      className="min-h-screen bg-[#080807] text-[#f5f4f0]"
      style={{ fontFamily: "var(--font-barlow)" }}
    >
      <div className="sticky top-0 z-50">
        <ModeBar
          theme={{
            barBg: "#0a0a09",
            barBorder: "#252522",
            backColor: "#9a9a94",
            backHoverColor: "#f5f4f0",
            pillContainerBg: "#141412",
            pillContainerBorder: "#252522",
            activeBg: "#e8450a",
            activeText: "#ffffff",
            inactiveText: "#9a9a94",
            inactiveHoverText: "#f5f4f0",
            height: "44px",
          }}
        />

        <nav
          className="flex h-12 items-center justify-between border-b border-[#1e1e1c] px-5 md:px-12 backdrop-blur-md"
          style={{ background: "rgba(8,8,7,0.92)" }}
        >
          <span
            className="text-xl font-extrabold uppercase tracking-wider text-[#f5f4f0]"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            JL<span className="text-[#e8450a]">A</span>
          </span>

          <div className="flex items-center gap-5 md:gap-7 text-xs font-semibold uppercase tracking-[0.08em]">
            <a
              href="#works"
              className="text-[#9a9a94] hover:text-[#f5f4f0] no-underline transition-colors"
            >
              Work
            </a>
            <a
              href="#who"
              className="text-[#9a9a94] hover:text-[#f5f4f0] no-underline transition-colors"
            >
              Stack
            </a>
            <a
              href="#hire"
              className="text-[#9a9a94] hover:text-[#f5f4f0] no-underline transition-colors"
            >
              Contact
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-[#9a9a94] hover:text-[#f5f4f0] no-underline transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href="#hire"
              className="rounded bg-[#e8450a] px-3.5 py-1.5 text-[11px] font-bold text-[#080807] no-underline hover:bg-[#ff5a1a] transition-colors"
            >
              Hire Me
            </a>
          </div>
        </nav>
      </div>

      <main id="main-content">{children}</main>
    </div>
  );
}

export function CorporateLayout({ children }: LayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const contact = developerProfile.getContact();

  // Initialize sidebar state from localStorage and set mounted
  useEffect(() => {
    const savedState = localStorage.getItem("corporate-sidebar-open");
    if (savedState !== null) {
      setSidebarOpen(savedState === "true");
    }
    setMounted(true);
  }, []);

  // Save sidebar state to localStorage when it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("corporate-sidebar-open", String(sidebarOpen));
    }
  }, [sidebarOpen, mounted]);

  const sidebarItems = [
    { label: "Overview", href: "/systems/corporate", icon: "01" },
    { label: "Projects", href: "/systems/corporate/projects", icon: "02" },
    {
      label: "Architecture",
      href: "/systems/corporate/architecture",
      icon: "03",
    },
    { label: "About", href: "/systems/corporate/about", icon: "04" },
    { label: "Contact", href: "/systems/corporate/contact", icon: "05" },
  ];

  // Generate breadcrumbs
  const getBreadcrumbs = () => {
    const pathSegments = pathname.split("/").filter(Boolean);
    if (pathSegments.length < 3) return null;

    const breadcrumbs = [
      { label: "Workspace", href: "/systems/corporate" },
    ];

    if (pathSegments[3]) {
      const item = sidebarItems.find(i => i.href === pathname);
      if (item) {
        breadcrumbs.push({ label: item.label, href: item.href });
      }
    }

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div
      className="min-h-screen flex flex-col bg-[#f8fafc]"
      style={{ fontFamily: "var(--font-ibm-plex)" }}
    >
      <div className="sticky top-0 z-50">
        <ModeBar
          theme={{
            barBg: "#ffffff",
            barBorder: "#e2e8f0",
            backColor: "#64748b",
            backHoverColor: "#0f172a",
            pillContainerBg: "#f8fafc",
            pillContainerBorder: "#e2e8f0",
            activeBg: "#2563eb",
            activeText: "#ffffff",
            inactiveText: "#64748b",
            inactiveHoverText: "#0f172a",
            height: "52px",
          }}
          rightSlot={
            <>
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-xs text-[#475569] no-underline px-3 py-2 border border-[#e2e8f0] rounded-lg hover:border-[#2563eb] hover:text-[#2563eb] transition-colors font-medium mr-2 cursor-pointer"
              >
                {sidebarOpen ? "Hide Menu" : "Show Menu"}
              </button>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#475569] no-underline px-3 py-2 border border-[#e2e8f0] rounded-lg hover:border-[#2563eb] hover:text-[#2563eb] transition-colors font-medium"
              >
                GitHub ↗
              </a>
              <Link
                href="/systems/corporate/contact"
                className="text-xs font-semibold text-white no-underline px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors shadow-sm"
              >
                Contact
              </Link>
            </>
          }
        />
      </div>

      <div className="flex flex-1">
        <aside
          className="shrink-0 transition-transform duration-300 ease-in-out"
          style={{
            backgroundColor: "#0f172a",
            position: "fixed",
            top: "52px",
            left: 0,
            bottom: 0,
            width: "260px",
            borderRight: "1px solid #1e293b",
            overflowY: "auto",
            zIndex: 40,
            transform: mounted && sidebarOpen ? "translateX(0)" : mounted && !sidebarOpen ? "translateX(-100%)" : "translateX(0)",
            opacity: mounted ? 1 : 0,
          }}
        >
          <div className="h-full flex flex-col py-5">
            <div className="px-5 pb-5 border-b border-[#1e293b]">
              <div className="text-base font-semibold text-white">
                {developerProfile.getName()}
              </div>
              <div className="text-xs uppercase tracking-wider text-[#93c5fd] mt-1">
                {developerProfile.getRole()}
              </div>
            </div>

            <nav className="px-4 py-5 space-y-1">
              <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Workspace
              </div>
              {sidebarItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm no-underline transition-all duration-200"
                    style={{
                      color: active ? "#ffffff" : "#94a3b8",
                      background: active ? "#2563eb" : "transparent",
                      fontWeight: active ? 500 : 400,
                    }}
                  >
                    <span className="text-[10px] font-mono opacity-70 w-4">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto px-4 pt-4 border-t border-[#1e293b]">
              <TechnicalProfileSidebar />
            </div>
          </div>
        </aside>

        <main
          id="main-content"
          className="flex-1 p-6 md:p-8 transition-all duration-300 ease-in-out"
          style={{ marginLeft: mounted && sidebarOpen ? "260px" : mounted && !sidebarOpen ? "0" : "260px" }}
        >
          <div className="mx-auto max-w-5xl">
            {breadcrumbs && (
              <nav className="flex items-center gap-2 text-xs mb-6">
                {breadcrumbs.map((crumb, idx) => (
                  <span key={crumb.href} className="flex items-center gap-2">
                    {idx > 0 && (
                      <svg className="w-4 h-4 text-[#94a3b8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                    <Link
                      href={crumb.href}
                      className="text-[#64748b] hover:text-[#2563eb] no-underline transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  </span>
                ))}
              </nav>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function EcommerceLayout() {
  return <StorefrontLayout />;
}
