"use client";

import { useState } from "react";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

type CorporateModuleId = "about" | "contact";

function CorporateAboutModule() {
  const contact = developerProfile.getContact();
  const stack = portfolioCatalog.getStackGroups();

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[#2563eb] rounded-full" />
          <h1 className="text-2xl font-semibold text-[#0f172a]">About</h1>
        </div>
        <p className="text-sm text-[#64748b] ml-4">
          {developerProfile.getRole()} · {contact.location}
        </p>
      </div>

      <div className="grid md:grid-cols-[1.2fr_1fr] gap-6">
        <div className="bg-white border border-[#e2e8f0] rounded-lg p-6 space-y-4 text-sm text-[#334155] leading-relaxed shadow-sm">
          <p className="font-medium text-[#0f172a]">{developerProfile.getBio()}</p>
          <p>
            During my CHEDRO 12 internship, I redesigned a legacy internal portal
            into a clean React + Laravel interface with clear role permissions
            and a login-free public evaluation flow.
          </p>
        </div>

        <div className="bg-white border border-[#e2e8f0] rounded-lg divide-y divide-[#e2e8f0] shadow-sm">
          {stack.map((g) => (
            <div key={g.id} className="p-5 flex items-center justify-between gap-3 hover:bg-[#f8fafc] transition-colors">
              <span className="text-sm font-semibold text-[#0f172a]">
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
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[#2563eb] rounded-full" />
          <h1 className="text-2xl font-semibold text-[#0f172a]">Contact</h1>
        </div>
        <p className="text-sm text-[#64748b] ml-4">
          {contact.availability} · {contact.responseTime}
        </p>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-lg p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-sm">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-[#0f172a]">
            Let&apos;s build something reliable.
          </h2>
          <p className="text-sm text-[#475569] max-w-md leading-relaxed">
            Based in {contact.location} and open to remote Web Developer
            opportunities.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-base font-semibold text-[#2563eb] hover:text-[#1d4ed8] no-underline"
          >
            <Mail className="w-5 h-5" />
            {contact.email}
          </a>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] text-white text-sm font-semibold hover:bg-[#1d4ed8] transition-colors cursor-pointer shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> Copy Email
              </>
            )}
          </button>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#e2e8f0] text-sm font-medium text-[#0f172a] no-underline hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
          >
            GitHub <ArrowUpRight className="w-4 h-4" />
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
