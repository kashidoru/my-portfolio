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
    <div className="space-y-8">
      {/* Header */}
      <div className="pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[#2563eb] rounded-full" />
          <h1 className="text-2xl font-semibold text-[#0f172a]">
            {developerProfile.getName()}
          </h1>
        </div>
        <p className="text-sm text-[#64748b] ml-4">
          Workspace · Structured overview of projects, architecture, and technical details
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white border border-[#e2e8f0] rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8] mb-2">
              {s.label}
            </div>
            <div
              className="text-3xl font-bold leading-none mb-1"
              style={{ color: s.accent ? "#2563eb" : "#0f172a" }}
            >
              {s.value}
            </div>
            <div className="text-xs text-[#64748b] font-medium">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Module Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {modules.map((m) => (
          <Link
            key={m.title}
            href={m.href}
            className="group bg-white border border-[#e2e8f0] rounded-lg p-6 hover:border-[#2563eb] hover:shadow-lg transition-all duration-200 no-underline flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-1 w-6 bg-[#2563eb] rounded" />
                <h2 className="text-base font-semibold text-[#0f172a] group-hover:text-[#2563eb] transition-colors">
                  {m.title}
                </h2>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">{m.desc}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2563eb]">
              {m.cta}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
