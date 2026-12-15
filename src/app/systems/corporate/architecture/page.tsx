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
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[#2563eb] rounded-full" />
          <h1 className="text-2xl font-semibold text-[#0f172a]">Architecture</h1>
        </div>
        <p className="text-sm text-[#64748b] ml-4">
          System structure, technical stack, and key engineering decisions across projects
        </p>
      </div>

      {systems.map((sys) => (
        <div
          key={sys.title}
          className="bg-white border border-[#e2e8f0] rounded-lg overflow-hidden hover:shadow-md transition-shadow"
        >
          <div className="px-6 py-4 border-b border-[#e2e8f0] bg-gradient-to-r from-[#f8fafc] to-white flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#0f172a]">
              {sys.title}
            </h2>
            <span className="text-xs font-semibold text-[#1d4ed8] bg-[#dbeafe] px-3 py-1 rounded-full">
              {sys.badge}
            </span>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-3">
              {sys.nodes.map((node, idx) => (
                <div key={node.name} className="flex items-center gap-3">
                  <div
                    className="px-5 py-3 rounded-lg border text-center min-w-[120px] shadow-sm"
                    style={{
                      background: node.primary ? "#eff6ff" : "#f8fafc",
                      borderColor: node.primary ? "#93c5fd" : "#e2e8f0",
                    }}
                  >
                    <div className="text-sm font-semibold text-[#0f172a]">
                      {node.name}
                    </div>
                    <div className="text-xs text-[#64748b] mt-1">{node.role}</div>
                  </div>
                  {idx < sys.nodes.length - 1 && (
                    <svg className="w-5 h-5 text-[#94a3b8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className="bg-white border border-[#e2e8f0] rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e2e8f0] bg-gradient-to-r from-[#f8fafc] to-white">
          <h2 className="text-base font-semibold text-[#0f172a]">
            Key Engineering Decisions
          </h2>
        </div>
        <div className="p-6 grid md:grid-cols-3 gap-5">
          {decisions.map((d) => (
            <div
              key={d.q}
              className="border border-[#e2e8f0] rounded-lg p-5 bg-[#f8fafc] hover:border-[#2563eb] transition-colors"
            >
              <div className="text-xs font-semibold text-[#2563eb] mb-2 uppercase tracking-wider">
                {d.q}
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">{d.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
