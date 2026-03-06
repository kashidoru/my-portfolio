"use client";

import { useMemo, useState } from "react";

type ProjectTabId = "overview" | "deliverables" | "decisions";

type ProjectId = "kcmi" | "gov";

type ProjectMetric = {
  label: string;
  value: string;
};

type ProjectModel = {
  id: ProjectId;
  title: string;
  client: string;
  statusLabel: string;
  statusTone: "live" | "wip";
  metrics: ProjectMetric[];
  pullQuote: string;
  problem: string;
  whatIDid: string[];
  chips: string[];
};

class CorporateProjectsModel {
  public getHeader(): { title: string; subtitle: string } {
    return {
      title: "Projects",
      subtitle:
        "Case studies framed as analyst work — requirements, roles, flows, and decisions documented.",
    };
  }

  public getProjects(): ProjectModel[] {
    return [
      {
        id: "kcmi",
        title: "KCMI Library Management System",
        client: "Real Client · Capstone · KCMI Church",
        statusLabel: "Deployed",
        statusTone: "live",
        metrics: [
          { label: "DFDs", value: "29" },
          { label: "Roles", value: "3" },
          { label: "States", value: "19" },
          { label: "DB Models", value: "18" },
          { label: "Delivery", value: "6wk" },
        ],
        pullQuote:
          '"Built for the librarian who lost track of 200 books a year — and the students who never knew if what they needed was on the shelf."',
        problem:
          "KCMI Church Library had 500+ books tracked on paper. Borrowing was unmonitored, availability was unknown in real-time, and staff had no way to enforce return deadlines. Three user types — librarians, students, and admins — had undefined access boundaries.",
        whatIDid: [
          "Talked to the librarian first — documented what was broken before touching any design tool",
          "Mapped 3 user roles — defined access boundaries for Librarian, Student/Teacher, and Admin",
          "Produced 29 DFDs — Context, 2 Level 0s, 27 Level 1s covering every sub-process",
          "Designed 19 BorrowStatus states — every transition explicit, no ambiguous states",
          "Normalized 18 DB models — schema designed before any API route was written",
        ],
        chips: [
          "Next.js 14",
          "Prisma",
          "MySQL",
          "TypeScript",
          "React Native",
          "Cloudinary",
        ],
      },
      {
        id: "gov",
        title: "Government Internship System",
        client: "Government Agency · Internship",
        statusLabel: "Redesigned",
        statusTone: "wip",
        metrics: [
          { label: "DFDs", value: "8" },
          { label: "Roles", value: "4" },
          { label: "States", value: "10" },
          { label: "Pages", value: "12" },
          { label: "Delivery", value: "3wk" },
        ],
        pullQuote:
          '"Rebuilt for staff who needed speed — and the public who needed access without friction."',
        problem:
          "The existing system had UI problems slowing daily staff operations. External respondents also needed to submit evaluation without creating an account. Roles were unclear, and permission boundaries were not explicitly documented.",
        whatIDid: [
          "Rebuilt UI to resolve documented issues — improved clarity and reduced steps",
          "Defined 4 roles — Supervisor+Admin, Manager, Staff, Public",
          "Designed public evaluation route — accessible without login",
          "Mapped key states — including terminal states for auditability",
          "Documented gaps — retrospective schema documentation marked as in progress",
        ],
        chips: ["Next.js", "REST", "JWT", "RBAC", "Audit Logging"],
      },
    ];
  }
}

function PanelShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <div style={{ fontSize: "20px", fontWeight: 600, color: "#0f172a" }}>
          {title}
        </div>
        <div style={{ fontSize: "13px", color: "#475569", marginTop: "4px" }}>
          {subtitle}
        </div>
      </div>
      {children}
    </div>
  );
}

function ProjectStatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "live" | "wip";
}) {
  const colors =
    tone === "live"
      ? { bg: "#dcfce7", fg: "#166534" }
      : { bg: "#fef3c7", fg: "#92400e" };

  return (
    <span
      style={{
        fontSize: "10px",
        fontWeight: 600,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        padding: "3px 9px",
        borderRadius: "3px",
        whiteSpace: "nowrap",
        background: colors.bg,
        color: colors.fg,
      }}
    >
      {label}
    </span>
  );
}

function ProjectTabButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        fontSize: "12px",
        fontWeight: 500,
        color: active ? "#2563eb" : "#94a3b8",
        padding: "10px 14px",
        cursor: "pointer",
        border: "none",
        background: "none",
        borderBottom: active ? "2px solid #2563eb" : "2px solid transparent",
        marginBottom: "-1px",
        fontFamily: "var(--font-ibm-plex)",
        transition: "all 0.15s",
      }}
      onMouseEnter={(e) => {
        if (active) return;
        e.currentTarget.style.color = "#475569";
      }}
      onMouseLeave={(e) => {
        if (active) return;
        e.currentTarget.style.color = "#94a3b8";
      }}
    >
      {label}
    </button>
  );
}

