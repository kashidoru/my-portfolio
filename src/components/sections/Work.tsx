"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { ProjectGrid } from "@/components/cards/ProjectGrid";
import { TechnicalDecisionsPanel } from "@/components/corporate/TechnicalDecisions";
import { BrandDecisionLog } from "@/components/brand/BrandDecisionLog";
import { BrandHowIThink } from "@/components/brand/BrandHowIThink";

export function Work() {
  const { config, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isCorporate = mode === "corporate";
  const isBrand = mode === "brand";

  return (
    <>
      {isBrand && <BrandHowIThink />}

      <section
        id="work"
        className={isBrand ? "" : "section"}
        style={{ backgroundColor: isBrand ? "#f5f2ec" : "var(--color-bg)" }}
      >
        <div className={isBrand ? "" : "container"}>
          {isBrand ? (
            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "clamp(28px,4vw,48px) clamp(32px,5vw,64px) 0",
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(28px,3.5vw,40px)",
                  letterSpacing: "-0.02em",
                  color: "#1a1916",
                  fontWeight: 700,
                }}
              >
                Selected Work
              </h2>
              <span
                style={{
                  fontSize: "12px",
                  color: "#b5b0a8",
                  letterSpacing: "0.08em",
                }}
              >
                02 projects
              </span>
            </div>
          ) : (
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
                Selected Work
              </motion.h2>
            </SpringBox>
          )}

          {isBrand ? (
            <div
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "0 clamp(32px,5vw,64px)",
              }}
            >
              <div
                style={{
                  marginTop: "16px",
                  border: "1px solid #d8d3c8",
                  background: "#d8d3c8",
                }}
              >
                <ProjectGrid />
              </div>
            </div>
          ) : (
            <ProjectGrid />
          )}

          {isBrand && <BrandDecisionLog />}

          {/* Technical Decisions panel - only in Corporate mode */}
          {isCorporate && (
            <div className="mt-12">
              <TechnicalDecisionsPanel />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
