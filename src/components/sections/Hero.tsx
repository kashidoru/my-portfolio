"use client";

import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading, MorphText } from "@/components/motion/MorphText";
import { Button } from "@/components/ui/Button";
import { AdvertisingPage } from "@/components/advertising/AdvertisingLayout";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  const { config, layout, mode } = useMode();

  if (mode === "brand") {
    const contact = developerProfile.getContact();
    const stack = portfolioCatalog.getStackGroups();

    return (
      <section
        id="hero"
        className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#d8d3c8] bg-[#f5f2ec]"
      >
        {/* Left Editorial Column */}
        <div className="px-6 py-14 md:px-14 md:py-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#d8d3c8]">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#c0622f] mb-6">
              <span className="text-[#b5b0a8]">01</span>
              {developerProfile.getSubtitle()}
            </div>

            <h1
              className="text-4xl sm:text-5xl xl:text-6xl leading-[1.03] tracking-tight text-[#1a1916] mb-6 font-bold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Clean interfaces,
              <em className="block italic font-normal text-[#c0622f]">
                built to ship.
              </em>
            </h1>

            <p className="text-sm md:text-base text-[#5a544f] leading-relaxed max-w-md mb-8">
              {developerProfile.getBio()}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-[#1a1916] px-6 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#f5f2ec] no-underline hover:bg-[#2f2d28] transition-colors"
              >
                See the work
              </a>
              <a
                href="#decisions"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.08em] text-[#6b6560] no-underline hover:text-[#1a1916] transition-colors"
              >
                Key choices <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-[#e2ddd2] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#8a837a]">
            <span>{contact.location}</span>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#6b6560] hover:text-[#1a1916] no-underline"
            >
              GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Right Principles Column */}
        <div className="bg-[#ede9e0] px-6 py-12 md:px-14 md:py-20 flex flex-col justify-center">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8a837a] mb-5">
            How I build web products
          </div>

          <div className="grid gap-2.5">
            {stack.map((item) => (
              <div
                key={item.id}
                className="bg-[#f5f2ec] border border-[#d8d3c8] px-5 py-4 grid grid-cols-[32px_1fr] gap-3 items-start"
              >
                <span
                  className="text-xl font-bold text-[#c9c2b5] leading-none"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.num}
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#1a1916] mb-1">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#6b6560] leading-relaxed">
                    {item.summary}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 inline-flex w-fit items-center gap-2 border border-[#d8d3c8] bg-[#f5f2ec] px-3.5 py-2 text-[11px] text-[#5a544f]">
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            {contact.availability}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "advertising") {
    return <AdvertisingPage />;
  }

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="flex flex-col items-start text-left">
          <SpringBox layoutId="heroHeading" stagger="heroHeading">
            <MorphHeading
              as="h1"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "20px",
                fontSize: layout.heroSize === "medium" ? "40px" : "56px",
              }}
            >
              {config.microcopy.heroTagline}
            </MorphHeading>
          </SpringBox>

          <SpringBox layoutId="heroSub" stagger="heroSub">
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-body)",
                color: "var(--color-text-muted)",
                maxWidth: "500px",
                marginBottom: "28px",
              }}
            >
              {developerProfile.getRole()} · Next.js, React, and TypeScript
            </p>
          </SpringBox>

          <SpringBox layoutId="heroCta" stagger="heroCta">
            <Button href="#work">
              <MorphText value={config.microcopy.ctaLabel} />
            </Button>
          </SpringBox>
        </div>
      </div>
    </section>
  );
}