function ProjectCard({ project }: { project: ProjectModel }) {
  const [tab, setTab] = useState<ProjectTabId>("overview");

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
          padding: "16px 20px",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
          background: "#f8fafc",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#0f172a",
              marginBottom: "3px",
            }}
          >
            {project.title}
          </div>
          <div style={{ fontSize: "12px", color: "#94a3b8" }}>
            {project.client}
          </div>
        </div>
        <ProjectStatusPill
          label={project.statusLabel}
          tone={project.statusTone}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "1px",
          background: "#e2e8f0",
          borderTop: "1px solid #e2e8f0",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        {project.metrics.map((m) => (
          <div
            key={m.label}
            style={{
              flex: 1,
              background: "#ffffff",
              padding: "12px 14px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: "#0f172a",
                fontFamily: "var(--font-ibm-mono)",
              }}
            >
              {m.value}
            </div>
            <div
              style={{
                fontSize: "10px",
                color: "#94a3b8",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: "2px",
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
          borderBottom: "1px solid #e2e8f0",
          padding: "0 20px",
        }}
      >
        <ProjectTabButton
          active={tab === "overview"}
          label="Overview"
          onClick={() => setTab("overview")}
        />
        <ProjectTabButton
          active={tab === "deliverables"}
          label="Analyst Deliverables"
          onClick={() => setTab("deliverables")}
        />
        <ProjectTabButton
          active={tab === "decisions"}
          label="Decisions"
          onClick={() => setTab("decisions")}
        />
      </div>

      {tab === "overview" ? (
        <div style={{ padding: "16px 20px" }}>
          <div
            style={{
              fontSize: "13px",
              fontStyle: "italic",
              color: "#475569",
              borderLeft: "3px solid #2563eb",
              paddingLeft: "12px",
              marginBottom: "14px",
              lineHeight: 1.7,
            }}
          >
            {project.pullQuote}
          </div>

          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: "8px",
              marginTop: "14px",
            }}
          >
            Problem
          </div>
          <p
            style={{
              fontSize: "13px",
              color: "#475569",
              lineHeight: 1.7,
              marginBottom: "10px",
            }}
          >
            {project.problem}
          </p>

          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: "8px",
              marginTop: "14px",
            }}
          >
            What I did
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              marginBottom: "12px",
            }}
          >
            {project.whatIDid.map((item) => (
              <div
                key={item}
                style={{
                  fontSize: "12px",
                  color: "#475569",
                  lineHeight: 1.6,
                  paddingLeft: "16px",
                  position: "relative",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 0,
                    color: "#2563eb",
                    fontSize: "11px",
                  }}
                >
                  →
                </span>
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "5px",
              marginTop: "10px",
            }}
          >
            {project.chips.map((c) => (
              <span
                key={c}
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  border: "1px solid #e2e8f0",
                  color: "#94a3b8",
                  borderRadius: "3px",
                  fontFamily: "var(--font-ibm-mono)",
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      ) : tab === "deliverables" ? (
        <div style={{ padding: "16px 20px" }}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: "8px",
              marginTop: "2px",
            }}
          >
            DFD Documentation
          </div>
          <div
            style={{
              padding: "12px 14px",
              background: "#dbeafe",
              border: "1px solid #bfdbfe",
              borderRadius: "4px",
              fontSize: "12px",
              color: "#1d4ed8",
              lineHeight: 1.6,
            }}
          >
            <strong>{project.metrics[0]?.value ?? ""} diagrams produced</strong>{" "}
            — export images here when ready.
          </div>
        </div>
      ) : (
        <div style={{ padding: "16px 20px" }}>
          <div
            style={{
              fontSize: "13px",
              color: "#475569",
              lineHeight: 1.7,
            }}
          >
            Decisions panel content to be ported next from
            <span style={{ fontFamily: "var(--font-ibm-mono)" }}>
              {" "}
              corporate_mode_v2.html
            </span>
            .
          </div>
        </div>
      )}
    </div>
  );
}

export default function CorporateProjectsPage() {
  const model = useMemo(() => new CorporateProjectsModel(), []);
  const header = useMemo(() => model.getHeader(), [model]);
  const projects = useMemo(() => model.getProjects(), [model]);

  return (
    <PanelShell title={header.title} subtitle={header.subtitle}>
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </PanelShell>
  );
}
