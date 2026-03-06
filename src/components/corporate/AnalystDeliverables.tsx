"use client";

import { useMemo, useState } from "react";
import {
  AccessibilityStatement,
  PrintStyles,
} from "@/components/public/GovernmentReadiness";
import { KeyboardShortcutsHelp } from "@/components/public/KeyboardShortcuts";

type CorporateTabId = "ram" | "rt" | "sfv" | "a11y";

type AccessCode = "full" | "read" | "none" | "public";

type RamRow = {
  page: string;
  desc: string;
  roles: AccessCode[];
};

type RtRow = {
  id: string;
  problem: string;
  requirement: string;
  feature: string;
  status: "done" | "wip" | "planned";
};

type StatusNode = {
  id: string;
  label: string;
  category:
    | "initial"
    | "active"
    | "warning"
    | "terminal"
    | "special"
    | "neutral";
  group: "main" | "renewal" | "exceptions";
  trigger: string;
  next: string;
  rule: string;
};

class CorporateDeliverablesModel {
  public getTabs(): { id: CorporateTabId; label: string }[] {
    return [
      { id: "ram", label: "Role Access Matrix" },
      { id: "rt", label: "Requirements Traceability" },
      { id: "sfv", label: "Status Flow Visualizer" },
      { id: "a11y", label: "Accessibility & Compliance" },
    ];
  }

  public getRamVariants(): { id: "kcmi" | "gov"; label: string }[] {
    return [
      { id: "kcmi", label: "KCMI Library System" },
      { id: "gov", label: "Government Internship System" },
    ];
  }

  public getRamBadge(variant: "kcmi" | "gov"): string {
    return variant === "kcmi"
      ? "KCMI Library System · 3 Roles"
      : "Government Internship System · 4 Roles";
  }

  public getRamLegend(): { code: AccessCode; label: string }[] {
    return [
      { code: "full", label: "Full access — read + write + delete" },
      { code: "read", label: "Read only — view, no modifications" },
      { code: "public", label: "Public — no login required" },
      { code: "none", label: "No access — page not visible" },
    ];
  }

  public getRam(variant: "kcmi" | "gov"): {
    roles: { title: string; subtitle: string }[];
    rows: RamRow[];
    noteTitle: string;
    noteBody: string;
  } {
    if (variant === "gov") {
      return {
        roles: [
          { title: "Supervisor", subtitle: "+ Admin" },
          { title: "Manager", subtitle: "Dept Head" },
          { title: "Staff", subtitle: "Employee" },
          { title: "Public", subtitle: "External" },
        ],
        rows: [
          {
            page: "Dashboard",
            desc: "System overview and metrics",
            roles: ["full", "full", "read", "none"],
          },
          {
            page: "Evaluation Page",
            desc: "Public feedback and rating form",
            roles: ["full", "full", "full", "public"],
          },
          {
            page: "Evaluation Results",
            desc: "Aggregated feedback and scores",
            roles: ["full", "full", "none", "none"],
          },
          {
            page: "Staff Records",
            desc: "Employee data and assignments",
            roles: ["full", "read", "none", "none"],
          },
          {
            page: "System Settings",
            desc: "Configuration and user management",
            roles: ["full", "none", "none", "none"],
          },
        ],
        noteTitle: "Key decision",
        noteBody:
          "Supervisor and Admin are merged into a single role — one set of credentials, simpler permission logic, appropriate for a small government office where the supervisor IS the system administrator. Public users access the evaluation page without login to reduce friction for external respondents.",
      };
    }

    return {
      roles: [
        { title: "Librarian", subtitle: "Admin" },
        { title: "Student", subtitle: "Member" },
        { title: "Admin", subtitle: "Super" },
      ],
      rows: [
        {
          page: "Dashboard / Overview",
          desc: "System-wide stats and activity feed",
          roles: ["full", "read", "full"],
        },
        {
          page: "Book Catalog",
          desc: "Browse and search all books",
          roles: ["full", "read", "full"],
        },
        {
          page: "Add / Edit Book",
          desc: "Create or modify book records",
          roles: ["full", "none", "full"],
        },
        {
          page: "Borrow Request",
          desc: "Submit a request to borrow a book",
          roles: ["none", "full", "none"],
        },
        {
          page: "Approve / Reject Borrow",
          desc: "Review pending borrow requests",
          roles: ["full", "none", "full"],
        },
        {
          page: "My Borrowed Books",
          desc: "Personal borrowing history and status",
          roles: ["none", "full", "none"],
        },
        {
          page: "All Borrow Records",
          desc: "System-wide transaction history",
          roles: ["full", "none", "full"],
        },
        {
          page: "User Management",
          desc: "Create, edit, deactivate user accounts",
          roles: ["none", "none", "full"],
        },
        {
          page: "Reports & Analytics",
          desc: "Borrowing trends, overdue reports",
          roles: ["read", "none", "full"],
        },
      ],
      noteTitle: "Design decision",
      noteBody:
        "Students cannot see other users' borrow records — only their own. Librarians have full operational access but cannot create new user accounts. Only Admin can manage users, preventing privilege escalation by staff.",
    };
  }

