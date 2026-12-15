"use client";

import { useState } from "react";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

type CorporateModuleId = "about" | "contact";

function CorporateAboutModule() {
  const contact = developerProfile.getContact();
  const stack = portfolioCatalog.getStackGroups();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a]">About</h1>
        <p className="text-sm text-[#475569] mt-1">
          {developerProfile.getRole()} · {contact.location}
        </p>
      </div>

      <div className="grid md:grid-cols-[1.2fr_1fr] gap-5">
        <div className="bg-white border border-[#e2e8f0] rounded-md p-6 space-y-4 text-sm text-[#475569] leading-relaxed">
          <p>{developerProfile.getBio()}</p>
          <p>
            During my CHEDRO 12 internship, I redesigned a legacy internal portal
            into a clean React + Laravel interface with clear role permissions
            and a login-free public evaluation flow.
          </p>
        </div>

        <div className="bg-white border border-[#e2e8f0] rounded-md divide-y divide-[#e2e8f0]">
          {stack.map((g) => (
            <div key={g.id} className="p-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#0f172a]">
                {g.title}
              </span>
              <span className="text-xs font-mono text-[#64748b] text-right">
                {g.tools.join(" · ")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CorporateContactModule() {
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a]">Contact</h1>
        <p className="text-sm text-[#475569] mt-1">
          {contact.availability} · {contact.responseTime}
        </p>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-md p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0f172a]">
            Let&apos;s build something reliable.
          </h2>
          <p className="text-sm text-[#475569] max-w-md">
            Based in {contact.location} and open to remote Web Developer
            opportunities.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-base font-semibold text-[#2563eb] hover:text-[#1d4ed8] no-underline"
          >
            <Mail className="w-4 h-4" />
            {contact.email}
          </a>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#2563eb] text-white text-xs font-semibold hover:bg-[#1d4ed8] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy Email
              </>
            )}
          </button>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-4 py-2 rounded border border-[#e2e8f0] text-xs font-medium text-[#0f172a] no-underline hover:border-[#475569] transition-colors"
          >
            GitHub <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function CorporateModuleRouter({
  initialModule,
}: {
  initialModule?: CorporateModuleId;
}) {
  if (initialModule === "contact") {
    return <CorporateContactModule />;
  }
  return <CorporateAboutModule />;
}
