export function TechnicalDecisionsPanel() {
  // The most important copyable content per content guide
  const decisions = [
    {
      title: "Prisma over raw SQL",
      content: "Type-safe queries eliminate a class of runtime errors entirely. The schema-first approach forced me to model relationships explicitly before writing business logic."
    },
    {
      title: "Next.js API routes over Express",
      content: "Colocation of frontend and API reduced deployment complexity for a two-person team. One Vercel project, one codebase, zero server management overhead."
    },
    {
      title: "Supabase over self-hosted Postgres",
      content: "Built-in auth, row-level security, and managed backups at zero cost during development. Faster to ship, safer for student data without extra infrastructure."
    }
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
            <div key={decision.title} className="border border-[#e2e8f0] rounded overflow-hidden">
              <div className="px-3 py-2 border-b border-[#e2e8f0] bg-[#f8fafc]">
                <h4 className="text-xs font-semibold text-[#1a1a2e]">
                  Why {decision.title}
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