  public getRtVariants(): { id: "kcmi" | "gov"; label: string }[] {
    return [
      { id: "kcmi", label: "KCMI Library System" },
      { id: "gov", label: "Government Internship System" },
    ];
  }

  public getRtBadge(variant: "kcmi" | "gov"): string {
    return variant === "kcmi"
      ? "KCMI · 6 Requirements"
      : "Government · 5 Requirements";
  }

  public getRtRows(variant: "kcmi" | "gov"): RtRow[] {
    if (variant === "gov") {
      return [
        {
          id: "REQ-01",
          problem:
            "Existing system has UI problems slowing daily staff operations",
          requirement:
            "Redesigned system must resolve all documented UI problems",
          feature:
            "Full UI rebuild following existing design language with fixes",
          status: "done",
        },
        {
          id: "REQ-02",
          problem: "External users must submit feedback without an account",
          requirement:
            "Evaluation page must be publicly accessible — no login required",
          feature: "Public route /evaluation with no auth middleware",
          status: "done",
        },
        {
          id: "REQ-03",
          problem:
            "Supervisor and admin are same person — two accounts creates confusion",
          requirement: "Supervisor and admin must be a single merged role",
          feature: "Single SUPERVISOR_ADMIN role with all permissions",
          status: "done",
        },
        {
          id: "REQ-04",
          problem: "Managers need to view staff data but not modify it",
          requirement:
            "Manager role must have read-only access to staff records",
          feature: "MANAGER role with GET-only middleware on /api/staff routes",
          status: "done",
        },
        {
          id: "REQ-05",
          problem: "No database was designed before building started",
          requirement:
            "Data model must be formally documented and normalized post-build",
          feature: "Retrospective schema documentation",
          status: "wip",
        },
      ];
    }

    return [
      {
        id: "REQ-01",
        problem:
          "Staff cannot tell which books are available without physically checking shelves",
        requirement:
          "System must show real-time availability status per book copy",
        feature: "BookCopy.status field + /api/books availability endpoint",
        status: "done",
      },
      {
        id: "REQ-02",
        problem:
          "Borrowing is tracked on paper — records are lost or illegible",
        requirement:
          "System must create a digital borrow transaction with full audit trail",
        feature: "Borrow model + POST /api/borrow + history log",
        status: "done",
      },
      {
        id: "REQ-03",
        problem: "Librarians waste time manually following up on overdue books",
        requirement:
          "System must flag overdue borrows and surface them in the librarian dashboard",
        feature: "BorrowStatus.OVERDUE enum + dashboard overdue filter",
        status: "done",
      },
      {
        id: "REQ-04",
        problem:
          "Students have no way to reserve a book that is currently borrowed",
        requirement:
          "System must allow students to queue a reservation on unavailable books",
        feature: "BorrowStatus.RESERVED + POST /api/reservations",
        status: "done",
      },
      {
        id: "REQ-05",
        problem:
          "Admin has no visibility into which students borrow the most or what books are popular",
        requirement:
          "System must provide borrow frequency reports per book and student",
        feature: "Reports page + GET /api/reports/borrow-frequency",
        status: "wip",
      },
      {
        id: "REQ-06",
        problem: "Mobile access needed — librarians move around the building",
        requirement: "System must have a mobile client sharing the same API",
        feature: "React Native app consuming same Next.js API routes",
        status: "done",
      },
    ];
  }

