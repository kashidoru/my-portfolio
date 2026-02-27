"use client";

import { motion, LayoutGroup } from "framer-motion";
import { Wordmark } from "./Wordmark";
import { NavLinks } from "./NavLinks";
import { ModeSwitcher } from "./ModeSwitcher";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";

function MetricsToggle() {
  const { showMetrics, setShowMetrics } = useMode();
  return (
    <button
      onClick={() => setShowMetrics(!showMetrics)}
      className="text-xs px-3 py-1.5 rounded-md border transition-all"
      style={{
        borderColor: "var(--color-text-muted)",
        backgroundColor: showMetrics ? "var(--color-primary)" : "transparent",
        color: showMetrics ? "var(--color-bg)" : "var(--color-text)",
      }}
    >
      {showMetrics ? "Hide metrics" : "View metrics"}
    </button>
  );
}

function ReadingModeToggle() {
  const { readingMode, setReadingMode } = useMode();
  return (
    <button
      onClick={() => setReadingMode(!readingMode)}
      className="text-xs px-3 py-1.5 rounded-md border transition-all"
      style={{
        borderColor: "var(--color-text-muted)",
        backgroundColor: readingMode ? "var(--color-primary)" : "transparent",
        color: readingMode ? "var(--color-bg)" : "var(--color-text)",
      }}
    >
      {readingMode ? "Standard view" : "Simplify layout"}
    </button>
  );
}

export function Nav() {
  const { layout, mode } = useMode();
  const isCorporate = mode === "corporate";
  const isPublic = mode === "public";

  return (
    <LayoutGroup>
      <motion.header
        layout
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor:
            mode === "advertising" ? "#000000" : "var(--color-bg)",
          borderBottom:
            mode === "corporate" ? "1px solid var(--color-text-muted)" : "none",
          boxShadow:
            mode === "corporate" ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
        }}
      >
        <div className="container">
          <div
            className="flex items-center h-16"
            style={{
              justifyContent:
                layout.navAlignment === "center"
                  ? "space-between"
                  : "space-between",
            }}
          >
            <SpringBox layoutId="wordmark" stagger="nav">
              <Wordmark />
            </SpringBox>

            <SpringBox
              layoutId="modeSwitcher"
              stagger="navLinks"
              className="hidden md:block"
            >
              <ModeSwitcher />
            </SpringBox>

            <SpringBox
              layoutId="navLinks"
              stagger="navLinks"
              className="hidden md:block"
            >
              <NavLinks />
            </SpringBox>

            {/* Mode-specific toggles */}
            {isCorporate && (
              <SpringBox
                layoutId="metricsToggle"
                stagger="navLinks"
                className="hidden md:block"
              >
                <MetricsToggle />
              </SpringBox>
            )}
            {isPublic && (
              <SpringBox
                layoutId="readingToggle"
                stagger="navLinks"
                className="hidden md:block"
              >
                <ReadingModeToggle />
              </SpringBox>
            )}

            {/* Mobile menu placeholder */}
            <div className="md:hidden">
              <ModeSwitcher />
            </div>
          </div>
        </div>
      </motion.header>
    </LayoutGroup>
  );
}
