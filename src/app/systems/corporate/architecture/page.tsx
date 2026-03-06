"use client";

import { useMemo } from "react";

type ArchNode = {
  name: string;
  role: string;
  primary?: boolean;
};

type DecisionCard = {
  q: string;
  a: string;
};

class CorporateArchitecturePageModel {
  public getHeader(): { title: string; subtitle: string } {
    return {
      title: "Architecture",
      subtitle:
        "How I structure systems and why — layers, boundaries, and the reasoning behind each decision.",
    };
  }

  public getKcmiPanel(): {
    title: string;
    badge: string;
    nodes: ArchNode[];
    badges: { label: string; tone: "ok" | "warn" }[];
  } {
    return {
      title: "KCMI System Architecture",
      badge: "Next.js · Prisma · MySQL",
      nodes: [
        { name: "React Native", role: "Mobile App" },
        { name: "Next.js", role: "Web + API", primary: true },
        { name: "Prisma ORM", role: "Data Layer" },
        { name: "MySQL", role: "Database" },
        { name: "Cloudinary", role: "File Storage" },
        { name: "Vercel", role: "Deploy", primary: true },
      ],
      badges: [
        { label: "JWT Auth", tone: "ok" },
        { label: "Role middleware", tone: "ok" },
        { label: "CORS enabled", tone: "ok" },
        { label: "Edge deployed", tone: "ok" },
        { label: "Error boundary → Toast", tone: "warn" },
      ],
    };
  }

  public getGovPanel(): {
    title: string;
    badge: string;
    nodes: ArchNode[];
    badges: { label: string; tone: "ok" | "warn" }[];
  } {
    return {
      title: "Government System Architecture",
      badge: "Laravel · React · PostgreSQL",
      nodes: [
        { name: "React", role: "Frontend", primary: true },
        { name: "Inertia.js", role: "Bridge" },
        { name: "Laravel", role: "API + Routes", primary: true },
        { name: "PostgreSQL", role: "Database" },
        { name: "Vercel", role: "Deploy" },
      ],
      badges: [
        { label: "Laravel Sanctum Auth", tone: "ok" },
        { label: "Role middleware", tone: "ok" },
        { label: "Public route — no auth", tone: "warn" },
      ],
    };
  }

  public getDecisions(): DecisionCard[] {
    return [
      {
        q: "Why Prisma over raw SQL",
        a: "Type-safe queries eliminate a class of runtime errors. Schema-first approach forced explicit relationship modeling before business logic was written.",
      },
      {
        q: "Why Next.js API routes over Express",
        a: "Colocation reduces deployment complexity for small teams. One Vercel project, one codebase, zero server management overhead.",
      },
      {
        q: "Why merge Supervisor + Admin",
        a: "One person performs both roles at CHEDRO 12. Two accounts for one job creates confusion without adding security. The real access boundary is enforced separately.",
      },
      {
        q: "Why zero-login public evaluation",
        a: "External evaluators are not system users. Requiring account creation for a one-time form creates a barrier with no security benefit. Public route removes friction while protecting internal data.",
      },
      {
        q: "Why schema-first development",
        a: "Building one feature before the KCMI schema was normalized forced rework. Lesson applied: normalize completely before writing a single API route.",
      },
      {
        q: "Why Laravel for the gov system",
        a: "Laravel's built-in auth scaffolding, role middleware, and Inertia.js integration matched the team's needs and timeline better than building custom middleware in Next.js.",
      },
    ];
  }
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: "24px" }}>
      <div style={{ fontSize: "20px", fontWeight: 600, color: "#0f172a" }}>
        {title}
      </div>
      <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
        {subtitle}
      </div>
    </div>
  );
}

function ArchitectureDiagram({ nodes }: { nodes: ArchNode[] }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "20px",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "6px",
        flexWrap: "wrap",
        marginBottom: "16px",
      }}
    >
      {nodes.map((n, idx) => (
        <div key={n.name} style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              background: "#ffffff",
              border: n.primary ? "1px solid #2563eb" : "1px solid #e2e8f0",
              borderRadius: "6px",
              padding: "10px 14px",
              textAlign: "center",
              minWidth: "90px",
              ...(n.primary
                ? { backgroundColor: "#dbeafe", borderColor: "#2563eb" }
                : null),
            }}
          >
            <div
              style={{ fontSize: "12px", fontWeight: 600, color: "#0f172a" }}
            >
              {n.name}
            </div>
            <div
              style={{ fontSize: "10px", color: "#94a3b8", marginTop: "2px" }}
            >
              {n.role}
            </div>
          </div>
          {idx < nodes.length - 1 ? (
            <div
              aria-hidden="true"
              style={{ color: "#94a3b8", fontSize: "16px", margin: "0 8px" }}
            >
              →
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function BadgeRow({
  badges,
}: {
  badges: { label: string; tone: "ok" | "warn" }[];
}) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      {badges.map((b) => (
        <div
          key={b.label}
          style={{
            fontSize: "11px",
            padding: "4px 10px",
            border: "1px solid #e2e8f0",
            borderRadius: "3px",
            background: b.tone === "warn" ? "#fef3c7" : "#dcfce7",
            color: b.tone === "warn" ? "#92400e" : "#166534",
            display: "flex",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <span aria-hidden="true" style={{ fontSize: "7px" }}>
            ●
          </span>
          {b.label}
        </div>
      ))}
    </div>
  );
}

function Panel({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "6px",
        marginBottom: "16px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f8fafc",
        }}
      >
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f172a" }}>
          {title}
        </div>
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            color: "#1d4ed8",
            background: "#dbeafe",
            border: "1px solid #bfdbfe",
            padding: "2px 8px",
            borderRadius: "3px",
            whiteSpace: "nowrap",
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ padding: "16px 18px" }}>{children}</div>
    </div>
  );
}

function SimplePanel({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "6px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f8fafc",
        }}
      >
        <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f172a" }}>
          {title}
        </div>
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            color: "#475569",
            background: "#f1f5f9",
            border: "1px solid #e2e8f0",
            padding: "2px 8px",
            borderRadius: "3px",
            whiteSpace: "nowrap",
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ padding: "16px 18px" }}>{children}</div>
    </div>
  );
}

function DecisionGrid({ items }: { items: DecisionCard[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "12px",
      }}
    >
      {items.map((d) => (
        <div
          key={d.q}
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "6px",
            padding: "14px 16px",
          }}
        >
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#2563eb",
              marginBottom: "6px",
            }}
          >
            {d.q}
          </div>
          <div style={{ fontSize: "12px", color: "#475569", lineHeight: 1.65 }}>
            {d.a}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CorporateArchitecturePage() {
  const model = useMemo(() => new CorporateArchitecturePageModel(), []);
  const header = useMemo(() => model.getHeader(), [model]);
  const kcmi = useMemo(() => model.getKcmiPanel(), [model]);
  const gov = useMemo(() => model.getGovPanel(), [model]);
  const decisions = useMemo(() => model.getDecisions(), [model]);

  return (
    <div>
      <PageHeader title={header.title} subtitle={header.subtitle} />
      <Panel title={kcmi.title} badge={kcmi.badge}>
        <ArchitectureDiagram nodes={kcmi.nodes} />
        <BadgeRow badges={kcmi.badges} />
      </Panel>

      <Panel title={gov.title} badge={gov.badge}>
        <ArchitectureDiagram nodes={gov.nodes} />
        <BadgeRow badges={gov.badges} />
      </Panel>

      <SimplePanel title="Technical Decisions" badge="Why these choices">
        <DecisionGrid items={decisions} />
      </SimplePanel>
    </div>
  );
}
