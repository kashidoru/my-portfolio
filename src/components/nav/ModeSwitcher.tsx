"use client";

import { useMode } from "@/context/ModeContext";
import { Mode } from "@/types";

const modes: Mode[] = ["brand", "advertising", "corporate", "ecommerce"];

export function ModeSwitcher() {
  const { mode, setModeWithTransition } = useMode();

  return (
    <div
      className="flex items-center gap-1 p-1 rounded-md border"
      style={{
        borderColor: "var(--color-primary)",
        borderWidth: "1px",
        borderRadius: "var(--radius-button)",
      }}
      role="radiogroup"
      aria-label="Select design mode"
    >
      {modes.map((m) => {
        const isActive = mode === m;
        return (
          <button
            key={m}
            data-mode-btn
            data-mode={m}
            onClick={() => setModeWithTransition(m)}
            className="px-3 py-1.5 text-sm font-medium transition-all"
            style={{
              backgroundColor: isActive
                ? "var(--color-primary)"
                : "transparent",
              color: isActive
                ? "var(--color-bg)"
                : mode === "advertising"
                  ? "#FFFFFF"
                  : "var(--color-text)",
              borderRadius: "calc(var(--radius-button) - 2px)",
              textTransform: mode === "advertising" ? "uppercase" : "none",
              letterSpacing: mode === "advertising" ? "0.02em" : "0",
              opacity: isActive ? 1 : mode === "advertising" ? 0.7 : 1,
            }}
            role="radio"
            aria-checked={isActive}
            aria-label={`${m} mode`}
          >
            {m.charAt(0).toUpperCase() + m.slice(1)}
          </button>
        );
      })}
    </div>
  );
}
