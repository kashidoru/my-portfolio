"use client";

class BrandChoicesModel {
  public getEntries() {
    return [
      {
        num: "01",
        project: "KCMI Library System",
        tag: "Full-Stack",
        question: "Why Next.js full-stack over a separate Express backend?",
        answer:
          "Colocating UI and API routes in one Next.js codebase meant faster iteration, shared TypeScript types, and zero-config deployment to Vercel.",
      },
      {
        num: "02",
        project: "KCMI Library System",
        tag: "Data Safety",
        question: "Why Prisma ORM with TypeScript?",
        answer:
          "Generated types catch schema mismatches at compile time—preventing invalid borrow or return states before code ever hits production.",
      },
      {
        num: "03",
        project: "CHEDRO 12 Portal",
        tag: "Role UX",
        question: "Why merge Supervisor and Admin views?",
        answer:
          "One staff member handled both responsibilities. Combining the roles removed duplicate logins while keeping manager permissions cleanly isolated.",
      },
      {
        num: "04",
        project: "CHEDRO 12 Portal",
        tag: "Public UX",
        question: "Why keep the evaluation form login-free?",
        answer:
          "External respondents shouldn't need an account to leave feedback. Separating public submission from gated admin results kept UX fast and secure.",
      },
    ];
  }
}

export function BrandDecisionLog() {
  const model = new BrandChoicesModel();
  const entries = model.getEntries();

  return (
    <section
      id="decisions"
      className="border-b border-[#d8d3c8] bg-[#1a1916] text-white"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#c0622f] mb-2">
              Technical Choices
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Why I built it{" "}
              <em className="italic font-normal text-[#c0622f]">this way.</em>
            </h2>
          </div>
          <p className="text-xs text-[#9c9990] max-w-sm leading-relaxed">
            Practical tradeoffs behind architecture, data modeling, and user
            flows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {entries.map((entry) => (
            <div
              key={entry.num}
              className="border border-[#2b2924] bg-[#141412] p-6"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#8e8b82]">
                  {entry.num} · {entry.project}
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#2b2924] text-[#c0622f]">
                  {entry.tag}
                </span>
              </div>
              <h3
                className="text-base italic font-semibold text-white mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {entry.question}
              </h3>
              <p className="text-xs text-[#a3a097] leading-relaxed">
                {entry.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
