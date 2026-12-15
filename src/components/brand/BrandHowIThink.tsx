"use client";

class BrandCraftModel {
  public getPrinciples() {
    return [
      {
        num: "01",
        title: "Component-driven UI",
        body: "Reusable, predictable React components with clear props and consistent visual rhythm.",
      },
      {
        num: "02",
        title: "Responsive by default",
        body: "Layouts tested cleanly across mobile, tablet, and desktop viewports without clutter.",
      },
      {
        num: "03",
        title: "Clean data & state",
        body: "TypeScript and structured schemas prevent UI bugs before features reach users.",
      },
      {
        num: "04",
        title: "Ship & refine",
        body: "Deliver working software fast on Vercel, gather feedback, and polish edge cases.",
      },
    ];
  }
}

export function BrandHowIThink() {
  const model = new BrandCraftModel();
  const items = model.getPrinciples();

  return (
    <section
      id="think"
      className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#d8d3c8] bg-[#f5f2ec]"
    >
      <div className="px-6 py-12 md:px-14 md:py-16 border-b lg:border-b-0 lg:border-r border-[#d8d3c8]">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.16em] text-[#c0622f] mb-5">
          <span>Engineering Focus</span>
          <span className="flex-1 h-px bg-[#d8d3c8]" />
        </div>

        <h2
          className="text-3xl md:text-4xl leading-tight tracking-tight text-[#1a1916] font-bold mb-4"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Simplicity over
          <br />
          visual noise.
        </h2>

        <p className="text-sm leading-relaxed text-[#5a544f] max-w-md">
          Good web development feels effortless to the person using it. I focus
          on clear hierarchy, fast loads, and maintainable code.
        </p>
      </div>

      <div className="bg-[#ede9e0] px-6 py-12 md:px-14 md:py-16">
        <div className="grid sm:grid-cols-2 gap-3">
          {items.map((item) => (
            <div
              key={item.num}
              className="bg-[#f5f2ec] border border-[#d8d3c8] p-5"
            >
              <div className="text-[10px] font-mono text-[#a39d93] mb-2">
                {item.num}
              </div>
              <div className="text-xs font-semibold text-[#1a1916] mb-1.5">
                {item.title}
              </div>
              <p className="text-xs text-[#6b6560] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
