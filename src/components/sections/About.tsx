"use client";

import { useMode } from "@/context/ModeContext";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";

export function About() {
  const { mode } = useMode();
  const contact = developerProfile.getContact();
  const stack = portfolioCatalog.getStackGroups();

  if (mode === "brand") {
    return (
      <section
        id="about"
        className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#d8d3c8] bg-[#f5f2ec]"
      >
        <div className="px-6 py-14 md:px-14 md:py-16 border-b lg:border-b-0 lg:border-r border-[#d8d3c8]">
          <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.16em] text-[#c0622f] mb-5">
            <span>About</span>
            <span className="flex-1 h-px bg-[#d8d3c8]" />
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold tracking-tight text-[#1a1916] mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Built for clarity,
            <em className="block italic font-normal text-[#c0622f]">
              from UI to deploy.
            </em>
          </h2>

          <div className="space-y-4 text-sm text-[#5a544f] leading-relaxed max-w-lg">
            <p>
              I&apos;m a web developer in {contact.location} building clean,
              maintainable web applications with Next.js, React, and TypeScript.
            </p>
            <p>
              From an internship modernizing a government portal in React +
              Laravel to shipping a live web and mobile library platform, I
              focus on making complex workflows simple for users.
            </p>
          </div>
        </div>

        <div className="bg-[#ede9e0] px-6 py-14 md:px-14 md:py-16 flex flex-col justify-center gap-3">
          {stack.map((group) => (
            <div
              key={group.id}
              className="bg-[#f5f2ec] border border-[#d8d3c8] px-5 py-4 flex flex-wrap items-center justify-between gap-2"
            >
              <span className="text-xs font-semibold text-[#1a1916]">
                {group.title}
              </span>
              <span className="text-xs font-mono text-[#6b6560]">
                {group.tools.join(" · ")}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      className="section"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="container">
        <h2
          className="text-2xl font-semibold mb-4"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-text)",
          }}
        >
          About
        </h2>
        <p
          className="text-sm leading-relaxed max-w-2xl"
          style={{
            fontFamily: "var(--font-ui)",
            color: "var(--color-text-muted)",
          }}
        >
          {developerProfile.getBio()}
        </p>
      </div>
    </section>
  );
}
