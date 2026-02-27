"use client";

import { useMode } from "@/context/ModeContext";

const navItems = ["Work", "About", "Process", "Contact"];

export function NavLinks() {
  const { mode } = useMode();

  const getStyles = () => {
    switch (mode) {
      case "advertising":
        return {
          textTransform: "uppercase" as const,
          fontWeight: 700,
          letterSpacing: "0.02em",
          fontSize: "14px",
          color: "#FFFFFF",
        };
      case "corporate":
        return {
          fontWeight: 500,
          fontSize: "15px",
        };
      case "public":
        return {
          fontWeight: 400,
          fontSize: "16px",
        };
      default: // brand
        return {
          fontWeight: 500,
          fontSize: "15px",
        };
    }
  };

  const styles = getStyles();

  return (
    <nav className="flex items-center gap-6" aria-label="Main navigation">
      {navItems.map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="hover:opacity-70 transition-opacity"
          style={{
            fontFamily: "var(--font-ui)",
            color:
              mode === "advertising"
                ? "#FFFFFF"
                : styles.color || "var(--color-text)",
            textDecoration: "none",
            ...styles,
          }}
        >
          {item}
        </a>
      ))}
    </nav>
  );
}
