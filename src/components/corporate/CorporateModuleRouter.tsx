"use client";

import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { CorporateOverviewModule } from "@/components/corporate/CorporateModules";
import { ProjectGrid } from "@/components/cards/ProjectGrid";

type CorporateModuleId =
  | "overview"
  | "projects"
  | "architecture"
  | "api"
  | "database"
  | "deliverables"
  | "about"
  | "contact";

interface CorporateModuleRouterProps {
  initialModule?: CorporateModuleId;
}

class CorporateModuleCatalog {
  public getDefaultModule(): CorporateModuleId {
    return "overview";
  }

  public parseHash(hash: string): CorporateModuleId | null {
    const raw = hash.startsWith("#") ? hash.slice(1) : hash;
    if (!raw) return null;

    const allowed: CorporateModuleId[] = [
      "overview",
      "projects",
      "architecture",
      "api",
      "database",
      "deliverables",
      "about",
      "contact",
    ];

    return allowed.includes(raw as CorporateModuleId)
      ? (raw as CorporateModuleId)
      : null;
  }

  public getHash(moduleId: CorporateModuleId): string {
    return `#${moduleId}`;
  }

  public getTitle(moduleId: CorporateModuleId): string {
    const map: Record<CorporateModuleId, string> = {
      overview: "Overview",
      projects: "Projects",
      architecture: "Architecture",
      api: "API Reference",
      database: "Database Schema",
      deliverables: "Analyst Deliverables",
      about: "About",
      contact: "Contact",
    };

    return map[moduleId];
  }
}

const AnalystDeliverables = lazy(() =>
  import("@/components/corporate/AnalystDeliverables").then((m) => ({
    default: m.AnalystDeliverables,
  })),
);

const CorporateArchitectureModuleLazy = lazy(() =>
  import("@/components/corporate/CorporateModules").then((m) => ({
    default: m.CorporateArchitectureModule,
  })),
);

const CorporateApiModuleLazy = lazy(() =>
  import("@/components/corporate/CorporateModules").then((m) => ({
    default: m.CorporateApiModule,
  })),
);

const CorporateDatabaseModuleLazy = lazy(() =>
  import("@/components/corporate/CorporateModules").then((m) => ({
    default: m.CorporateDatabaseModule,
  })),
);

