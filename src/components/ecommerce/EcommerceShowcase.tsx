"use client";

import { useMemo, useState } from "react";
import { ArtifactModal } from "@/components/ecommerce/ArtifactModal";
import { StatusFlowVisualizer } from "@/components/ecommerce/StatusFlowVisualizer";
import { RoleAccessMatrix } from "@/components/ecommerce/RoleAccessMatrix";
import { RequirementsTraceabilityTable } from "@/components/ecommerce/RequirementsTraceabilityTable";

type DeliverableId = "ram" | "sfv" | "rt";

export type EcommerceShowcaseProps = {
  initialQuery: string;
  onQueryChange: (value: string) => void;
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
  modeLabel: string;
};

type FilterId = "all" | "inventory" | "reservation" | "workflow" | "gov";

type ProjectId = "kcmi" | "dress" | "gov" | "pattern";

type Project = {
  id: ProjectId;
  title: string;
  categoryLine: string;
  description: string;
  badge: { label: string; variant: "live" | "wip" | "feat" };
  tag: string;
  preview: { label: string; value: string; tone: "g" | "b" | "a" | "r" }[];
  metrics: { value: string; label: string }[];
  chips: string[];
  mapsTo: string;
  cta: { label: string; tone: "open" | "view" };
  tags: FilterId[];
};

class EcommerceShowcaseModel {
  public getFilters(): { id: FilterId; label: string }[] {
    return [
      { id: "all", label: "All" },
      { id: "inventory", label: "Inventory & Catalog" },
      { id: "reservation", label: "Reservation & Checkout" },
      { id: "workflow", label: "Order Workflows" },
      { id: "gov", label: "Government" },
    ];
  }

  public getProjects(): Project[] {
    return [
      {
        id: "kcmi",
        title: "KCMI Library Management System",
        categoryLine: "Inventory · Order Workflows · Role-based Access",
        description:
          "500+ items. 3 user roles. 19 explicit order states. A full inventory + reservation + checkout system — the same architecture e-commerce platforms use at scale, built for a real client in 6 weeks.",
        badge: { label: "Deployed", variant: "live" },
        tag: "KCMI · 2024",
        preview: [
          { label: "inventory.status", value: "AVAILABLE", tone: "g" },
          { label: "order.state", value: "BORROWED", tone: "b" },
          { label: "user.role", value: "LIBRARIAN", tone: "a" },
          { label: "models.total", value: "18", tone: "g" },
          { label: "states.defined", value: "19", tone: "g" },
        ],
        metrics: [
          { value: "18", label: "Models" },
          { value: "19", label: "States" },
          { value: "500+", label: "Items" },
          { value: "6wk", label: "Delivery" },
        ],
        chips: ["Next.js 14", "Prisma", "MySQL", "TypeScript", "React Native"],
        mapsTo: "Maps to: Inventory + Order management",
        cta: { label: "Open Case Study", tone: "open" },
        tags: ["inventory", "workflow"],
      },
      {
        id: "dress",
        title: "Dress Rental System",
        categoryLine: "Reservation · Checkout · Inventory",
        description:
          "Reservation-first checkout for rentals: availability checks, booking windows, and state transitions that prevent double-booking.",
        badge: { label: "In progress", variant: "wip" },
        tag: "Rental · 2025",
        preview: [
          { label: "availability", value: "LOCKED", tone: "a" },
          { label: "reservation", value: "PENDING", tone: "b" },
          { label: "payment", value: "HOLD", tone: "r" },
          { label: "models.total", value: "12", tone: "g" },
          { label: "states.defined", value: "9", tone: "g" },
        ],
        metrics: [
          { value: "12", label: "Models" },
          { value: "9", label: "States" },
          { value: "150+", label: "SKUs" },
          { value: "WIP", label: "Delivery" },
        ],
        chips: ["Next.js", "TypeScript", "Prisma"],
        mapsTo: "Maps to: Reservation + Checkout",
        cta: { label: "View Project", tone: "view" },
        tags: ["reservation", "inventory"],
      },
      {
        id: "gov",
        title: "Government Internship Systems",
        categoryLine: "Governance · Accessibility · Compliance",
        description:
          "Stakeholder-driven systems analysis and documentation for CHEDRO 12 — process mapping, roles, and compliance-first deliverables.",
        badge: { label: "Featured", variant: "feat" },
        tag: "CHEDRO 12",
        preview: [
          { label: "stakeholder", value: "APPROVED", tone: "g" },
          { label: "access.audit", value: "PASS", tone: "b" },
          { label: "risk.level", value: "MEDIUM", tone: "a" },
          { label: "artifacts", value: "RBAC", tone: "g" },
          { label: "evidence", value: "RTM", tone: "g" },
        ],
        metrics: [
          { value: "3", label: "Roles" },
          { value: "20+", label: "Docs" },
          { value: "A11y", label: "Focus" },
          { value: "6wk", label: "Delivery" },
        ],
        chips: ["Process Maps", "RBAC", "Accessibility"],
        mapsTo: "Maps to: Compliance + Governance",
        cta: { label: "Open Case Study", tone: "open" },
        tags: ["gov"],
      },
      {
        id: "pattern",
        title: "E-commerce Pattern Transfer",
        categoryLine: "Architecture · Pattern transfer · Domain analysis",
        description:
          "The same normalized architecture I built for libraries maps 1:1 to e-commerce. Different domain name — identical data patterns, identical state machines, identical access logic.",
        badge: { label: "Pattern", variant: "feat" },
        tag: "Architecture",
        preview: [
          { label: "BookCopy", value: "→ ProductSKU", tone: "g" },
          { label: "Borrow", value: "→ Cart", tone: "b" },
          { label: "BorrowStatus", value: "→ OrderStatus", tone: "a" },
        ],
        metrics: [
          { value: "4", label: "Patterns" },
          { value: "1:1", label: "Mapping" },
          { value: "19", label: "States" },
          { value: "Docs", label: "Ready" },
        ],
        chips: ["State Machines", "Data Modeling", "Access Control"],
        mapsTo: "Maps to: Full e-commerce architecture",
        cta: { label: "View Pattern Map", tone: "open" },
        tags: ["workflow", "inventory"],
      },
    ];
  }
}

function MiniPreviewRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "g" | "b" | "a" | "r";
}) {
  const color =
    tone === "g"
      ? "#00e5a0"
      : tone === "b"
        ? "#60a5fa"
        : tone === "a"
          ? "#fbbf24"
          : "#f87171";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "3px 0",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <span style={{ color: "rgba(255,255,255,0.3)" }}>{label}</span>
      <span style={{ color, fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function BridgeIcon({ name }: { name: "box" | "cart" | "refresh" | "device" }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  } as const;

  const stroke = "rgba(247,246,242,0.85)";
  const accent = "#00e5a0";

  if (name === "box") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M3 7l9 5 9-5"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 12v10" stroke={stroke} strokeWidth="1.6" />
      </svg>
    );
  }

  if (name === "cart") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M6 6h15l-2 8H7L6 6Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M6 6 5 3H2"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
          fill={stroke}
        />
      </svg>
    );
  }

  if (name === "refresh") {
    return (
      <svg {...common} aria-hidden="true">
        <path
          d="M20 6v6h-6"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M20 11a8 8 0 1 0 2 5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...common} aria-hidden="true">
      <path
        d="M7 2h10l1 3v14l-1 3H7l-1-3V5l1-3Z"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M9 6h6" stroke={accent} strokeWidth="1.6" />
      <path d="M9 18h6" stroke={stroke} strokeWidth="1.6" />
    </svg>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const imgBg =
    project.id === "kcmi"
      ? "linear-gradient(135deg, #0a1628 0%, #0f2040 50%, #0a1628 100%)"
      : project.id === "gov"
        ? "linear-gradient(135deg, #0a1a0f 0%, #0f2a1a 50%, #0a1a0f 100%)"
        : project.id === "dress"
          ? "linear-gradient(135deg, #1a0a28 0%, #2a0f40 50%, #1a0a28 100%)"
          : "linear-gradient(135deg, #1a1200 0%, #2a1e00 50%, #1a1200 100%)";

  const badgeStyle =
    project.badge.variant === "live"
      ? { background: "#00e5a0", color: "#0a0a09" }
      : project.badge.variant === "wip"
        ? { background: "#f59e0b", color: "#000" }
        : { background: "#fff", color: "#0a0a09" };

  const ctaStyle =
    project.cta.tone === "open"
      ? { background: "#00e5a0", color: "#0a0a09" }
      : { background: "#0f0f0e", color: "#ffffff" };

  return (
    <button
      onClick={onOpen}
      style={{
        background: "#ffffff",
        border: "1px solid #e8e9e4",
        borderRadius: "6px",
        overflow: "hidden",
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          height: project.id === "kcmi" ? "180px" : "140px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background: imgBg,
        }}
      >
        <div
          style={{
            width: "80%",
            maxWidth: "340px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "4px",
            padding: "12px",
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
          }}
        >
          {project.preview.map((r, idx) => (
            <MiniPreviewRow
              key={`${project.id}-${idx}`}
              label={r.label}
              value={r.value}
              tone={r.tone}
            />
          ))}
        </div>
        <span
          style={{
            position: "absolute",
            top: "10px",
            left: "10px",
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "3px 9px",
            ...badgeStyle,
          }}
        >
          {project.badge.label}
        </span>
        <span
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            color: "rgba(255,255,255,0.2)",
            background: "rgba(0,0,0,0.4)",
            padding: "2px 7px",
            borderRadius: "2px",
          }}
        >
          {project.tag}
        </span>
      </div>

      <div style={{ padding: "18px 20px" }}>
        <div
          style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#00c488",
            marginBottom: "6px",
          }}
        >
          {project.categoryLine}
        </div>
        <div
          style={{
            fontSize: project.id === "kcmi" ? "20px" : "16px",
            fontWeight: 800,
            color: "#0f0f0e",
            letterSpacing: "-0.02em",
            marginBottom: "6px",
            lineHeight: 1.2,
          }}
        >
          {project.title}
        </div>
        <div
          style={{
            fontSize: "12px",
            color: "#5c5f58",
            lineHeight: 1.65,
            marginBottom: "14px",
          }}
        >
          {project.description}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "1px",
            background: "#e8e9e4",
            border: "1px solid #e8e9e4",
            borderRadius: "3px",
            overflow: "hidden",
            marginBottom: "14px",
          }}
        >
          {project.metrics.map((m) => (
            <div
              key={`${project.id}-${m.label}`}
              style={{ background: "#f4f5f0", padding: "8px 4px" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "#0f0f0e",
                  lineHeight: 1,
                  textAlign: "center",
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontSize: "9px",
                  color: "#9a9d95",
                  marginTop: "2px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "5px",
            marginBottom: "16px",
          }}
        >
          {project.chips.map((c) => (
            <span
              key={`${project.id}-${c}`}
              style={{
                fontSize: "10px",
                padding: "3px 9px",
                border: "1px solid #e8e9e4",
                color: "#5c5f58",
                borderRadius: "2px",
              }}
            >
              {c}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "14px",
            borderTop: "1px solid #e8e9e4",
            gap: "12px",
          }}
        >
          <div style={{ fontSize: "11px", color: "#00e5a0", fontWeight: 600 }}>
            ↔ {project.mapsTo}
          </div>
          <span
            style={{
              padding: "8px 18px",
              border: "none",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              ...ctaStyle,
            }}
          >
            {project.cta.label}
          </span>
        </div>
      </div>
    </button>
  );
}

export function EcommerceShowcase({
  initialQuery,
  onQueryChange,
  onScrollToProjects,
  onScrollToContact,
}: EcommerceShowcaseProps) {
  const [openDeliverable, setOpenDeliverable] = useState<DeliverableId | null>(
    null,
  );
  const [filter, setFilter] = useState<FilterId>("all");
  const [sort, setSort] = useState<"featured" | "recent">("featured");

  const query = initialQuery;

  const model = useMemo(() => new EcommerceShowcaseModel(), []);
  const projects = useMemo(() => model.getProjects(), [model]);

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const filterOk = filter === "all" || p.tags.includes(filter);
      if (!filterOk) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.categoryLine} ${p.description} ${p.chips.join(
        " ",
      )} ${p.mapsTo}`.toLowerCase();
      return hay.includes(q);
    });

    if (sort === "recent") {
      const order: Record<ProjectId, number> = {
        pattern: 4,
        gov: 3,
        dress: 2,
        kcmi: 1,
      };
      return [...filtered].sort(
        (a, b) => (order[b.id] ?? 0) - (order[a.id] ?? 0),
      );
    }

    const featuredFirst: Record<ProjectId, number> = {
      kcmi: 10,
      dress: 5,
      gov: 4,
      pattern: 3,
    };
    return [...filtered].sort(
      (a, b) => (featuredFirst[b.id] ?? 0) - (featuredFirst[a.id] ?? 0),
    );
  }, [projects, query, filter, sort]);

  const resultsCount = visibleProjects.length;

  const handleFilterChange = (next: FilterId) => {
    setFilter(next);
  };

  const handleSortChange = (next: "featured" | "recent") => {
    setSort(next);
  };

  return (
    <section aria-label={`E-commerce mode showcase`}>
      <div
        style={{
          background: "#111410",
          display: "grid",
          gridTemplateColumns: "1fr 420px",
          minHeight: "440px",
          borderBottom: "2px solid #00e5a0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,229,160,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,160,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            padding: "56px 48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#00e5a0",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "999px",
                background: "#00e5a0",
              }}
            />
            Junior Systems Analyst · Open to work
          </div>

          <h1
            style={{
              fontSize: "clamp(40px, 4.5vw, 60px)",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: "6px",
            }}
          >
            I analyze systems
            <br />
            <span style={{ color: "#00e5a0", display: "block" }}>
              that sell.
            </span>
          </h1>

          <p
            style={{
              fontSize: "15px",
              color: "#8a8f85",
              lineHeight: 1.7,
              maxWidth: "460px",
              margin: "20px 0 36px",
            }}
          >
            Inventory flows, reservation workflows, order state machines — every
            e-commerce problem I&apos;ve seen, I&apos;ve already built. The
            domain name changes. The architecture doesn&apos;t.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={onScrollToProjects}
              style={{
                padding: "13px 28px",
                background: "#00e5a0",
                border: "none",
                fontSize: "13px",
                fontWeight: 800,
                color: "#0a0a09",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              View My Work
            </button>
            <button
              onClick={onScrollToContact}
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#6f736a",
                cursor: "pointer",
                background: "transparent",
                border: "1px solid #2a2d24",
                padding: "12px 20px",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              Download Resume
            </button>
          </div>

          <div style={{ display: "none" }}>
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="Search projects"
            />
          </div>
        </div>

        <div
          style={{
            background: "#131512",
            borderLeft: "1px solid #1e201a",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            gap: "1px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#3d4038",
              marginBottom: "16px",
            }}
          >
            Systems by the numbers
          </div>
          {["2", "18", "19", "6"].map((val, idx) => {
            const meta = [
              {
                unit: "systems",
                label: "Deployed to production",
                sub: "Real clients · Real constraints",
              },
              {
                unit: "models",
                label: "Database models built",
                sub: "Normalized · Type-safe · Documented",
              },
              {
                unit: "states",
                label: "Order status states modeled",
                sub: "No ambiguous transitions · State machine",
              },
              {
                unit: "weeks",
                label: "Fastest full delivery",
                sub: "Conception → stakeholder → deployed",
              },
            ][idx];
            return (
              <div
                key={meta.unit}
                style={{
                  background: "#1a1c18",
                  border: "1px solid #222420",
                  padding: "16px 18px",
                }}
              >
                <div
                  style={{
                    fontSize: "32px",
                    fontWeight: 800,
                    color: "#ffffff",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {val}
                  <span
                    style={{
                      fontSize: "14px",
                      color: "#00e5a0",
                      marginLeft: "4px",
                      fontWeight: 600,
                      fontFamily: "var(--font-atkinson)",
                    }}
                  >
                    {meta.unit}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#6b7066",
                    marginTop: "5px",
                  }}
                >
                  {meta.label}
                </div>
                <div
                  style={{
                    fontSize: "10px",
                    color: "#53584f",
                    marginTop: "2px",
                    fontStyle: "italic",
                  }}
                >
                  {meta.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e8e9e4",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "52px",
        }}
      >
        <div style={{ fontSize: "12px", color: "#9a9d95" }}>
          All Products <span style={{ color: "#e8e9e4" }}>/</span>{" "}
          <span style={{ color: "#0f0f0e", fontWeight: 500 }}>
            Systems Analyst Work
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          {model.getFilters().map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                onClick={() => handleFilterChange(id)}
                style={{
                  padding: "5px 14px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  borderRadius: "2px",
                  border: "1px solid #e8e9e4",
                  background: active ? "#0f0f0e" : "#ffffff",
                  color: active ? "#ffffff" : "#5c5f58",
                  letterSpacing: "0.03em",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <span
            style={{
              fontSize: "11px",
              color: "#9a9d95",
              letterSpacing: "0.04em",
            }}
          >
            Sort:
          </span>
          {(
            [
              ["featured", "Featured"],
              ["recent", "Recent"],
            ] as const
          ).map(([id, label]) => {
            const active = sort === id;
            return (
              <button
                key={id}
                onClick={() => handleSortChange(id)}
                style={{
                  padding: "4px 12px",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "pointer",
                  borderRadius: "2px",
                  border: "1px solid #e8e9e4",
                  background: active ? "#00e5a0" : "transparent",
                  color: active ? "#0a0a09" : "#5c5f58",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="ecom-projects"
        style={{
          display: "grid",
          gridTemplateColumns: "220px 1fr",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "28px 40px",
          gap: "28px",
        }}
      >
        <aside>
          <div
            style={{
              background: "#111410",
              borderRadius: "4px",
              padding: "16px",
              marginBottom: "28px",
              border: "1px solid #1e201a",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#00e5a0",
                marginBottom: "12px",
              }}
            >
              Domain Bridge
            </div>
            {[
              ["BookCopy model", "ProductSKU"],
              ["Borrow + return", "Cart + checkout"],
              ["19 borrow states", "OrderStatus enum"],
              ["Reservation queue", "Waitlist / backorder"],
            ].map(([l, r]) => (
              <div
                key={l}
                style={{
                  display: "flex",
                  gap: "8px",
                  paddingBottom: "10px",
                  marginBottom: "10px",
                  borderBottom: "1px solid #1e201a",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    color: "#555750",
                    flex: 1,
                    lineHeight: 1.4,
                  }}
                >
                  {l}
                </div>
                <div style={{ color: "#00e5a0", fontSize: "12px" }}>↔</div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#00e5a0",
                    flex: 1,
                    lineHeight: 1.4,
                    fontWeight: 600,
                  }}
                >
                  {r}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "28px" }}>
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9a9d95",
                marginBottom: "12px",
                paddingBottom: "8px",
                borderBottom: "1px solid #e8e9e4",
              }}
            >
              Categories
            </div>
            {[
              ["All Projects", 4],
              ["Inventory & Catalog", 1],
              ["Reservation & Checkout", 1],
              ["Order Workflows", 2],
              ["Government Systems", 1],
            ].map(([label, count]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 0",
                  fontSize: "13px",
                  color: "#5c5f58",
                }}
              >
                <span>{label}</span>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "1px 7px",
                    background: "#f4f5f0",
                    color: "#9a9d95",
                    borderRadius: "10px",
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "28px" }}>
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9a9d95",
                marginBottom: "12px",
                paddingBottom: "8px",
                borderBottom: "1px solid #e8e9e4",
              }}
            >
              Tech Stack
            </div>
            {[
              ["Next.js 14", 2],
              ["Prisma ORM", 2],
              ["MySQL", 1],
              ["PostgreSQL", 1],
              ["React Native", 1],
              ["Supabase", 1],
            ].map(([label, count]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 0",
                  fontSize: "13px",
                  color: "#5c5f58",
                }}
              >
                <span>{label}</span>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "1px 7px",
                    background: "#f4f5f0",
                    color: "#9a9d95",
                    borderRadius: "10px",
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>

          <div>
            <div
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#9a9d95",
                marginBottom: "12px",
                paddingBottom: "8px",
                borderBottom: "1px solid #e8e9e4",
              }}
            >
              Delivery
            </div>
            {[
              ["Under 8 weeks", 2],
              ["Deployed live", 2],
              ["Real client", 2],
            ].map(([label, count]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 0",
                  fontSize: "13px",
                  color: "#5c5f58",
                }}
              >
                <span>{label}</span>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "1px 7px",
                    background: "#f4f5f0",
                    color: "#9a9d95",
                    borderRadius: "10px",
                  }}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>
        </aside>

        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "18px",
            }}
          >
            <div
              style={{ fontSize: "14px", fontWeight: 700, color: "#0f0f0e" }}
            >
              All Projects
            </div>
            <div style={{ fontSize: "12px", color: "#9a9d95" }}>
              {resultsCount} results
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            {visibleProjects.map((p) => (
              <div
                key={p.id}
                style={{ gridColumn: p.id === "kcmi" ? "1 / -1" : undefined }}
              >
                <ProjectCard
                  project={p}
                  onOpen={() => {
                    if (p.id === "pattern") {
                      const el = document.getElementById("ecom-domain");
                      el?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                      return;
                    }
                    const el = document.getElementById("ecom-deliverables");
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        id="ecom-deliverables"
        style={{
          padding: "42px 40px",
          maxWidth: "1400px",
          margin: "0 auto",
          background: "#f4f5f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f0f0e" }}>
            Analyst Deliverables
          </div>
          <div style={{ fontSize: "12px", color: "#9a9d95" }}>
            Interactive artifacts — click to open
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
          }}
        >
          {[
            {
              id: "ram" as const,
              cat: "Access Control · RBAC",
              title: "Role Access Matrix",
              desc: "Every user role mapped to every page and action — designed before any UI was built.",
              tag: "RBAC · Permissions",
            },
            {
              id: "sfv" as const,
              cat: "Workflows · State machine",
              title: "Status Flow Visualizer",
              desc: "19 explicit order states with valid transitions and business rules.",
              tag: "Enums · Transitions",
            },
            {
              id: "rt" as const,
              cat: "Requirements · Traceability",
              title: "Requirements Traceability",
              desc: "Every feature traced back to a stakeholder problem. Gaps documented honestly.",
              tag: "Scope · Evidence",
            },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => setOpenDeliverable(d.id)}
              style={{
                background: "#ffffff",
                border: "1px solid #e8e9e4",
                borderRadius: "6px",
                overflow: "hidden",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  height: "100px",
                  background: "#111410",
                  display: "block",
                  marginTop: 0,
                  padding: "12px",
                  borderBottom: "1px solid #0a0a09",
                  borderTopLeftRadius: "6px",
                  borderTopRightRadius: "6px",
                }}
              />
              <div style={{ padding: "16px 18px" }}>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#00c488",
                    marginBottom: "5px",
                  }}
                >
                  {d.cat}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#0f0f0e",
                    marginBottom: "5px",
                  }}
                >
                  {d.title}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#5c5f58",
                    lineHeight: 1.6,
                    marginBottom: "12px",
                  }}
                >
                  {d.desc}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "10px",
                    borderTop: "1px solid #e8e9e4",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#9a9d95",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {d.tag}
                  </div>
                  <span
                    style={{
                      padding: "5px 14px",
                      background: "#0f0f0e",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#ffffff",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                    }}
                  >
                    Open →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div
        id="ecom-domain"
        style={{
          background: "#111410",
          padding: "56px 40px",
          borderTop: "1px solid #1e201a",
          borderBottom: "1px solid #1e201a",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "36px",
            }}
          >
            <div
              style={{
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#ffffff",
              }}
            >
              What I built{" "}
              <span style={{ color: "#00e5a0" }}>maps directly</span>
              <br />
              to what you need.
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#53584f",
                maxWidth: "360px",
                textAlign: "right",
                lineHeight: 1.7,
              }}
            >
              Every e-commerce platform is an inventory system, a reservation
              system, and an order-tracking system. I have built all three. The
              patterns transfer.
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "1px",
              background: "#1e201a",
              border: "1px solid #1e201a",
            }}
          >
            {[
              {
                icon: "box" as const,
                from: "my system",
                mine: "Library catalog",
                toLabel: "E-commerce equivalent",
                theirs: "Product catalog",
                body: "Same normalized structure. Items, variants, availability, status flags. My BookCopy model is your ProductSKU model — same fields, different domain name.",
              },
              {
                icon: "cart" as const,
                from: "my system",
                mine: "Borrow + reservation",
                toLabel: "E-commerce equivalent",
                theirs: "Cart + checkout",
                body: "Transaction creation, availability check, status update — identical flow. I’ve also built availability + calendar logic for reservation systems.",
              },
              {
                icon: "refresh" as const,
                from: "my system",
                mine: "19 BorrowStatus states",
                toLabel: "E-commerce equivalent",
                theirs: "OrderStatus enum",
                body: "PENDING → APPROVED → BORROWED → RETURNED. Explicit state machine. No illegal state changes enforced at the data layer.",
              },
              {
                icon: "device" as const,
                from: "my system",
                mine: "React Native + Web",
                toLabel: "E-commerce equivalent",
                theirs: "Mobile + web storefronts",
                body: "KCMI ships a React Native mobile app and a Next.js web system sharing the same API. One API serving two clients — standard e-commerce architecture.",
              },
            ].map((c) => (
              <div
                key={c.theirs}
                style={{ background: "#131512", padding: "24px 20px" }}
              >
                <div style={{ marginBottom: "12px" }}>
                  <BridgeIcon name={c.icon} />
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#3d4038",
                    marginBottom: "4px",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {c.from}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#888",
                    marginBottom: "10px",
                  }}
                >
                  {c.mine}
                </div>
                <div
                  style={{
                    color: "#00e5a0",
                    fontSize: "18px",
                    marginBottom: "10px",
                  }}
                >
                  ↓
                </div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#00e5a0",
                    marginBottom: "4px",
                  }}
                >
                  {c.toLabel}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#00e5a0",
                  }}
                >
                  {c.theirs}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#3d4038",
                    lineHeight: 1.6,
                    marginTop: "10px",
                  }}
                >
                  {c.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        id="ecom-contact"
        style={{
          background: "#111410",
          padding: "48px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #1e201a",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#00e5a0",
              marginBottom: "8px",
            }}
          >
            Ready to ship
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              lineHeight: 1.05,
            }}
          >
            Let&apos;s analyze
            <br />
            <span style={{ color: "#00e5a0" }}>something real.</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "10px",
          }}
        >
          <div style={{ fontSize: "16px", fontWeight: 700, color: "#00e5a0" }}>
            Jadelawrencea@gmail.com
          </div>
          <div style={{ display: "flex", gap: "16px" }}>
            {[
              ["GitHub", "https://github.com/kashidoru"],
              ["LinkedIn", "#"],
              ["Download Resume", "#"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={{
                  fontSize: "12px",
                  color: "#53584f",
                  textDecoration: "none",
                }}
              >
                {label} ↗
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("ecom-contact");
              el?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            style={{
              padding: "13px 28px",
              background: "#00e5a0",
              border: "none",
              fontSize: "13px",
              fontWeight: 800,
              color: "#0a0a09",
              cursor: "pointer",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Get in touch
          </button>
        </div>
      </div>

      <div
        style={{
          background: "#0a0a09",
          padding: "20px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #1a1c18",
        }}
      >
        <div style={{ fontSize: "11px", color: "#2a2c27" }}>
          © 2025 Jade Lawrence S. Arcenal · Junior Systems Analyst · Koronadal
          City, South Cotabato, PH
        </div>
        <button
          onClick={onScrollToContact}
          style={{
            fontSize: "11px",
            color: "#53584f",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          → Back to portfolio
        </button>
      </div>

      <ArtifactModal
        open={openDeliverable === "ram"}
        title="Role Access Matrix"
        onClose={() => setOpenDeliverable(null)}
      >
        <RoleAccessMatrix />
      </ArtifactModal>
      <ArtifactModal
        open={openDeliverable === "sfv"}
        title="Status Flow Visualizer"
        onClose={() => setOpenDeliverable(null)}
      >
        <StatusFlowVisualizer />
      </ArtifactModal>
      <ArtifactModal
        open={openDeliverable === "rt"}
        title="Requirements Traceability"
        onClose={() => setOpenDeliverable(null)}
      >
        <RequirementsTraceabilityTable />
      </ArtifactModal>

      <div style={{ display: "none" }}>{query}</div>
    </section>
  );
}
