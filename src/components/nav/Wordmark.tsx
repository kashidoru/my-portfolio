"use client";

import Link from "next/link";
import { useMode } from "@/context/ModeContext";
import { personalInfo } from "@/data/projects";

export function Wordmark() {
  const { mode } = useMode();

  const getStyles = () => {
    switch (mode) {
      case "advertising":
        return {
          fontSize: "24px",
          fontWeight: 900,
          textTransform: "uppercase" as const,
          letterSpacing: "-0.02em",
        };
      case "corporate":
        return {
          fontSize: "18px",
          fontWeight: 600,
        };
      case "public":
        return {
          fontSize: "18px",
          fontWeight: 700,
        };
      default: // brand
        return {
          fontSize: "20px",
          fontWeight: 700,
        };
    }
  };

  const styles = getStyles();

  return (
    <Link
      href="/"
      className="whitespace-nowrap hover:opacity-70 transition-opacity"
      style={{
        fontFamily: "var(--font-display)",
        color: mode === "advertising" ? "#FFFFFF" : "var(--color-text)",
        textDecoration: "none",
        ...styles,
      }}
    >
      {personalInfo.name}
    </Link>
  );
}
