"use client";

import { useMode } from "@/context/ModeContext";
import { ProjectGrid } from "@/components/cards/ProjectGrid";
import { BrandDecisionLog } from "@/components/brand/BrandDecisionLog";
import { BrandHowIThink } from "@/components/brand/BrandHowIThink";

export function Work() {
  const { mode } = useMode();
  const isBrand = mode === "brand";

  return (
    <>
      {isBrand && <BrandHowIThink />}

      <section
        id="work"
        className={isBrand ? "border-b border-[#d8d3c8] bg-[#f5f2ec]" : "section"}
        style={{ backgroundColor: isBrand ? "#f5f2ec" : "var(--color-bg)" }}
      >
        <div
          className={
            isBrand ? "mx-auto max-w-6xl px-6 md:px-12 py-14 md:py-16" : "container"
          }
        >
          <div className="flex items-baseline justify-between mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold tracking-tight"
              style={{
                fontFamily: isBrand
                  ? "var(--font-playfair)"
                  : "var(--font-display)",
                color: isBrand ? "#1a1916" : "var(--color-text)",
              }}
            >
              Selected Work
            </h2>
            <span
              className="text-xs font-mono"
              style={{ color: isBrand ? "#8a837a" : "var(--color-text-muted)" }}
            >
              Featured builds
            </span>
          </div>

          <ProjectGrid />
        </div>

        {isBrand && <BrandDecisionLog />}
      </section>
    </>
  );
}
