"use client";

import { useState } from "react";
import { ModeBar } from "@/components/ui/ModeBar";
import { EcommerceShowcase } from "@/components/ecommerce/EcommerceShowcase";
import { developerProfile } from "@/models/PortfolioData";
import { Search } from "lucide-react";

export function StorefrontLayout() {
  const [query, setQuery] = useState("");
  const contact = developerProfile.getContact();

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div
      className="min-h-screen bg-[#f4f5f0] text-[#0f0f0e]"
      style={{ fontFamily: "var(--font-atkinson)" }}
    >
      <div className="sticky top-0 z-50">
        <ModeBar
          theme={{
            barBg: "#0a0a09",
            barBorder: "#252522",
            backColor: "#9a9d95",
            backHoverColor: "#f4f5f0",
            pillContainerBg: "#141412",
            pillContainerBorder: "#252522",
            activeBg: "#00e5a0",
            activeText: "#0a0a09",
            inactiveText: "#9a9d95",
            inactiveHoverText: "#f4f5f0",
            height: "44px",
          }}
        />

        <div className="bg-[#111410] border-b border-[#1e201a] px-5 md:px-10 h-14 flex items-center justify-between gap-4">
          <span className="text-base font-extrabold text-white tracking-tight whitespace-nowrap">
            Dev<span className="text-[#00e5a0]">.</span>Store
          </span>

          <div className="flex-1 max-w-md flex items-center gap-2 bg-[#1e201a] border border-[#2a2d24] px-3 h-9 rounded">
            <Search className="w-3.5 h-3.5 text-[#7d8478]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack (e.g. Next.js, Laravel)…"
              aria-label="Search projects or stack"
              className="bg-transparent border-0 outline-none text-xs text-[#e5e7eb] placeholder:text-[#7d8478] w-full"
            />
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider border border-[#2a2d24] text-[#9a9d95] hover:text-white no-underline transition-colors"
            >
              GitHub ↗
            </a>
            <button
              type="button"
              onClick={() => scrollToId("ecom-contact")}
              className="px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider bg-[#00e5a0] text-[#0a0a09] border-0 cursor-pointer hover:bg-[#19f0b0] transition-colors"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>

      <main id="main-content">
        <EcommerceShowcase
          query={query}
          onScrollToProjects={() => scrollToId("ecom-projects")}
          onScrollToContact={() => scrollToId("ecom-contact")}
        />
      </main>
    </div>
  );
}
