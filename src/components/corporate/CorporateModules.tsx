"use client";

import { useMemo } from "react";

type CorporateModuleId =
  | "overview"
  | "projects"
  | "architecture"
  | "api"
  | "database"
  | "deliverables"
  | "about"
  | "contact";

type ModuleStat = {
  label: string;
  value: string;
  tone: "blue" | "emerald" | "slate";
};

type OverviewCard = {
  title: string;
  body: string;
  ctaLabel: string;
  target: CorporateModuleId;
};

class CorporateModulesModel {
  public getModuleTitle(id: CorporateModuleId): string {
    const map: Record<CorporateModuleId, string> = {
      overview: "Overview",
      deliverables: "Governance Toolkit",
      projects: "Projects",
      architecture: "Architecture",
      api: "API Reference",
      database: "Database Schema",
      about: "About",
      contact: "Contact",
    };
    return map[id];
  }

  public getOverviewIntro(): { title: string; subtitle: string } {
    return {
      title: "Systems Portfolio — Corporate View",
      subtitle:
        "Navigate modules like an internal dashboard. Each module is a standalone page with its own purpose and artifacts.",
    };
  }

  public getOverviewStats(): ModuleStat[] {
    return [
      { label: "Analyst artifacts", value: "4 tabs", tone: "blue" },
      { label: "Systems covered", value: "2", tone: "slate" },
      { label: "Traceability", value: "Requirements → Feature", tone: "emerald" },
    ];
  }

  public getOverviewCards(): OverviewCard[] {
    return [
      {
        title: "Governance Toolkit",
        body:
          "Role Access Matrix, Requirements Traceability, Status Flow, and Accessibility & Compliance — packaged like an internal governance module.",
        ctaLabel: "Open deliverables",
        target: "deliverables",
      },
      {
        title: "Projects",
        body:
          "Case studies framed as systems: problem, requirements, constraints, decisions, and outcomes.",
        ctaLabel: "View projects",
        target: "projects",
      },
      {
        title: "Architecture",
        body:
          "How I structure systems and why: layers, boundaries, and trade-offs.",
        ctaLabel: "Open architecture",
        target: "architecture",
      },
      {
        title: "API & Database",
        body:
          "Reference-style documentation and schema modeling principles.",
        ctaLabel: "Open API module",
        target: "api",
      },
    ];
  }

  public getArchitectureContent(): {
    title: string;
    items: { k: string; v: string }[];
  } {
    return {
      title: "Architecture Snapshot",
      items: [
        {
          k: "Separation of concerns",
          v: "UI, business rules, and data access are treated as separate responsibilities.",
        },
        {
          k: "Role-first design",
          v: "Permissions and workflows are mapped before UI screens to prevent missing stakeholder paths.",
        },
        {
          k: "State modeling",
          v: "Statuses are explicit enums with allowed transitions — not ad-hoc strings.",
        },
        {
          k: "Auditability",
          v: "Key actions should be explainable: who did what, when, and why.",
        },
      ],
    };
  }

  public getApiContent(): {
    title: string;
    rows: { method: string; path: string; purpose: string }[];
  } {
    return {
      title: "API Reference (Sample)",
      rows: [
        {
          method: "GET",
          path: "/api/roles",
          purpose: "List roles used by the access matrix",
        },
        {
          method: "GET",
          path: "/api/requirements",
          purpose: "Requirements list for traceability",
        },
        {
          method: "GET",
          path: "/api/status/transitions",
          purpose: "Allowed state transitions for the visualizer",
        },
        {
          method: "POST",
          path: "/api/audit",
          purpose: "Record user actions for compliance reporting",
        },
      ],
    };
  }

  public getDatabaseContent(): {
    title: string;
    rows: { table: string; purpose: string }[];
  } {
    return {
      title: "Database Schema (Conceptual)",
      rows: [
        { table: "users", purpose: "Accounts; stores role assignment" },
        { table: "roles", purpose: "RBAC roles used in access matrix" },
        { table: "requirements", purpose: "Canonical requirement records" },
        {
          table: "traceability_links",
          purpose: "Maps requirement → feature → status",
        },
        { table: "audit_events", purpose: "Immutable action log for compliance" },
      ],
    };
  }
}

function ToneBadge({ stat }: { stat: ModuleStat }) {
  const colors =
    stat.tone === "blue"
      ? { bg: "#eff6ff", fg: "#1d4ed8" }
      : stat.tone === "emerald"
        ? { bg: "#f0fdf4", fg: "#166534" }
        : { bg: "#f1f5f9", fg: "#475569" };

  return (
    <div
      className="px-3 py-2 rounded-md border"
      style={{
        background: colors.bg,
        color: colors.fg,
        borderColor: "#e2e8f0",
        minWidth: "160px",
      }}
    >
      <div className="text-[10px] font-semibold uppercase tracking-wide">
        {stat.label}
      </div>
      <div className="text-sm font-bold" style={{ marginTop: "2px" }}>
        {stat.value}
      </div>
    </div>
  );
}

function ModuleShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="bg-white border rounded-md overflow-hidden"
      style={{ borderColor: "#e2e8f0" }}
    >
      <div
        className="px-4 py-3 border-b"
        style={{ borderColor: "#e2e8f0" }}
      >
        <div className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
          {title}
        </div>
        {subtitle ? (
          <div
            className="text-[11px]"
            style={{ color: "#64748b", marginTop: "4px", lineHeight: 1.5 }}
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function CorporateOverviewModule({
  onNavigate,
}: {
  onNavigate: (id: CorporateModuleId) => void;
}) {
  const model = useMemo(() => new CorporateModulesModel(), []);
  const intro = useMemo(() => model.getOverviewIntro(), [model]);
  const stats = useMemo(() => model.getOverviewStats(), [model]);
  const cards = useMemo(() => model.getOverviewCards(), [model]);

  return (
    <ModuleShell title={intro.title} subtitle={intro.subtitle}>
      <div className="flex flex-wrap gap-3">
        {stats.map((s) => (
          <ToneBadge key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4" style={{ marginTop: "16px" }}>
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-md border p-4"
            style={{ borderColor: "#e2e8f0", background: "#f8fafc" }}
          >
            <div className="text-sm font-semibold" style={{ color: "#0f172a" }}>
              {c.title}
            </div>
            <div
              className="text-xs"
              style={{ color: "#475569", lineHeight: 1.6, marginTop: "6px" }}
            >
              {c.body}
            </div>
            <button
              onClick={() => onNavigate(c.target)}
              className="mt-3 px-3 py-2 rounded-md text-xs font-semibold"
              style={{ background: "#1d4ed8", color: "#fff" }}
            >
              {c.ctaLabel}
            </button>
          </div>
        ))}
      </div>
    </ModuleShell>
  );
}

export function CorporateArchitectureModule() {
  const model = useMemo(() => new CorporateModulesModel(), []);
  const content = useMemo(() => model.getArchitectureContent(), [model]);

  return (
    <ModuleShell
      title={content.title}
      subtitle="High-level design principles used across the showcased systems."
    >
      <div className="grid md:grid-cols-2 gap-3">
        {content.items.map((i) => (
          <div
            key={i.k}
            className="rounded-md border p-4"
            style={{ borderColor: "#e2e8f0", background: "#ffffff" }}
          >
            <div className="text-xs font-semibold" style={{ color: "#0f172a" }}>
              {i.k}
            </div>
            <div
              className="text-xs"
              style={{ color: "#475569", lineHeight: 1.6, marginTop: "6px" }}
            >
              {i.v}
            </div>
          </div>
        ))}
      </div>
    </ModuleShell>
  );
}

export function CorporateApiModule() {
  const model = useMemo(() => new CorporateModulesModel(), []);
  const content = useMemo(() => model.getApiContent(), [model]);

  return (
    <ModuleShell
      title={content.title}
      subtitle="Representative endpoints showing how artifacts map to implementation."
    >
      <div className="overflow-auto">
        <table className="w-full" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {[
                { label: "Method", w: 90 },
                { label: "Path", w: 220 },
                { label: "Purpose", w: 420 },
              ].map((h) => (
                <th
                  key={h.label}
                  className="text-left"
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "8px 12px",
                    background: "#f0f2f5",
                    borderBottom: "2px solid #e2e8f0",
                    color: "#475569",
                    width: h.w,
                  }}
                >
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.rows.map((r) => (
              <tr key={`${r.method}-${r.path}`}>
                <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>
                  <span
                    className="inline-flex px-2 py-1 rounded text-[10px] font-bold"
                    style={{ background: "#eff6ff", color: "#1d4ed8" }}
                  >
                    {r.method}
                  </span>
                </td>
                <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-ibm-mono)",
                      fontSize: "11px",
                      color: "#0f172a",
                    }}
                  >
                    {r.path}
                  </div>
                </td>
                <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>
                  <div style={{ color: "#475569", lineHeight: 1.6, fontSize: "12px" }}>
                    {r.purpose}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModuleShell>
  );
}

export function CorporateDatabaseModule() {
  const model = useMemo(() => new CorporateModulesModel(), []);
  const content = useMemo(() => model.getDatabaseContent(), [model]);

  return (
    <ModuleShell
      title={content.title}
      subtitle="Conceptual tables used to explain data boundaries and auditability."
    >
      <div className="overflow-auto">
        <table className="w-full" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {[
                { label: "Table", w: 240 },
                { label: "Purpose", w: 520 },
              ].map((h) => (
                <th
                  key={h.label}
                  className="text-left"
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "8px 12px",
                    background: "#f0f2f5",
                    borderBottom: "2px solid #e2e8f0",
                    color: "#475569",
                    width: h.w,
                  }}
                >
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.rows.map((r) => (
              <tr key={r.table}>
                <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-ibm-mono)",
                      fontSize: "11px",
                      color: "#0f172a",
                      fontWeight: 600,
                    }}
                  >
                    {r.table}
                  </div>
                </td>
                <td style={{ padding: "12px", borderBottom: "1px solid #e2e8f0" }}>
                  <div style={{ color: "#475569", lineHeight: 1.6, fontSize: "12px" }}>
                    {r.purpose}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModuleShell>
  );
}
