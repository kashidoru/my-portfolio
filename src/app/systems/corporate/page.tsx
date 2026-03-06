"use client";

import Link from "next/link";

type StatCard = {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
};

type ModuleCard = {
  title: string;
  desc: string;
  cta: string;
  href: string;
};

class CorporateOverviewPageModel {
  public getHeader(): { title: string; subtitle: string } {
    return {
      title: "Systems Portfolio — Corporate View",
      subtitle:
        "Navigate modules like an internal dashboard. Each module is a standalone page with its own purpose and artifacts.",
    };
  }

  public getStats(): StatCard[] {
    return [
      {
        label: "DFDs Produced",
        value: "29",
        sub: "Context · L0 · L1",
        accent: true,
      },
      { label: "User Roles Mapped", value: "7", sub: "Across 2 systems" },
      { label: "Workflow States", value: "19", sub: "Explicitly modeled" },
      { label: "DB Models", value: "18", sub: "Normalized schema" },
      { label: "Systems", value: "2", sub: "Analyzed & deployed" },
    ];
  }

  public getModules(): ModuleCard[] {
    return [
      {
        title: "Governance Toolkit",
        desc: "Role Access Matrix, Requirements Traceability, Status Flow, and DFD artifacts — packaged as analyst deliverables.",
        cta: "Open deliverables →",
        href: "/systems/corporate/governance",
      },
      {
        title: "Projects",
        desc: "Case studies framed as systems: problem, requirements, analyst deliverables, decisions, and outcomes.",
        cta: "View projects →",
        href: "/systems/corporate/projects",
      },
      {
        title: "Architecture",
        desc: "How I structure systems and why: layers, boundaries, trade-offs, and the reasoning behind each decision.",
        cta: "Open architecture →",
        href: "/systems/corporate/architecture",
      },
      {
        title: "API & Database",
        desc: "Reference-style API documentation, schema models, enum states, and data modeling principles.",
        cta: "Open API module →",
        href: "/systems/corporate/api-database",
      },
    ];
  }
}

function StatCardView({ card }: { card: StatCard }) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        padding: "16px 18px",
        borderRadius: "6px",
      }}
    >
      <div
        style={{
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "#94a3b8",
          marginBottom: "8px",
        }}
      >
        {card.label}
      </div>
      <div
        style={{
          fontSize: "28px",
          fontWeight: 700,
          color: card.accent ? "#2563eb" : "#0f172a",
          lineHeight: 1,
          marginBottom: "4px",
          fontFamily: "var(--font-ibm-mono)",
        }}
      >
        {card.value}
      </div>
      <div style={{ fontSize: "11px", color: "#94a3b8" }}>{card.sub}</div>
    </div>
  );
}

function ModuleCardView({ card }: { card: ModuleCard }) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "6px",
        padding: "20px",
        transition: "all 0.15s",
      }}
    >
      <div
        style={{
          fontSize: "14px",
          fontWeight: 600,
          color: "#0f172a",
          marginBottom: "6px",
        }}
      >
        {card.title}
      </div>
      <div
        style={{
          fontSize: "12px",
          color: "#475569",
          lineHeight: 1.6,
          marginBottom: "16px",
        }}
      >
        {card.desc}
      </div>
      <Link
        href={card.href}
        style={{
          display: "inline-block",
          fontSize: "12px",
          fontWeight: 600,
          background: "#2563eb",
          color: "#ffffff",
          padding: "7px 16px",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "background 0.15s",
          textDecoration: "none",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#1d4ed8";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#2563eb";
        }}
      >
        {card.cta}
      </Link>
    </div>
  );
}

export default function CorporateOverviewPage() {
  const model = new CorporateOverviewPageModel();
  const header = model.getHeader();
  const stats = model.getStats();
  const modules = model.getModules();

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <div style={{ fontSize: "20px", fontWeight: 600, color: "#0f172a" }}>
          {header.title}
        </div>
        <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
          {header.subtitle}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        {stats.map((s) => (
          <StatCardView key={s.label} card={s} />
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {modules.map((m) => (
          <ModuleCardView key={m.title} card={m} />
        ))}
      </div>
    </div>
  );
}
