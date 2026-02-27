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
      className="section"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="container">
        <SpringBox layoutId="workHeading" stagger="sectionHeadings">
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
            {isBrand ? "Selected Work" : "Selected Work"}
          </motion.h2>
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
