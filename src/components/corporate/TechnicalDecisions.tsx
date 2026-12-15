export function TechnicalDecisionsPanel() {
  // The most important copyable content per content guide - reframed for BSA perspective
  const decisions = [
    {
      title: "Requirements drove schema-first — why Prisma",
      content:
        "Requirements revealed the schema had to be designed before any business logic was written. Type-safe queries eliminate a class of runtime errors entirely. The schema-first approach forced me to model relationships explicitly before writing business logic.",
    },
    {
      title: "Deployment constraint defined the stack — why Next.js",
      content:
        "Deployment constraints from the stakeholder context defined the architecture decision. Colocation of frontend and API reduced deployment complexity for a two-person team. One Vercel project, one codebase, zero server management overhead.",
    },
    {
      title: "Stakeholder analysis reduced roles — why 3 not 5",
      content:
        "Stakeholder interview revealed that students and teachers had identical access needs. Consolidating roles simplified the access matrix while preserving all required permissions.",
    },
  ];

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[#e2e8f0]">
        <h3 className="text-xs font-semibold text-[#1a1a2e] tracking-wide">
          Technical Decisions
        </h3>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-4">
          {decisions.map((decision) => (
            <div
              key={decision.title}
              className="border border-[#e2e8f0] rounded overflow-hidden"
            >
              <div className="px-3 py-2 border-b border-[#e2e8f0] bg-[#f8fafc]">
                <h4 className="text-xs font-semibold text-[#1a1a2e]">
                  {decision.title}
                </h4>
              </div>
              <p className="p-3 text-xs text-[#64748b] leading-relaxed">
                {decision.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