  public getRtInsight(): {
    title: string;
    body: string;
  } {
    return {
      title: "Why an In Progress requirement is included",
      body: "Documenting a gap shows analytical maturity. A junior analyst who tracks what is still incomplete is more trustworthy than one who hides it.",
    };
  }

  public getStatusNodes(): StatusNode[] {
    return [
      {
        id: "PENDING",
        label: "PENDING",
        category: "initial",
        group: "main",
        trigger: "Student submits borrow request",
        next: "APPROVED, REJECTED, CANCELLED",
        rule: "Book copy must be available. One active request per copy.",
      },
      {
        id: "RESERVED",
        label: "RESERVED",
        category: "special",
        group: "main",
        trigger: "Student reserves unavailable book",
        next: "PENDING when copy frees up",
        rule: "Queue position tracked. Student notified when available.",
      },
      {
        id: "APPROVED",
        label: "APPROVED",
        category: "initial",
        group: "main",
        trigger: "Librarian approves request",
        next: "BORROWED",
        rule: "Must be collected within 24h or auto-cancels.",
      },
      {
        id: "REJECTED",
        label: "REJECTED",
        category: "terminal",
        group: "exceptions",
        trigger: "Librarian rejects request",
        next: "None — terminal",
        rule: "Rejection reason required. Student notified.",
      },
      {
        id: "CANCELLED",
        label: "CANCELLED",
        category: "terminal",
        group: "exceptions",
        trigger: "Student or librarian cancels",
        next: "None — terminal",
        rule: "Copy reverts to AVAILABLE immediately.",
      },
      {
        id: "BORROWED",
        label: "BORROWED",
        category: "active",
        group: "main",
        trigger: "Student collects the book",
        next: "RETURNED, OVERDUE, RENEWAL_REQUESTED, LOST, DAMAGED",
        rule: "Due date set on creation. Cannot borrow same book twice simultaneously.",
      },
      {
        id: "OVERDUE",
        label: "OVERDUE",
        category: "warning",
        group: "main",
        trigger: "System auto-flags past due date",
        next: "RETURNED, FORFEITED",
        rule: "Triggered by scheduled job. Surfaces in librarian dashboard.",
      },
      {
        id: "RENEWAL_REQUESTED",
        label: "RENEWAL_REQUESTED",
        category: "special",
        group: "renewal",
        trigger: "Student requests more time",
        next: "RENEWAL_APPROVED, RENEWAL_DENIED",
        rule: "One renewal request allowed per borrow.",
      },
      {
        id: "RENEWAL_APPROVED",
        label: "RENEWAL_APPROVED",
        category: "special",
        group: "renewal",
        trigger: "Librarian approves renewal",
        next: "BORROWED (new due date)",
        rule: "Due date extended. Record updated, not duplicated.",
      },
      {
        id: "RENEWAL_DENIED",
        label: "RENEWAL_DENIED",
        category: "special",
        group: "renewal",
        trigger: "Librarian denies renewal",
        next: "BORROWED (original due date)",
        rule: "Original due date stands.",
      },
      {
        id: "RETURNED",
        label: "RETURNED",
        category: "terminal",
        group: "main",
        trigger: "Librarian marks returned",
        next: "None — terminal",
        rule: "Copy reverts to AVAILABLE. Audit trail complete.",
      },
      {
        id: "LOST",
        label: "LOST",
        category: "terminal",
        group: "exceptions",
        trigger: "Librarian marks as lost",
        next: "None — terminal",
        rule: "Replacement fee triggered. Copy removed from pool.",
      },
      {
        id: "DAMAGED",
        label: "DAMAGED",
        category: "terminal",
        group: "exceptions",
        trigger: "Librarian marks damaged on return",
        next: "None — terminal",
        rule: "Repair/replace decision logged. Fee may apply.",
      },
      {
        id: "FORFEITED",
        label: "FORFEITED",
        category: "terminal",
        group: "exceptions",
        trigger: "Librarian marks long-overdue",
        next: "None — terminal",
        rule: "Account flagged. Borrowing privileges suspended.",
      },
    ];
  }

