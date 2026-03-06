"use client";

import { useMemo, useState } from "react";

type Role = "Admin" | "Staff" | "Manager" | "Public";
type SystemVariant = "kcmi" | "rental";

type MatrixRow = {
  area: string;
  actions: string;
  access: Record<Role, boolean>;
};

class RoleAccessMatrixModel {
  public getVariants(): { id: SystemVariant; label: string; subtitle: string }[] {
    return [
      {
        id: "kcmi",
        label: "KCMI Library",
        subtitle: "Borrowing workflow + catalog + staff operations",
      },
      {
        id: "rental",
        label: "Dress Rental",
        subtitle: "Reservations + inventory + payments",
      },
    ];
  }

  public getRoles(): Role[] {
    return ["Admin", "Staff", "Manager", "Public"]; 
  }

  public getRows(variant: SystemVariant): MatrixRow[] {
    if (variant === "kcmi") {
      return [
        {
          area: "Catalog",
          actions: "Browse/search, view availability",
          access: { Admin: true, Staff: true, Manager: true, Public: true },
        },
        {
          area: "Borrow requests",
          actions: "Submit request, review, approve/reject",
          access: { Admin: true, Staff: true, Manager: true, Public: false },
        },
        {
          area: "Circulation",
          actions: "Mark picked up, returned, inspect condition",
          access: { Admin: true, Staff: true, Manager: true, Public: false },
        },
        {
          area: "Inventory",
          actions: "Add books, manage copies, archive",
          access: { Admin: true, Staff: false, Manager: true, Public: false },
        },
        {
          area: "Reports",
          actions: "Borrow metrics, overdue list, activity logs",
          access: { Admin: true, Staff: true, Manager: true, Public: false },
        },
      ];
    }

    return [
      {
        area: "Storefront",
        actions: "Browse items, view availability",
        access: { Admin: true, Staff: true, Manager: true, Public: true },
      },
      {
        area: "Reservations",
        actions: "Create inquiry, confirm sizing, reserve dates",
        access: { Admin: true, Staff: true, Manager: true, Public: true },
      },
      {
        area: "Payments",
        actions: "Record deposits, settle balance, refunds",
        access: { Admin: true, Staff: true, Manager: true, Public: false },
      },
      {
        area: "Inventory",
        actions: "Track condition, stock levels, availability",
        access: { Admin: true, Staff: true, Manager: true, Public: false },
      },
      {
        area: "Operations",
        actions: "Pickup/return checklist, late fees",
        access: { Admin: true, Staff: true, Manager: true, Public: false },
      },
    ];
  }
}

function Cell({ value }: { value: boolean }) {
  return (
    <div
      className="h-9 rounded-md flex items-center justify-center border"
      style={{
        borderColor: value
          ? "rgba(16,185,129,0.40)"
          : "rgba(231,239,233,0.12)",
        background: value
          ? "rgba(16,185,129,0.12)"
          : "rgba(231,239,233,0.02)",
        color: value ? "#a7f3d0" : "rgba(231,239,233,0.35)",
        fontWeight: 700,
        fontSize: "12px",
      }}
    >
      {value ? "Yes" : "—"}
    </div>
  );
}

export function RoleAccessMatrix() {
  const model = useMemo(() => new RoleAccessMatrixModel(), []);
  const variants = useMemo(() => model.getVariants(), [model]);
  const roles = useMemo(() => model.getRoles(), [model]);

  const [variant, setVariant] = useState<SystemVariant>("kcmi");
  const rows = useMemo(() => model.getRows(variant), [model, variant]);

  const currentMeta = variants.find((v) => v.id === variant)!;

  return (
    <div
      className="rounded-xl border"
      style={{
        borderColor: "rgba(231,239,233,0.12)",
        background: "rgba(231,239,233,0.03)",
      }}
    >
      <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(231,239,233,0.12)" }}>
        <div className="flex items-start justify-between gap-6">
          <div>
            <div
              className="text-xs uppercase tracking-[0.22em] font-semibold"
              style={{ color: "rgba(167,243,208,0.92)" }}
            >
              Role Access Matrix
            </div>
            <div className="text-sm mt-2" style={{ color: "rgba(231,239,233,0.88)" }}>
              Before I design a page, I map who can see it and what they can do on it.
            </div>
            <div className="text-xs mt-2" style={{ color: "rgba(231,239,233,0.65)" }}>
              Toggle artifacts between KCMI and Dress Rental.
            </div>
          </div>

          <div className="flex items-center gap-2">
            {variants.map((v) => {
              const active = v.id === variant;
              return (
                <button
                  key={v.id}
                  onClick={() => setVariant(v.id)}
                  className="px-3 py-2 rounded-md border text-xs font-semibold"
                  style={{
                    borderColor: active
                      ? "rgba(16,185,129,0.55)"
                      : "rgba(231,239,233,0.14)",
                    background: active
                      ? "rgba(16,185,129,0.16)"
                      : "rgba(231,239,233,0.03)",
                    color: active ? "#a7f3d0" : "rgba(231,239,233,0.75)",
                  }}
                >
                  {v.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 text-xs" style={{ color: "rgba(231,239,233,0.70)" }}>
          <span style={{ fontWeight: 700, color: "rgba(231,239,233,0.88)" }}>
            Current:
          </span>{" "}
          {currentMeta.label} — {currentMeta.subtitle}
        </div>
      </div>

      <div className="p-4">
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: "220px 1fr repeat(4, 96px)" }}
        >
          <div
            className="text-[11px] uppercase tracking-[0.18em] font-semibold px-2"
            style={{ color: "rgba(231,239,233,0.65)" }}
          >
            Area
          </div>
          <div
            className="text-[11px] uppercase tracking-[0.18em] font-semibold px-2"
            style={{ color: "rgba(231,239,233,0.65)" }}
          >
            Actions
          </div>
          {roles.map((r) => (
            <div
              key={r}
              className="text-[11px] uppercase tracking-[0.18em] font-semibold text-center"
              style={{ color: "rgba(231,239,233,0.65)" }}
            >
              {r}
            </div>
          ))}

          {rows.map((row) => (
            <div
              key={row.area}
              className="contents"
            >
              <div
                className="px-2 py-2 rounded-md border"
                style={{
                  borderColor: "rgba(231,239,233,0.10)",
                  background: "rgba(231,239,233,0.02)",
                  color: "rgba(231,239,233,0.85)",
                  fontSize: "13px",
                  fontWeight: 650,
                }}
              >
                {row.area}
              </div>
              <div
                className="px-2 py-2 rounded-md border"
                style={{
                  borderColor: "rgba(231,239,233,0.10)",
                  background: "rgba(231,239,233,0.02)",
                  color: "rgba(231,239,233,0.70)",
                  fontSize: "13px",
                  lineHeight: 1.35,
                }}
              >
                {row.actions}
              </div>
              {roles.map((r) => (
                <Cell key={`${row.area}-${r}`} value={row.access[r]} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
