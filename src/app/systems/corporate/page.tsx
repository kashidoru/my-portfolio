"use client";

import Link from "next/link";
import { developerProfile } from "@/models/PortfolioData";

export default function CorporateOverviewPage() {
  const stats = [
    { label: "Projects", value: "3", sub: "Web & mobile builds", accent: true },
    { label: "Live Clients", value: "2", sub: "Production usage" },
    { label: "Core Stack", value: "Next.js", sub: "React · TypeScript" },
    { label: "Deployment", value: "Vercel", sub: "CI/CD ready" },
  ];

  const modules = [
    {
      title: "Projects",
      desc: "Shipped web applications, UI previews, outcomes, and live links.",
      cta: "View projects →",
      href: "/systems/corporate/projects",
    },
    {
      title: "Architecture",
      desc: "System structure, frontend/API boundaries, and practical tradeoffs.",
      cta: "Open architecture →",
      href: "/systems/corporate/architecture",
    },
    {
      title: "About",
      desc: "Background, internship experience, and core web engineering stack.",
      cta: "Read profile →",
      href: "/systems/corporate/about",
    },
    {
      title: "Contact",
      desc: "Direct email, GitHub profile, and availability for Web Developer roles.",
      cta: "Get in touch →",
      href: "/systems/corporate/contact",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a]">
          {developerProfile.getName()} — Workspace
        </h1>
        <p className="text-sm text-[#475569] mt-1">
          Structured overview of projects, architecture, and contact details.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white border border-[#e2e8f0] rounded-md p-4"
          >
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#64748b] mb-1.5">
              {s.label}
            </div>
            <div
              className="text-2xl font-bold leading-none mb-1 font-mono"
              style={{ color: s.accent ? "#2563eb" : "#0f172a" }}
            >
              {s.value}
            </div>
            <div className="text-xs text-[#64748b]">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {modules.map((m) => (
          <div
            key={m.title}
            className="bg-white border border-[#e2e8f0] rounded-md p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <h2 className="text-sm font-semibold text-[#0f172a] mb-1.5">
                {m.title}
              </h2>
              <p className="text-xs text-[#475569] leading-relaxed">{m.desc}</p>
            </div>
            <Link
              href={m.href}
              className="inline-block w-fit text-xs font-semibold bg-[#2563eb] text-white px-4 py-2 rounded no-underline hover:bg-[#1d4ed8] transition-colors"
            >
              {m.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