function ModuleSkeleton({ title }: { title: string }) {
  return (
    <div
      className="bg-white border rounded-md"
      style={{ borderColor: "#e2e8f0" }}
    >
      <div className="px-4 py-3 border-b" style={{ borderColor: "#e2e8f0" }}>
        <div className="h-4 w-48 rounded" style={{ background: "#e2e8f0" }} />
      </div>
      <div className="p-4">
        <div className="text-xs font-semibold" style={{ color: "#94a3b8" }}>
          Loading: {title}
        </div>
        <div className="mt-4 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-4 rounded"
              style={{ background: "#f1f5f9" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PlaceholderModule({ title }: { title: string }) {
  return (
    <div
      className="bg-white border rounded-md"
      style={{ borderColor: "#e2e8f0" }}
    >
      <div className="px-4 py-3 border-b" style={{ borderColor: "#e2e8f0" }}>
        <div className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
          {title}
        </div>
      </div>
      <div className="p-4">
        <div className="text-xs" style={{ color: "#64748b", lineHeight: 1.7 }}>
          This module is not yet implemented.
        </div>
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
      <div className="px-4 py-3 border-b" style={{ borderColor: "#e2e8f0" }}>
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

function CorporateAboutModule() {
  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <div style={{ fontSize: "20px", fontWeight: 600, color: "#0f172a" }}>
          About
        </div>
        <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
          Junior Systems Analyst · Koronadal City, South Cotabato, Philippines
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: "20px",
        }}
      >
        <div
          className="bg-white border rounded-md"
          style={{ borderColor: "#e2e8f0", padding: "20px 24px" }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "#475569",
              lineHeight: 1.8,
              marginBottom: "14px",
            }}
          >
            I am a junior systems analyst based in Koronadal City, South
            Cotabato. I specialize in{" "}
            <strong style={{ color: "#0f172a", fontWeight: 500 }}>
              understanding what a system needs to do before it is built
            </strong>{" "}
            — mapping user roles, defining access logic, documenting
            requirements, and validating what gets delivered.
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#475569",
              lineHeight: 1.8,
              marginBottom: "14px",
            }}
          >
            I am technical enough to deploy a full-stack web application, review
            a database schema, and explain an API to someone who has never
            written code. I use AI tools deliberately — to accelerate work I
            understand, not to replace judgment I am still developing.
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#475569",
              lineHeight: 1.8,
              marginBottom: "14px",
            }}
          >
            I completed a government internship working on a real agency system
            under real constraints — no documentation, no codebase, just
            screenshots and a supervisor walkthrough. I figured out what was
            broken and rebuilt it from scratch.
          </p>

          <div
            style={{
              padding: "14px 16px",
              background: "#dbeafe",
              border: "1px solid #bfdbfe",
              borderRadius: "6px",
              marginTop: "8px",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#1d4ed8",
                marginBottom: "6px",
              }}
            >
              Currently Learning
            </div>
            <div
              style={{ fontSize: "12px", color: "#1d4ed8", lineHeight: 1.65 }}
            >
              Formal systems analysis methods — Use Case modeling,
              entity-relationship diagramming, and data flow diagrams at a
              deeper level. The sequence of design decisions matters as much as
              the decisions themselves.
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1px",
            background: "#e2e8f0",
            border: "1px solid #e2e8f0",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {[
            { label: "Systems analyzed & rebuilt", value: "2" },
            { label: "User roles mapped", value: "7" },
            { label: "DFDs produced", value: "29" },
            { label: "Database models", value: "18" },
            { label: "Workflow states modeled", value: "19" },
            { label: "Government systems", value: "1" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "#ffffff",
                padding: "14px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ffffff")
              }
            >
              <span style={{ fontSize: "12px", color: "#475569" }}>
                {s.label}
              </span>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#0f172a",
                  fontFamily: "var(--font-ibm-mono)",
                }}
              >
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 920px) {
          .corp-about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

function CorporateContactModule() {
  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <div style={{ fontSize: "20px", fontWeight: 600, color: "#0f172a" }}>
          Contact
        </div>
        <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
          Available for junior systems analyst, IT business analyst, and
          requirements analyst roles.
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 320px",
          gap: "24px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 600,
              color: "#0f172a",
              marginBottom: "10px",
            }}
          >
            Let's solve a real problem.
          </div>
          <div
            style={{
              fontSize: "13px",
              color: "#475569",
              lineHeight: 1.75,
              marginBottom: "24px",
              maxWidth: "400px",
            }}
          >
            Available for junior systems analyst, IT business analyst, and
            requirements analyst roles. Open to remote. Based in Koronadal City,
            South Cotabato. I respond within 48 hours.
          </div>

          <a
            href="mailto:jadelawrenccea@gmail.com"
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#2563eb",
              textDecoration: "none",
              display: "block",
              marginBottom: "16px",
            }}
          >
            jadelawrenccea@gmail.com
          </a>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {[
              { label: "GitHub ↗", href: "https://github.com/kashidoru" },
              { label: "LinkedIn ↗", href: "#" },
              { label: "Download Resume ↗", href: "#" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  l.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                style={{
                  fontSize: "12px",
                  color: "#475569",
                  textDecoration: "none",
                  padding: "6px 12px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "4px",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#0f172a";
                  e.currentTarget.style.borderColor = "#475569";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#475569";
                  e.currentTarget.style.borderColor = "#e2e8f0";
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "6px",
            padding: "20px",
          }}
        >
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: "10px",
            }}
          >
            Resume
          </div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a" }}>
            Jade Lawrence S. Arcenal
          </div>
          <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
            Junior Systems Analyst · Koronadal City, PH
          </div>

          <div
            style={{
              display: "flex",
              gap: "6px",
              flexWrap: "wrap",
              marginTop: "12px",
            }}
          >
            {["Requirements", "Flow Design", "Next.js", "Figma"].map((c) => (
              <span
                key={c}
                style={{
                  fontSize: "10px",
                  padding: "4px 10px",
                  background: "#f1f5f9",
                  border: "1px solid #e2e8f0",
                  borderRadius: "999px",
                  color: "#475569",
                }}
              >
                {c}
              </span>
            ))}
          </div>

          <a
            href="#"
            style={{
              marginTop: "14px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              fontSize: "12px",
              fontWeight: 600,
              background: "#2563eb",
              color: "#ffffff",
              padding: "9px 14px",
              borderRadius: "4px",
              textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#1d4ed8")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#2563eb")}
          >
            Download PDF
          </a>
        </div>
      </div>
    </div>
  );
}

export function CorporateModuleRouter({
  initialModule,
}: CorporateModuleRouterProps) {
  const catalog = useMemo(() => new CorporateModuleCatalog(), []);

  const [moduleId, setModuleId] = useState<CorporateModuleId>(() => {
    return (
      initialModule ??
      catalog.parseHash(
        typeof window !== "undefined" ? window.location.hash : "",
      ) ??
      catalog.getDefaultModule()
    );
  });

  useEffect(() => {
    const onHashChange = () => {
      const next = catalog.parseHash(window.location.hash);
      if (next) setModuleId(next);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [catalog]);

  const title = catalog.getTitle(moduleId);

  const navigate = (next: CorporateModuleId) => {
    window.location.hash = `#${next}`;
  };

  if (moduleId === "deliverables") {
    return (
      <Suspense fallback={<ModuleSkeleton title={title} />}>
        <AnalystDeliverables />
      </Suspense>
    );
  }

  if (moduleId === "overview") {
    return <CorporateOverviewModule onNavigate={navigate} />;
  }

  if (moduleId === "architecture") {
    return (
      <Suspense fallback={<ModuleSkeleton title={title} />}>
        <CorporateArchitectureModuleLazy />
      </Suspense>
    );
  }

  if (moduleId === "api") {
    return (
      <Suspense fallback={<ModuleSkeleton title={title} />}>
        <CorporateApiModuleLazy />
      </Suspense>
    );
  }

  if (moduleId === "database") {
    return (
      <Suspense fallback={<ModuleSkeleton title={title} />}>
        <CorporateDatabaseModuleLazy />
      </Suspense>
    );
  }

  if (moduleId === "projects") {
    return (
      <ModuleShell
        title="Projects"
        subtitle="Systems delivered and redesigned — presented as case studies."
      >
        <ProjectGrid />
      </ModuleShell>
    );
  }

  if (moduleId === "about") {
    return <CorporateAboutModule />;
  }

  if (moduleId === "contact") {
    return <CorporateContactModule />;
  }

  return <PlaceholderModule title={title} />;
}
