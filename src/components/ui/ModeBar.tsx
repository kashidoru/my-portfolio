"use client";

import { useMode } from "@/context/ModeContext";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Mode } from "@/types";
import { ArrowLeft } from "lucide-react";

interface ModeBarTheme {
  barBg: string;
  barBorder: string;
  backColor: string;
  backHoverColor: string;
  pillContainerBg: string;
  pillContainerBorder?: string;
  activeBg: string;
  activeText: string;
  inactiveText: string;
  inactiveHoverText: string;
  fontFamily?: string;
  height?: string;
  fixed?: boolean;
}

const MODE_OPTIONS: { id: Mode; label: string }[] = [
  { id: "brand", label: "Brand" },
  { id: "advertising", label: "Advertising" },
  { id: "corporate", label: "Corporate" },
  { id: "ecommerce", label: "E-commerce" },
];

/**
 * Shared top utility bar across all UI modes for returning to portfolio or switching modes.
 */
export function ModeBar({
  theme,
  leftSlot,
  rightSlot,
}: {
  theme: ModeBarTheme;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}) {
  const { mode, setModeWithTransition } = useMode();

  return (
    <div
      className={theme.fixed ? "fixed top-0 left-0 right-0 z-50" : undefined}
      style={{
        height: theme.height ?? "44px",
        background: theme.barBg,
        borderBottom: `1px solid ${theme.barBorder}`,
        padding: "0 clamp(16px, 4vw, 48px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        fontFamily: theme.fontFamily,
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <TransitionLink
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium no-underline whitespace-nowrap transition-colors"
          style={{ color: theme.backColor }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.backHoverColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = theme.backColor;
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Main Portfolio</span>
          <span className="sm:hidden">Portfolio</span>
        </TransitionLink>
        {leftSlot}
      </div>

      <div
        className="flex items-center gap-1 p-0.5 rounded-md overflow-x-auto"
        style={{
          background: theme.pillContainerBg,
          border: theme.pillContainerBorder
            ? `1px solid ${theme.pillContainerBorder}`
            : undefined,
        }}
        role="tablist"
        aria-label="UI modes"
      >
        {MODE_OPTIONS.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-mode-btn
              data-mode={m.id}
              onClick={() => void setModeWithTransition(m.id)}
              className="px-2.5 sm:px-3.5 py-1 text-[11px] font-semibold rounded transition-all cursor-pointer whitespace-nowrap border-0"
              style={{
                background: active ? theme.activeBg : "transparent",
                color: active ? theme.activeText : theme.inactiveText,
              }}
              onMouseEnter={(e) => {
                if (!active) e.currentTarget.style.color = theme.inactiveHoverText;
              }}
              onMouseLeave={(e) => {
                if (!active) e.currentTarget.style.color = theme.inactiveText;
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {rightSlot ? <div className="hidden lg:flex items-center gap-2">{rightSlot}</div> : null}
    </div>
  );
}
