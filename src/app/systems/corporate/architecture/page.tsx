"use client";

export default function CorporateArchitecturePage() {
  const systems = [
    {
      title: "KCMI Library Platform",
      badge: "Next.js · Prisma · MySQL",
      nodes: [
        { name: "Next.js UI", role: "Web App", primary: true },
        { name: "React Native", role: "Mobile App" },
        { name: "Next.js API", role: "REST Layer", primary: true },
        { name: "Prisma + MySQL", role: "Database" },
        { name: "Vercel", role: "Hosting", primary: true },
      ],
    },
    {
      title: "CHEDRO 12 Modernization",
      badge: "React · Laravel · PostgreSQL",
      nodes: [
        { name: "React UI", role: "Frontend", primary: true },
        { name: "Inertia.js", role: "Bridge" },
        { name: "Laravel", role: "API & Auth", primary: true },
        { name: "PostgreSQL", role: "Database" },
      ],
    },
  ];

  const decisions = [
    {
      q: "Colocated Next.js API Routes",
      a: "Kept frontend and API in one repository for shared TypeScript types and instant Vercel deployments.",
    },
    {
      q: "Type-Safe Schema with Prisma",
      a: "Used generated Prisma types so invalid status updates are caught at build time before reaching production.",
    },
    {
      q: "Role-Based Views",
      a: "Separated staff, manager, and admin permissions cleanly while keeping public feedback forms login-free.",
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a]">Architecture</h1>
        <p className="text-sm text-[#475569] mt-1">
          Practical system structure and key technical choices across projects.
        </p>
      </div>

      {systems.map((sys) => (
        <div
          key={sys.title}
          className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden"
        >
          <div className="px-5 py-3.5 border-b border-[#e2e8f0] bg-[#f8fafc] flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#0f172a]">
              {sys.title}
            </h2>
            <span className="text-[11px] font-medium text-[#1d4ed8] bg-[#dbeafe] px-2.5 py-0.5 rounded">
              {sys.badge}
            </span>
          </div>

          <div className="p-5 flex flex-wrap items-center gap-3">
            {sys.nodes.map((node, idx) => (
              <div key={node.name} className="flex items-center gap-3">
                <div
                  className="px-4 py-2.5 rounded-md border text-center min-w-[110px]"
                  style={{
                    background: node.primary ? "#eff6ff" : "#f8fafc",
                    borderColor: node.primary ? "#93c5fd" : "#e2e8f0",
                  }}
                >
                  <div className="text-xs font-semibold text-[#0f172a]">
                    {node.name}
                  </div>
                  <div className="text-[10px] text-[#64748b]">{node.role}</div>
                </div>
                {idx < sys.nodes.length - 1 && (
                  <span className="text-[#94a3b8] text-sm">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#e2e8f0] bg-[#f8fafc]">
          <h2 className="text-sm font-semibold text-[#0f172a]">
            Key Engineering Decisions
          </h2>
        </div>
        <div className="p-5 grid md:grid-cols-3 gap-4">
          {decisions.map((d) => (
            <div
              key={d.q}
              className="border border-[#e2e8f0] rounded-md p-4 bg-[#f8fafc]"
            >
              <div className="text-xs font-semibold text-[#2563eb] mb-1.5">
                {d.q}
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">{d.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