  public getStatusFilters(): {
    id: "all" | "main" | "renewal" | "exceptions";
    label: string;
  }[] {
    return [
      { id: "all", label: "All States" },
      { id: "main", label: "Main Flow" },
      { id: "renewal", label: "Renewal Flow" },
      { id: "exceptions", label: "Exceptions" },
    ];
  }
}

function TabButton({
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
      className="px-4 py-2 text-[11px] font-semibold tracking-wide border-b-2"
      style={{
        borderBottomColor: active ? "#1d4ed8" : "transparent",
        color: active ? "#1d4ed8" : "#94a3b8",
        background: "transparent",
      }}
    >
      {label}
    </button>
  );
}

function RamProjectTab({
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
      className="px-3.5 py-1.5 text-[11px] font-semibold rounded border"
      style={{
        background: active ? "#1d4ed8" : "#ffffff",
        color: active ? "#ffffff" : "#475569",
        borderColor: active ? "#1d4ed8" : "#e2e8f0",
      }}
    >
      {label}
    </button>
  );
}

function AccessPill({ code }: { code: AccessCode }) {
  const meta =
    code === "full"
      ? { bg: "#f0fdf4", bd: "#bbf7d0", fg: "#166534", v: "✓" }
      : code === "read"
        ? { bg: "#eff6ff", bd: "#bfdbfe", fg: "#1d4ed8", v: "R" }
        : code === "public"
          ? { bg: "#fef9c3", bd: "#fde68a", fg: "#854d0e", v: "★" }
          : { bg: "#fee2e2", bd: "#fecaca", fg: "#991b1b", v: "✕" };

  return (
    <span
      className="inline-flex items-center justify-center rounded-full border"
      style={{
        width: "28px",
        height: "28px",
        background: meta.bg,
        borderColor: meta.bd,
        color: meta.fg,
        fontWeight: 700,
        fontSize: "12px",
      }}
    >
      {meta.v}
    </span>
  );
}

function RtStatus({ value }: { value: RtRow["status"] }) {
  const meta =
    value === "done"
      ? { bg: "#f0fdf4", fg: "#166534", label: "✓ Done" }
      : value === "wip"
        ? { bg: "#fef9c3", fg: "#854d0e", label: "⏳ In progress" }
        : { bg: "#eff6ff", fg: "#1d4ed8", label: "Planned" };

  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold uppercase tracking-wide"
      style={{ background: meta.bg, color: meta.fg }}
    >
      {meta.label}
    </span>
  );
}

function StateNodeButton({
  node,
  active,
  hidden,
  onClick,
}: {
  node: StatusNode;
  active: boolean;
  hidden: boolean;
  onClick: () => void;
}) {
  const colors =
    node.category === "initial"
      ? { bg: "#eff6ff", bd: "#bfdbfe", fg: "#1d4ed8" }
      : node.category === "active"
        ? { bg: "#f0fdf4", bd: "#bbf7d0", fg: "#166534" }
        : node.category === "warning"
          ? { bg: "#fef9c3", bd: "#fde68a", fg: "#854d0e" }
          : node.category === "terminal"
            ? { bg: "#fee2e2", bd: "#fecaca", fg: "#991b1b" }
            : node.category === "special"
              ? { bg: "#faf5ff", bd: "#e9d5ff", fg: "#6b21a8" }
              : { bg: "#f0f2f5", bd: "#e2e8f0", fg: "#475569" };

  return (
    <button
      onClick={onClick}
      className="px-3.5 py-2 rounded border font-mono text-[11px] font-semibold transition-all"
      style={{
        minWidth: "110px",
        background: colors.bg,
        borderColor: colors.bd,
        color: colors.fg,
        opacity: hidden ? 0.2 : 1,
        pointerEvents: hidden ? "none" : "auto",
        transform: active ? "translateY(-2px)" : undefined,
        boxShadow: active ? "0 4px 16px rgba(0,0,0,0.12)" : undefined,
      }}
    >
      {node.label}
    </button>
  );
}

