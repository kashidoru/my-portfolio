"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Cloud,
  ArrowRight,
  Layers,
  Shield,
  Zap,
  AlertCircle,
} from "lucide-react";

interface TechProfile {
  category: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

const techProfiles: TechProfile[] = [
  {
    category: "Frontend",
    icon: <Code2 className="w-5 h-5" />,
    skills: ["Next.js 14", "React", "TypeScript", "Tailwind"],
    color: "#3b82f6",
  },
  {
    category: "Backend",
    icon: <Server className="w-5 h-5" />,
    skills: ["Next.js API", "Prisma ORM", "REST", "JWT"],
    color: "#10b981",
  },
  {
    category: "Database",
    icon: <Database className="w-5 h-5" />,
    skills: ["PostgreSQL", "MySQL", "Supabase"],
    color: "#8b5cf6",
  },
  {
    category: "Deployment",
    icon: <Cloud className="w-5 h-5" />,
    skills: ["Vercel", "Cloudinary", "CI/CD"],
    color: "#f59e0b",
  },
];

export function TechnicalProfileSidebar() {
  return (
    <div className="w-full">
      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#1a5fd8] mb-2.5 px-1">
        Tech Stack
      </p>
      <div className="flex flex-col gap-2">
        {techProfiles.map((profile) => (
          <motion.div
            key={profile.category}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/[0.08] rounded-md p-2.5"
          >
            <p
              className="text-[9px] font-bold uppercase tracking-wide mb-1.5"
              style={{ color: profile.color }}
            >
              {profile.category}
            </p>
            <div className="flex flex-wrap gap-1">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[10px] px-1.5 py-0.5 bg-white/[0.08] text-[#94a3b8] rounded-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function SystemArchitectureDiagram() {
  const steps = [
    { label: "Client", icon: <Code2 className="w-4 h-4" />, color: "#60a5fa" },
    {
      label: "Next.js",
      icon: <Layers className="w-4 h-4" />,
      color: "#34d399",
    },
    {
      label: "Prisma",
      icon: <Database className="w-4 h-4" />,
      color: "#a78bfa",
    },
    {
      label: "Supabase",
      icon: <Server className="w-4 h-4" />,
      color: "#fbbf24",
    },
    { label: "Vercel", icon: <Cloud className="w-4 h-4" />, color: "#f87171" },
  ];

  return (
    <div
      className="w-full p-4 rounded-xl border bg-opacity-5"
      style={{ borderColor: "var(--color-text-muted)" }}
    >
      <h3 className="text-xs uppercase tracking-wider mb-4 opacity-60">
        System Architecture
      </h3>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.label} className="flex items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: `${step.color}20`,
                  color: step.color,
                }}
              >
                {step.icon}
              </div>
              <span className="text-xs font-medium">{step.label}</span>
            </motion.div>
            {index < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 mx-2 opacity-30" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t text-xs opacity-60 flex items-center gap-4">
        <span className="flex items-center gap-1">
          <Shield className="w-3 h-3" /> CORS Enabled
        </span>
        <span className="flex items-center gap-1">
          <Zap className="w-3 h-3" /> Edge Deployed
        </span>
        <span className="flex items-center gap-1 text-amber-600">
          <AlertCircle className="w-3 h-3" /> Error boundary → Toast
        </span>
      </div>
    </div>
  );
}

export function APIReferencePanel() {
  // All 8 endpoints with auth requirements per content guide
  const endpoints = [
    {
      method: "GET",
      path: "/api/books",
      desc: "List books + availability",
      auth: "Public",
      authColor: "#6b7280",
    },
    {
      method: "GET",
      path: "/api/books/:id",
      desc: "Single book + copy status",
      auth: "Public",
      authColor: "#6b7280",
    },
    {
      method: "POST",
      path: "/api/borrow",
      desc: "Create transaction",
      auth: "JWT Required",
      authColor: "#f59e0b",
    },
    {
      method: "PATCH",
      path: "/api/borrow/:id/return",
      desc: "Mark returned",
      auth: "JWT Required",
      authColor: "#f59e0b",
    },
    {
      method: "GET",
      path: "/api/reservations",
      desc: "User's reservations",
      auth: "JWT Required",
      authColor: "#f59e0b",
    },
    {
      method: "POST",
      path: "/api/auth/login",
      desc: "Authenticate",
      auth: "Public",
      authColor: "#6b7280",
    },
    {
      method: "GET",
      path: "/api/users",
      desc: "List users (admin)",
      auth: "JWT + Admin",
      authColor: "#ef4444",
    },
    {
      method: "DELETE",
      path: "/api/books/:id",
      desc: "Remove book",
      auth: "JWT + Admin",
      authColor: "#ef4444",
    },
  ];

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between">
        <h3 className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
          API Reference
        </h3>
      </div>
      <div className="p-4">
        {/* Header row */}
        <div className="flex items-center gap-3 pb-2 border-b border-[#f1f5f9] text-[10px] font-bold uppercase tracking-wide text-[#94a3b8]">
          <span className="w-16 text-center">Method</span>
          <span className="flex-1">Route</span>
          <span className="flex-1">Description</span>
          <span className="w-24 text-right">Auth</span>
        </div>

        {/* Endpoint rows */}
        {endpoints.map((ep) => (
          <div
            key={ep.path}
            className="flex items-start gap-3 py-2.5 border-b border-[#f1f5f9] last:border-b-0 text-xs"
          >
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wide w-16 text-center"
              style={{
                backgroundColor:
                  ep.method === "GET"
                    ? "#dbeafe"
                    : ep.method === "POST"
                      ? "#dcfce7"
                      : ep.method === "PATCH"
                        ? "#fef9c3"
                        : "#fee2e2",
                color:
                  ep.method === "GET"
                    ? "#1d4ed8"
                    : ep.method === "POST"
                      ? "#166534"
                      : ep.method === "PATCH"
                        ? "#854d0e"
                        : "#991b1b",
              }}
            >
              {ep.method}
            </span>
            <code className="font-mono text-xs font-semibold text-[#1a1a2e] flex-1">
              {ep.path}
            </code>
            <span className="text-xs text-[#64748b] flex-1">{ep.desc}</span>
            <span
              className="text-[10px] px-2 py-0.5 rounded w-24 text-right"
              style={{
                backgroundColor:
                  ep.auth === "Public"
                    ? "#f1f5f9"
                    : ep.auth === "JWT Required"
                      ? "#fef9c3"
                      : "#fee2e2",
                color: ep.authColor,
              }}
            >
              {ep.auth}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DatabaseSchemaSection() {
  // All 19 enum values as per content guide
  const borrowStatusEnum = [
    "PENDING",
    "APPROVED",
    "BORROWED",
    "OVERDUE",
    "RETURNED",
    "CANCELLED",
    "RESERVED",
    "LOST",
    "DAMAGED",
    "RENEWAL_REQUESTED",
    "RENEWAL_APPROVED",
    "RENEWAL_DENIED",
    "WAITLISTED",
    "EXPIRED",
    "FINED",
    "PAID",
    "ARCHIVED",
    "MAINTENANCE",
    "REPLACEMENT_REQUESTED",
  ];

  const models = [
    {
      name: "User",
      fields: [
        { name: "id", type: "Int", attr: "@id" },
        { name: "name", type: "String" },
        { name: "email", type: "String", attr: "@unique" },
        { name: "role", type: "Role", attr: "enum" },
        { name: "borrows", type: "Borrow[]", attr: "relation" },
      ],
    },
    {
      name: "Book",
      fields: [
        { name: "id", type: "Int", attr: "@id" },
        { name: "title", type: "String" },
        { name: "author", type: "String" },
        { name: "isbn", type: "String", attr: "@unique" },
        { name: "copies", type: "BookCopy[]", attr: "relation" },
      ],
    },
    {
      name: "BookCopy",
      fields: [
        { name: "id", type: "Int", attr: "@id" },
        { name: "bookId", type: "Int", attr: "→ Book" },
        { name: "status", type: "BorrowStatus", attr: "enum" },
        { name: "borrows", type: "Borrow[]", attr: "relation" },
      ],
    },
    {
      name: "Borrow",
      fields: [
        { name: "id", type: "Int", attr: "@id" },
        { name: "userId", type: "Int", attr: "→ User" },
        { name: "copyId", type: "Int", attr: "→ BookCopy" },
        { name: "borrowedAt", type: "DateTime" },
        { name: "returnedAt", type: "DateTime?" },
        { name: "dueDate", type: "DateTime" },
        { name: "status", type: "BorrowStatus", attr: "enum" },
      ],
    },
  ];

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[#e2e8f0]">
        <h3 className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
          Database Schema
        </h3>
      </div>
      <div className="p-4">
        {/* Model cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-[#f8fafc] border border-[#e2e8f0] rounded overflow-hidden"
            >
              <div className="bg-[#1e2532] text-[#93c5fd] px-3 py-2 text-xs font-bold tracking-wide font-mono">
                {model.name}
              </div>
              {model.fields.map((field) => (
                <div
                  key={field.name}
                  className="px-3 py-1 text-[10px] font-mono border-b border-[#e2e8f0] last:border-b-0 flex justify-between text-[#475569]"
                >
                  <span>{field.name}</span>
                  <span
                    className={
                      field.attr?.includes("→")
                        ? "text-[#0891b2]"
                        : "text-[#7c3aed]"
                    }
                  >
                    {field.type}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Enum section */}
        <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded p-3">
          <div className="text-xs font-bold tracking-wide text-[#1a1a2e] mb-2">
            ENUM — BorrowStatus ({borrowStatusEnum.length} states)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {borrowStatusEnum.map((status) => (
              <span
                key={status}
                className="text-[10px] px-2 py-0.5 bg-[#1e2532] text-[#93c5fd] rounded-sm font-mono"
              >
                {status}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
