"use client";

import { useMemo } from "react";

type ApiMethod = "GET" | "POST" | "PATCH" | "DELETE";

type ApiAuth = "Public" | "JWT" | "Librarian";

type ApiRow = {
  method: ApiMethod;
  route: string;
  desc: string;
  detail: string;
  auth: ApiAuth;
};

type ModelField = {
  name: string;
  type: string;
  rel?: boolean;
};

type SchemaModel = {
  header: string;
  fields: ModelField[];
};

class CorporateApiDatabasePageModel {
  public getHeader(): { title: string; subtitle: string } {
    return {
      title: "API & Database",
      subtitle:
        "Reference documentation for KCMI system endpoints and schema models.",
    };
  }

  public getApiPanel(): { title: string; badge: string; rows: ApiRow[] } {
    return {
      title: "API Reference",
      badge: "KCMI System · 12 endpoints",
      rows: [
        {
          method: "GET",
          route: "/api/books",
          desc: "List all books with availability status",
          detail: "Returns catalogue with copy counts",
          auth: "Public",
        },
        {
          method: "GET",
          route: "/api/books/:id",
          desc: "Get single book with copy availability",
          detail: "Includes all copies and status",
          auth: "Public",
        },
        {
          method: "POST",
          route: "/api/borrow",
          desc: "Create borrow transaction",
          detail: "Updates copy status → BORROWED",
          auth: "JWT",
        },
        {
          method: "PATCH",
          route: "/api/borrow/:id/return",
          desc: "Mark book returned",
          detail: "Triggers status enum update",
          auth: "JWT",
        },
        {
          method: "GET",
          route: "/api/reservations",
          desc: "List user's reservations",
          detail: "Filtered by authenticated user",
          auth: "JWT",
        },
        {
          method: "POST",
          route: "/api/reservations",
          desc: "Create book reservation",
          detail: "Sets status → RESERVED",
          auth: "JWT",
        },
        {
          method: "POST",
          route: "/api/auth/login",
          desc: "Authenticate, returns JWT",
          detail: "Validates credentials, issues token",
          auth: "Public",
        },
        {
          method: "PATCH",
          route: "/api/borrow/:id/approve",
          desc: "Librarian approves borrow request",
          detail: "Status: PENDING → APPROVED",
          auth: "Librarian",
        },
      ],
    };
  }

  public getSchemaPanel(): {
    title: string;
    badge: string;
    models: SchemaModel[];
    enumLines: string[];
    enumNote: string;
  } {
    return {
      title: "Database Schema",
      badge: "18 models · MySQL · Prisma",
      models: [
        {
          header: "model User",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "name", type: "String" },
            { name: "email", type: "String @unique" },
            { name: "role", type: "Role" },
            { name: "borrows", type: "→ Borrow[]", rel: true },
          ],
        },
        {
          header: "model Book",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "title", type: "String" },
            { name: "isbn", type: "String @unique" },
            { name: "copies", type: "→ BookCopy[]", rel: true },
            { name: "categories", type: "→ Category[]", rel: true },
          ],
        },
        {
          header: "model BookCopy",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "bookId", type: "→ Book", rel: true },
            { name: "status", type: "BorrowStatus" },
            { name: "borrows", type: "→ Borrow[]", rel: true },
          ],
        },
        {
          header: "model Borrow",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "userId", type: "→ User", rel: true },
            { name: "copyId", type: "→ BookCopy", rel: true },
            { name: "borrowedAt", type: "DateTime" },
            { name: "returnedAt", type: "DateTime?" },
            { name: "status", type: "BorrowStatus" },
          ],
        },
        {
          header: "model Reservation",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "userId", type: "→ User", rel: true },
            { name: "bookId", type: "→ Book", rel: true },
            { name: "status", type: "BorrowStatus" },
            { name: "reservedAt", type: "DateTime" },
          ],
        },
        {
          header: "model Notification",
          fields: [
            { name: "id", type: "Int @id" },
            { name: "userId", type: "→ User", rel: true },
            { name: "message", type: "String" },
            { name: "read", type: "Boolean" },
            { name: "createdAt", type: "DateTime" },
          ],
        },
      ],
      enumLines: [
        "PENDING · APPROVED · BORROWED · OVERDUE · RETURNED · RETURNED_LATE ·",
        "CANCELLED · REJECTED · RESERVED · RESERVATION_READY · RESERVATION_EXPIRED ·",
        "LOST · DAMAGED · UNDER_REVIEW · RENEWAL_REQUESTED · RENEWED ·",
        "PARTIAL_RETURN · CONFISCATED · ARCHIVED",
      ],
      enumNote: "// 19 total states",
    };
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

function PanelShell({
  title,
  badge,
  children,
  bodyPadding,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
  bodyPadding?: string;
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
      <div style={{ padding: bodyPadding ?? "16px 18px" }}>{children}</div>
    </div>
  );
}

