"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { ProjectGrid } from "@/components/cards/ProjectGrid";
import { TechnicalDecisionsPanel } from "@/components/corporate/TechnicalDecisions";
import { TechnicalFootnotes } from "@/components/brand/TechnicalFootnotes";

export function Work() {
  const { config, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isCorporate = mode === "corporate";
  const isBrand = mode === "brand";

  return (
    <section
      id="work"
      className={isBrand ? "py-16 px-6" : "section"}
      style={{ backgroundColor: isBrand ? "#faf7f2" : "var(--color-bg)" }}
    >
      <div className={isBrand ? "max-w-full mx-auto" : "container"}>
        <SpringBox layoutId="workHeading" stagger="sectionHeadings">
          {isBrand ? (
            <h2
              className="text-[11px] uppercase tracking-[0.18em] mb-12"
              style={{
                fontFamily: "var(--font-dm-sans)",
                color: "#c0622f",
                fontWeight: 600,
              }}
            >
              Selected Work
            </h2>
          ) : (
            <motion.h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isAdvertising ? "48px" : "32px",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "48px",
                textTransform: isAdvertising ? "uppercase" : "none",
                letterSpacing: isAdvertising ? "-0.02em" : "0",
              }}
            >
              Selected Work
            </motion.h2>
          )}
        </SpringBox>

        <ProjectGrid />

        {/* Technical Footnotes - only in Brand mode */}
        {isBrand && <TechnicalFootnotes />}

        {/* Technical Decisions panel - only in Corporate mode */}
        {isCorporate && (
          <div className="mt-12">
            <TechnicalDecisionsPanel />
          </div>
        )}
      </div>
    </section>
  );
}
