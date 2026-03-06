"use client";

import { useMemo } from "react";

type TraceRow = {
  stakeholderProblem: string;
  requirement: string;
  feature: string;
  status: "Done" | "In Progress" | "Planned";
};

class RequirementsTraceModel {
  public getRows(): TraceRow[] {
    return [
      {
        stakeholderProblem: "Borrowers forget due dates and return late",
        requirement: "System must send due-date reminders",
        feature: "Due Soon / Overdue status + reminders hook",
        status: "Planned",
      },
      {
        stakeholderProblem: "Staff need faster processing of borrow approvals",
        requirement: "Centralize approval queue",
        feature: "Pending Approval list + status transitions",
        status: "Done",
      },
      {
        stakeholderProblem: "Confusing permissions cause incorrect actions",
        requirement: "Define role-based access per page",
        feature: "Role access matrix + guarded actions",
        status: "Done",
      },
      {
        stakeholderProblem: "No clear visibility of item lifecycle",
        requirement: "Track item state with explicit statuses",
        feature: "BorrowStatus enum + state machine transitions",
        status: "Done",
      },
      {
        stakeholderProblem: "Managers need audit evidence",
        requirement: "Log key actions",
        feature: "Activity log + exportable report",
        status: "In Progress",
      },
    ];
  }
}

function StatusPill({ value }: { value: TraceRow["status"] }) {
  const meta =
    value === "Done"
      ? {
          bg: "rgba(16,185,129,0.16)",
          border: "rgba(16,185,129,0.45)",
          color: "#a7f3d0",
        }
      : value === "In Progress"
        ? {
            bg: "rgba(251,191,36,0.10)",
            border: "rgba(251,191,36,0.35)",
            color: "rgba(253,230,138,0.95)",
          }
        : {
            bg: "rgba(231,239,233,0.03)",
            border: "rgba(231,239,233,0.16)",
            color: "rgba(231,239,233,0.70)",
          };

  return (
    <span
      className="inline-flex items-center justify-center px-2.5 h-7 rounded-md border text-[11px] font-semibold"
      style={{
        background: meta.bg,
        borderColor: meta.border,
        color: meta.color,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {value}
    </span>
  );
}

export function RequirementsTraceabilityTable() {
  const model = useMemo(() => new RequirementsTraceModel(), []);
  const rows = useMemo(() => model.getRows(), [model]);

  return (
    <div
      className="rounded-xl border"
      style={{
        borderColor: "rgba(231,239,233,0.12)",
        background: "rgba(231,239,233,0.03)",
      }}
    >
      <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(231,239,233,0.12)" }}>
        <div
          className="text-xs uppercase tracking-[0.22em] font-semibold"
          style={{ color: "rgba(167,243,208,0.92)" }}
        >
          Requirements Traceability
        </div>
        <div className="text-sm mt-2" style={{ color: "rgba(231,239,233,0.88)" }}>
          Stakeholder problem → requirement → feature built.
        </div>
      </div>

      <div className="p-4 overflow-auto">
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: "280px 280px 1fr 140px" }}
        >
          {[
            "Problem (stakeholder)",
            "Requirement",
            "Feature",
            "Status",
          ].map((h) => (
            <div
              key={h}
              className="text-[11px] uppercase tracking-[0.18em] font-semibold"
              style={{ color: "rgba(231,239,233,0.65)" }}
            >
              {h}
            </div>
          ))}

          {rows.map((r, idx) => (
            <div key={idx} className="contents">
              <div
                className="rounded-md border p-3"
                style={{
                  borderColor: "rgba(231,239,233,0.10)",
                  background: "rgba(231,239,233,0.02)",
                  color: "rgba(231,239,233,0.78)",
                  fontSize: "13px",
                  lineHeight: 1.35,
                }}
              >
                {r.stakeholderProblem}
              </div>
              <div
                className="rounded-md border p-3"
                style={{
                  borderColor: "rgba(231,239,233,0.10)",
                  background: "rgba(231,239,233,0.02)",
                  color: "rgba(231,239,233,0.78)",
                  fontSize: "13px",
                  lineHeight: 1.35,
                }}
              >
                {r.requirement}
              </div>
              <div
                className="rounded-md border p-3"
                style={{
                  borderColor: "rgba(231,239,233,0.10)",
                  background: "rgba(231,239,233,0.02)",
                  color: "rgba(231,239,233,0.78)",
                  fontSize: "13px",
                  lineHeight: 1.35,
                }}
              >
                {r.feature}
              </div>
              <div className="rounded-md border p-3 flex items-center justify-center" style={{ borderColor: "rgba(231,239,233,0.10)", background: "rgba(231,239,233,0.02)" }}>
                <StatusPill value={r.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
