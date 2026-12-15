"use client";

import { useState } from "react";
import { useMode } from "@/context/ModeContext";
import { developerProfile } from "@/models/PortfolioData";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

export function Contact() {
  const { mode } = useMode();
  const [copied, setCopied] = useState(false);
  const contact = developerProfile.getContact();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  if (mode === "brand") {
    return (
      <section
        id="contact"
        className="mx-auto max-w-6xl px-6 md:px-12 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-[#f5f2ec]"
      >
        <div>
          <h2
            className="text-3xl md:text-5xl font-bold tracking-tight text-[#1a1916] leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Let&apos;s build
            <br />
            something{" "}
            <em className="italic font-normal text-[#c0622f]">great.</em>
          </h2>
          <p className="text-sm text-[#5a544f] leading-relaxed max-w-sm mb-6">
            {contact.availability}. {contact.responseTime}.
          </p>

          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-lg text-[#1a1916] no-underline hover:text-[#c0622f] transition-colors mb-5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <Mail className="w-4 h-4 text-[#c0622f]" />
            {contact.email}
          </a>

          <div className="flex flex-wrap items-center gap-5 text-xs uppercase tracking-wider text-[#6b6560]">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-inherit no-underline hover:text-[#1a1916]"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <TransitionLink
              href="/start"
              className="inline-flex items-center gap-1 text-inherit no-underline hover:text-[#1a1916]"
            >
              All UI Modes <ArrowUpRight className="w-3.5 h-3.5" />
            </TransitionLink>
          </div>
        </div>

        <div className="md:justify-self-end w-full max-w-xs border border-[#d8d3c8] bg-[#ede9e0] p-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#8a837a] mb-2">
            Quick Contact
          </div>
          <div
            className="text-lg font-bold text-[#1a1916] mb-0.5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {developerProfile.getName()}
          </div>
          <div className="text-xs text-[#6b6560] mb-4">
            {developerProfile.getRole()} · {contact.location}
          </div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {["Next.js", "React", "TypeScript", "Tailwind"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2 py-0.5 border border-[#d8d3c8] bg-[#f5f2ec] text-[#5a544f]"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#1a1916] text-[#f5f2ec] py-2.5 text-xs font-medium uppercase tracking-wider hover:bg-[#2e2c27] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4ade80]" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className="section"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="container">
        <h2
          className="text-2xl font-semibold mb-3"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-text)",
          }}
        >
          Contact
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="text-lg font-medium no-underline"
          style={{ color: "var(--color-primary)" }}
        >
          {contact.email}
        </a>
      </div>
    </section>
  );
}
