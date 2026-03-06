"use client";

import { useMemo, useState } from "react";
import { useMode } from "@/context/ModeContext";
import { Mode } from "@/types";
import { EcommerceShowcase } from "@/components/ecommerce/EcommerceShowcase";

export function StorefrontLayout() {
  const { mode, setModeWithTransition } = useMode();

  const [query, setQuery] = useState("");
  const [activeTopTab, setActiveTopTab] = useState<
    "projects" | "deliverables" | "architecture" | "case_studies" | "about"
  >("projects");

  const modeLabel = useMemo(() => {
    if (mode === "brand") return "Brand";
    if (mode === "advertising") return "Advertising";
    if (mode === "corporate") return "Corporate";
    return "E-commerce";
  }, [mode]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const modeOptions: { id: Mode; label: string }[] = [
    { id: "brand", label: "Brand" },
    { id: "advertising", label: "Advertising" },
    { id: "corporate", label: "Corporate" },
    { id: "ecommerce", label: "E-commerce" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#f4f5f0",
        color: "#0f0f0e",
        fontFamily: "var(--font-atkinson)",
      }}
    >
      <div
        style={{
          background: "#0a0a09",
          padding: "0 40px",
          height: "42px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #252522",
        }}
      >
        <a
          href="/"
          style={{
            fontSize: "12px",
            fontWeight: 500,
            color: "#7d8478",
            letterSpacing: "0.04em",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f4f5f0")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#7d8478")}
        >
          ← Back to main portfolio
        </a>
        <div
          style={{
            display: "flex",
            gap: "3px",
            padding: "3px",
            background: "#141412",
            borderRadius: "6px",
            border: "1px solid #252522",
          }}
        >
          {modeOptions.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                data-mode-btn
                data-mode={m.id}
                onClick={() => setModeWithTransition(m.id)}
                style={{
                  padding: "6px 14px",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  border: "none",
                  background: active ? "#00e5a0" : "transparent",
                  color: active ? "#0a0a09" : "#7d8478",
                  cursor: "pointer",
                  borderRadius: "4px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = "#f4f5f0";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = "#7d8478";
                }}
                aria-current={active ? "page" : undefined}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          background: "#111410",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          height: "60px",
          gap: "32px",
          borderBottom: "1px solid #1e201a",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            fontSize: "15px",
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          Analyst<span style={{ color: "#00e5a0" }}>.</span>Store
        </div>

        <div
          style={{
            flex: 1,
            maxWidth: "480px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#1e201a",
            border: "1px solid #2a2d24",
            padding: "0 14px",
            height: "36px",
          }}
        >
          <span style={{ color: "#3d4038", fontSize: "14px" }}>⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, deliverables, skills…"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "13px",
              color: "#aaa",
              width: "100%",
            }}
          />
        </div>

        <div style={{ display: "flex", marginLeft: "auto" }}>
          {(
            [
              ["projects", "Projects"],
              ["deliverables", "Deliverables"],
              ["architecture", "Architecture"],
              ["case_studies", "Case Studies"],
              ["about", "About"],
            ] as const
          ).map(([id, label]) => {
            const active = activeTopTab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTopTab(id);
                  if (id === "about") scrollToId("ecom-contact");
                  if (id === "deliverables") scrollToId("ecom-deliverables");
                  if (id === "projects") scrollToId("ecom-projects");
                }}
                style={{
                  padding: "0 16px",
                  height: "60px",
                  display: "flex",
                  alignItems: "center",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: active ? "#00e5a0" : "#555750",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  borderBottom: active
                    ? "2px solid #00e5a0"
                    : "2px solid transparent",
                  background: "transparent",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <a
            href="https://github.com/kashidoru"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "7px 16px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              border: "1px solid #2a2d24",
              background: "transparent",
              color: "#555750",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            ⌥ GitHub
          </a>
          <button
            onClick={() => scrollToId("ecom-contact")}
            style={{
              padding: "7px 16px",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              border: "none",
              background: "#00e5a0",
              color: "#0a0a09",
              cursor: "pointer",
            }}
          >
            Hire Me
          </button>
        </div>
      </div>

      <main id="main-content">
        <EcommerceShowcase
          initialQuery={query}
          onQueryChange={setQuery}
          onScrollToProjects={() => scrollToId("ecom-projects")}
          onScrollToContact={() => scrollToId("ecom-contact")}
          modeLabel={modeLabel}
        />
      </main>
    </div>
  );
}