function MethodPill({ method }: { method: ApiMethod }) {
  const meta =
    method === "GET"
      ? { bg: "#dcfce7", fg: "#166534" }
      : method === "POST"
        ? { bg: "#dbeafe", fg: "#1d4ed8" }
        : method === "PATCH"
          ? { bg: "#fef3c7", fg: "#92400e" }
          : { bg: "#fee2e2", fg: "#991b1b" };

  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 7px",
        fontSize: "10px",
        fontWeight: 700,
        borderRadius: "3px",
        fontFamily: "var(--font-ibm-mono)",
        textAlign: "center",
        background: meta.bg,
        color: meta.fg,
      }}
    >
      {method}
    </span>
  );
}

function AuthPill({ auth }: { auth: ApiAuth }) {
  const meta =
    auth === "Public"
      ? { bg: "#dcfce7", fg: "#166534" }
      : auth === "JWT"
        ? { bg: "#dbeafe", fg: "#1d4ed8" }
        : { bg: "#ede9fe", fg: "#6d28d9" };

  return (
    <span
      style={{
        fontSize: "10px",
        padding: "2px 7px",
        borderRadius: "3px",
        fontWeight: 600,
        textAlign: "center",
        background: meta.bg,
        color: meta.fg,
      }}
    >
      {auth}
    </span>
  );
}

function ApiRowView({ row, header }: { row: ApiRow; header?: boolean }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "64px 1fr 200px 80px",
        gap: "12px",
        padding: "10px 14px",
        borderBottom: header ? "none" : "1px solid #e2e8f0",
        alignItems: "center",
        background: header ? "#0f172a" : "transparent",
        color: header ? "#ffffff" : undefined,
        fontSize: header ? "10px" : undefined,
        fontWeight: header ? 600 : undefined,
        letterSpacing: header ? "0.08em" : undefined,
        textTransform: header ? "uppercase" : undefined,
      }}
    >
      {header ? (
        <>
          <div>Method</div>
          <div>Route</div>
          <div>Description</div>
          <div>Auth</div>
        </>
      ) : (
        <>
          <div>
            <MethodPill method={row.method} />
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-ibm-mono)",
                fontSize: "12px",
                fontWeight: 500,
                color: "#0f172a",
              }}
            >
              {row.route}
            </div>
            <div
              style={{ fontSize: "11px", color: "#475569", marginTop: "2px" }}
            >
              {row.desc}
            </div>
          </div>
          <div style={{ fontSize: "12px", color: "#475569" }}>{row.detail}</div>
          <div>
            <AuthPill auth={row.auth} />
          </div>
        </>
      )}
    </div>
  );
}

function SchemaCard({ model }: { model: SchemaModel }) {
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
          padding: "8px 12px",
          background: "#0f172a",
          fontFamily: "var(--font-ibm-mono)",
          fontSize: "11px",
          fontWeight: 500,
          color: "#93c5fd",
        }}
      >
        {model.header}
      </div>
      {model.fields.map((f, idx) => (
        <div
          key={`${model.header}-${f.name}-${idx}`}
          style={{
            padding: "5px 12px",
            borderBottom:
              idx === model.fields.length - 1 ? "none" : "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "11px",
          }}
        >
          <span
            style={{ fontFamily: "var(--font-ibm-mono)", color: "#0f172a" }}
          >
            {f.name}
          </span>
          <span
            style={{
              fontFamily: "var(--font-ibm-mono)",
              color: f.rel ? "#6d28d9" : "#2563eb",
              fontSize: "10px",
            }}
          >
            {f.type}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function CorporateApiDatabasePage() {
  const model = useMemo(() => new CorporateApiDatabasePageModel(), []);
  const header = useMemo(() => model.getHeader(), [model]);
  const api = useMemo(() => model.getApiPanel(), [model]);
  const schema = useMemo(() => model.getSchemaPanel(), [model]);

  return (
    <div>
      <PageHeader title={header.title} subtitle={header.subtitle} />

      <PanelShell title={api.title} badge={api.badge} bodyPadding="0">
        <ApiRowView
          header
          row={{
            method: "GET",
            route: "",
            desc: "",
            detail: "",
            auth: "Public",
          }}
        />
        {api.rows.map((r) => (
          <ApiRowView key={`${r.method}-${r.route}`} row={r} />
        ))}
      </PanelShell>

      <PanelShell title={schema.title} badge={schema.badge}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
          }}
        >
          {schema.models.map((m) => (
            <SchemaCard key={m.header} model={m} />
          ))}
        </div>

        <div
          style={{
            padding: "12px 14px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "6px",
            fontFamily: "var(--font-ibm-mono)",
            fontSize: "11px",
            color: "#475569",
            marginTop: "12px",
            lineHeight: 1.8,
          }}
        >
          <strong style={{ color: "#2563eb" }}>enum BorrowStatus</strong> {"{"}
          <br />
          {schema.enumLines.map((l) => (
            <div key={l}>
              &nbsp;&nbsp;{l}
              <br />
            </div>
          ))}
          {"}"} <span style={{ color: "#94a3b8" }}>{schema.enumNote}</span>
        </div>
      </PanelShell>
    </div>
  );
}