export function AnalystDeliverables() {
  const model = useMemo(() => new CorporateDeliverablesModel(), []);
  const tabs = useMemo(() => model.getTabs(), [model]);

  const [tab, setTab] = useState<CorporateTabId>("ram");
  const [ramVariant, setRamVariant] = useState<"kcmi" | "gov">("kcmi");
  const [rtVariant, setRtVariant] = useState<"kcmi" | "gov">("kcmi");

  const ramData = useMemo(() => model.getRam(ramVariant), [model, ramVariant]);
  const ramBadge = useMemo(
    () => model.getRamBadge(ramVariant),
    [model, ramVariant],
  );
  const rtBadge = useMemo(
    () => model.getRtBadge(rtVariant),
    [model, rtVariant],
  );
  const rtRows = useMemo(() => model.getRtRows(rtVariant), [model, rtVariant]);
  const rtInsight = useMemo(() => model.getRtInsight(), [model]);

  const statusNodes = useMemo(() => model.getStatusNodes(), [model]);
  const statusFilters = useMemo(() => model.getStatusFilters(), [model]);
  const [sfvFilter, setSfvFilter] = useState<
    "all" | "main" | "renewal" | "exceptions"
  >("all");
  const [activeNode, setActiveNode] = useState<string>("PENDING");

  const filteredStatusNodes = useMemo(() => {
    return statusNodes.map((n) => ({
      node: n,
      hidden: sfvFilter === "all" ? false : n.group !== sfvFilter,
    }));
  }, [statusNodes, sfvFilter]);

  const activeStatus = useMemo(
    () => statusNodes.find((n) => n.id === activeNode) ?? statusNodes[0],
    [statusNodes, activeNode],
  );

  return (
    <div>
      <div style={{ marginBottom: "12px" }}>
        <div style={{ fontSize: "18px", fontWeight: 600, color: "#0f172a" }}>
          Analyst Deliverables
        </div>
        <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "3px" }}>
          Junior Systems Analyst · Role Access Matrix · Requirements
          Traceability · Status Flow Visualizer
        </div>
      </div>

      <div
        className="flex border-b"
        style={{ borderColor: "#e2e8f0", marginBottom: "20px" }}
      >
        {tabs.map((t) => (
          <TabButton
            key={t.id}
            active={tab === t.id}
            label={t.label}
            onClick={() => setTab(t.id)}
          />
        ))}
      </div>

      {tab === "ram" && (
        <div>
          <div
            className="text-xs italic"
            style={{
              color: "#94a3b8",
              marginBottom: "14px",
              padding: "8px 12px",
              borderLeft: "2px solid #bfdbfe",
              background: "#eff6ff",
              borderRadius: "0 4px 4px 0",
            }}
          >
            The first artifact a systems analyst produces. Maps every user role
            to every page and action — designed before any UI is built.
          </div>

          <div
            className="bg-white border rounded-md overflow-hidden"
            style={{ borderColor: "#e2e8f0" }}
          >
            <div
              className="px-4 py-3 border-b flex items-center justify-between"
              style={{ borderColor: "#e2e8f0" }}
            >
              <div className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
                Role Access Matrix
              </div>
              <div
                className="text-[10px] px-2 py-0.5 rounded"
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  fontWeight: 600,
                }}
              >
                {ramBadge}
              </div>
            </div>

            <div className="p-4">
              <div className="flex gap-2 mb-4">
                {model.getRamVariants().map((v) => (
                  <RamProjectTab
                    key={v.id}
                    active={ramVariant === v.id}
                    label={v.label}
                    onClick={() => setRamVariant(v.id)}
                  />
                ))}
              </div>

              <div className="overflow-auto">
                <table
                  className="w-full"
                  style={{ borderCollapse: "collapse" }}
                >
                  <thead>
                    <tr>
                      <th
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
                          width: "220px",
                        }}
                      >
                        Page / Feature
                      </th>
                      {ramData.roles.map((r) => (
                        <th
                          key={r.title}
                          className="text-center"
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            padding: "8px 12px",
                            background: "#1e2532",
                            color: "#93c5fd",
                            borderBottom: "2px solid #e2e8f0",
                            minWidth: "90px",
                          }}
                        >
                          {r.title}
                          <div
                            style={{
                              fontSize: "9px",
                              fontWeight: 400,
                              color: "#64748b",
                            }}
                          >
                            {r.subtitle}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ramData.rows.map((row) => (
                      <tr key={row.page}>
                        <td
                          style={{
                            padding: "10px 12px",
                            background: "#f0f2f5",
                            borderRight: "1px solid #e2e8f0",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "12px",
                              fontWeight: 500,
                              color: "#0f172a",
                            }}
                          >
                            {row.page}
                          </div>
                          <div
                            style={{
                              fontSize: "10px",
                              color: "#94a3b8",
                              marginTop: "1px",
                            }}
                          >
                            {row.desc}
                          </div>
                        </td>
                        {row.roles.map((code, idx) => (
                          <td
                            key={`${row.page}-${idx}`}
                            style={{
                              textAlign: "center",
                              padding: "10px",
                              borderLeft: "1px solid #e2e8f0",
                              borderBottom: "1px solid #e2e8f0",
                            }}
                          >
                            <AccessPill code={code} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div
                className="flex flex-wrap gap-4 mt-4 pt-4"
                style={{ borderTop: "1px solid #e2e8f0" }}
              >
                {model.getRamLegend().map((l) => (
                  <div
                    key={l.code}
                    className="flex items-center gap-2"
                    style={{ fontSize: "11px", color: "#475569" }}
                  >
                    <AccessPill code={l.code} />
                    <span>{l.label}</span>
                  </div>
                ))}
              </div>

              <div
                className="mt-4 rounded-md border px-4 py-3"
                style={{
                  background: "#eff6ff",
                  borderColor: "#bfdbfe",
                  fontSize: "11px",
                  color: "#1d4ed8",
                  lineHeight: 1.6,
                }}
              >
                <strong>{ramData.noteTitle}:</strong> {ramData.noteBody}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "rt" && (
        <div>
          <div
            className="text-xs italic"
            style={{
              color: "#94a3b8",
              marginBottom: "14px",
              padding: "8px 12px",
              borderLeft: "2px solid #bfdbfe",
              background: "#eff6ff",
              borderRadius: "0 4px 4px 0",
            }}
          >
            Traces every stakeholder problem to a defined requirement to a built
            feature. Shows that what was built matches what was asked for.
          </div>

          <div
            className="bg-white border rounded-md overflow-hidden"
            style={{ borderColor: "#e2e8f0" }}
          >
            <div
              className="px-4 py-3 border-b flex items-center justify-between"
              style={{ borderColor: "#e2e8f0" }}
            >
              <div className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
                Requirements Traceability Matrix
              </div>
              <div
                className="text-[10px] px-2 py-0.5 rounded"
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  fontWeight: 600,
                }}
              >
                {rtBadge}
              </div>
            </div>

            <div className="p-4">
              <div className="flex gap-2 mb-4">
                {model.getRtVariants().map((v) => (
                  <RamProjectTab
                    key={v.id}
                    active={rtVariant === v.id}
                    label={v.label}
                    onClick={() => setRtVariant(v.id)}
                  />
                ))}
              </div>

              <div className="overflow-auto">
                <table
                  className="w-full"
                  style={{ borderCollapse: "collapse" }}
                >
                  <thead>
                    <tr>
                      {[
                        { label: "ID", w: 60 },
                        { label: "Stakeholder Problem", w: 240 },
                        { label: "Requirement Defined", w: 240 },
                        { label: "Feature Built", w: 220 },
                        { label: "Status", w: 120 },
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
                    {rtRows.map((r) => (
                      <tr key={r.id}>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              fontFamily: "var(--font-ibm-mono)",
                              fontSize: "10px",
                              color: "#94a3b8",
                              fontWeight: 500,
                            }}
                          >
                            {r.id}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              color: "#475569",
                              lineHeight: 1.5,
                              fontSize: "12px",
                            }}
                          >
                            {r.problem}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              color: "#0f172a",
                              fontWeight: 500,
                              lineHeight: 1.5,
                              fontSize: "12px",
                            }}
                          >
                            {r.requirement}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <div
                            style={{
                              color: "#475569",
                              lineHeight: 1.5,
                              fontFamily: "var(--font-ibm-mono)",
                              fontSize: "11px",
                            }}
                          >
                            {r.feature}
                          </div>
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          <RtStatus value={r.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div
                className="mt-4 rounded-md border px-4 py-3"
                style={{
                  background: "#f8fafc",
                  borderColor: "#e2e8f0",
                  borderLeft: "3px solid #1d4ed8",
                  borderRadius: "0 4px 4px 0",
                  fontSize: "11px",
                  color: "#475569",
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: "#0f172a" }}>{rtInsight.title}:</strong>{" "}
                {rtInsight.body}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "sfv" && (
        <div>
          <div
            className="text-xs italic"
            style={{
              color: "#94a3b8",
              marginBottom: "14px",
              padding: "8px 12px",
              borderLeft: "2px solid #bfdbfe",
              background: "#eff6ff",
              borderRadius: "0 4px 4px 0",
            }}
          >
            The 19 BorrowStatus enum states shown as a clickable flow diagram.
            Click any state node to see its trigger, valid transitions, and
            business rule.
          </div>

          <div
            className="bg-white border rounded-md overflow-hidden"
            style={{ borderColor: "#e2e8f0" }}
          >
            <div
              className="px-4 py-3 border-b"
              style={{ borderColor: "#e2e8f0" }}
            >
              <div className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
                Status Flow Visualizer
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: "#475569", letterSpacing: "0.04em" }}
                >
                  Filter
                </span>
                {statusFilters.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSfvFilter(f.id)}
                    className="px-3 py-1.5 text-[11px] rounded border"
                    style={{
                      borderColor: sfvFilter === f.id ? "#1d4ed8" : "#e2e8f0",
                      background: sfvFilter === f.id ? "#1d4ed8" : "#ffffff",
                      color: sfvFilter === f.id ? "#ffffff" : "#475569",
                      fontWeight: 500,
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div
                className="rounded-md border p-5 overflow-x-auto"
                style={{
                  background: "#f0f2f5",
                  borderColor: "#e2e8f0",
                  minHeight: "280px",
                }}
              >
                <div className="flex gap-4 items-start">
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#94a3b8] mb-1">
                      Entry
                    </div>
                    {filteredStatusNodes
                      .filter(
                        (n) =>
                          n.node.id === "PENDING" || n.node.id === "RESERVED",
                      )
                      .map(({ node, hidden }) => (
                        <StateNodeButton
                          key={node.id}
                          node={node}
                          active={activeNode === node.id}
                          hidden={hidden}
                          onClick={() => setActiveNode(node.id)}
                        />
                      ))}
                  </div>

                  <div
                    className="flex items-center text-[#94a3b8] text-xl"
                    style={{ marginTop: "32px" }}
                  >
                    →
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#94a3b8] mb-1">
                      Review
                    </div>
                    {filteredStatusNodes
                      .filter((n) => n.node.id === "APPROVED")
                      .map(({ node, hidden }) => (
                        <StateNodeButton
                          key={node.id}
                          node={node}
                          active={activeNode === node.id}
                          hidden={hidden}
                          onClick={() => setActiveNode(node.id)}
                        />
                      ))}
                  </div>

                  <div
                    className="flex items-center text-[#94a3b8] text-xl"
                    style={{ marginTop: "32px" }}
                  >
                    →
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#94a3b8] mb-1">
                      Active
                    </div>
                    {filteredStatusNodes
                      .filter(
                        (n) =>
                          n.node.id === "BORROWED" || n.node.id === "OVERDUE",
                      )
                      .map(({ node, hidden }) => (
                        <StateNodeButton
                          key={node.id}
                          node={node}
                          active={activeNode === node.id}
                          hidden={hidden}
                          onClick={() => setActiveNode(node.id)}
                        />
                      ))}
                  </div>

                  <div
                    className="flex items-center text-[#94a3b8] text-xl"
                    style={{ marginTop: "32px" }}
                  >
                    →
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#94a3b8] mb-1">
                      Renewal
                    </div>
                    {filteredStatusNodes
                      .filter(
                        (n) =>
                          n.node.id === "RENEWAL_REQUESTED" ||
                          n.node.id === "RENEWAL_APPROVED" ||
                          n.node.id === "RENEWAL_DENIED",
                      )
                      .map(({ node, hidden }) => (
                        <StateNodeButton
                          key={node.id}
                          node={node}
                          active={activeNode === node.id}
                          hidden={hidden}
                          onClick={() => setActiveNode(node.id)}
                        />
                      ))}
                  </div>

                  <div
                    className="flex items-center text-[#94a3b8] text-xl"
                    style={{ marginTop: "32px" }}
                  >
                    →
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#94a3b8] mb-1">
                      Terminal
                    </div>
                    {filteredStatusNodes
                      .filter(
                        (n) =>
                          n.node.id === "RETURNED" ||
                          n.node.id === "REJECTED" ||
                          n.node.id === "CANCELLED" ||
                          n.node.id === "LOST" ||
                          n.node.id === "DAMAGED" ||
                          n.node.id === "FORFEITED",
                      )
                      .map(({ node, hidden }) => (
                        <StateNodeButton
                          key={node.id}
                          node={node}
                          active={activeNode === node.id}
                          hidden={hidden}
                          onClick={() => setActiveNode(node.id)}
                        />
                      ))}
                  </div>
                </div>
              </div>

              <div
                className="mt-3 rounded-md border p-4"
                style={{ borderColor: "#e2e8f0", background: "#ffffff" }}
              >
                <div className="text-xs font-bold text-[#0f172a] mb-2">
                  {activeStatus.label}
                </div>
                <div className="grid md:grid-cols-3 gap-3">
                  {[
                    { k: "Trigger", v: activeStatus.trigger },
                    { k: "Can transition to", v: activeStatus.next },
                    { k: "Business rule", v: activeStatus.rule },
                  ].map((item) => (
                    <div key={item.k}>
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#94a3b8] mb-1">
                        {item.k}
                      </div>
                      <div className="text-xs text-[#475569] leading-relaxed">
                        {item.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex flex-wrap gap-4 mt-4 pt-4"
                style={{ borderTop: "1px solid #e2e8f0" }}
              >
                {[
                  { label: "Entry", meta: { bg: "#eff6ff", bd: "#bfdbfe" } },
                  { label: "Active", meta: { bg: "#f0fdf4", bd: "#bbf7d0" } },
                  { label: "Warning", meta: { bg: "#fef9c3", bd: "#fde68a" } },
                  { label: "Terminal", meta: { bg: "#fee2e2", bd: "#fecaca" } },
                  { label: "Renewal", meta: { bg: "#faf5ff", bd: "#e9d5ff" } },
                  { label: "Resolved", meta: { bg: "#f0f2f5", bd: "#e2e8f0" } },
                ].map((l) => (
                  <div
                    key={l.label}
                    className="flex items-center gap-2 text-xs text-[#475569]"
                  >
                    <span
                      className="inline-block"
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 2,
                        border: "1.5px solid",
                        background: l.meta.bg,
                        borderColor: l.meta.bd,
                      }}
                    />
                    {l.label}
                  </div>
                ))}
              </div>

              <div
                className="mt-4 rounded-md border px-4 py-3"
                style={{
                  background: "#faf5ff",
                  borderColor: "#e9d5ff",
                  fontSize: "11px",
                  color: "#6b21a8",
                  lineHeight: 1.6,
                }}
              >
                <strong>Why it matters:</strong> Every state is a business rule
                enforced at the data layer, not UI layer.
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "a11y" && (
        <div>
          <div
            className="text-xs italic"
            style={{
              color: "#94a3b8",
              marginBottom: "14px",
              padding: "8px 12px",
              borderLeft: "2px solid #bfdbfe",
              background: "#eff6ff",
              borderRadius: "0 4px 4px 0",
            }}
          >
            Public-facing systems require accessibility, performance, and trust.
            This module consolidates the old Public mode readiness content.
          </div>

          <PrintStyles />
          <div className="grid md:grid-cols-2 gap-4">
            <AccessibilityStatement />
            <KeyboardShortcutsHelp />
          </div>
        </div>
      )}
    </div>
  );
}
