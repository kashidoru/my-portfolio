"use client";

import { portfolioCatalog } from "@/models/PortfolioData";

export function TechnicalProfileSidebar() {
  const groups = portfolioCatalog.getStackGroups();
  const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];

  return (
    <div className="w-full">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60a5fa] mb-2 px-1">
        Tech Stack
      </p>
      <div className="flex flex-col gap-1.5">
        {groups.map((group, idx) => (
          <div
            key={group.id}
            className="bg-white/5 border border-white/10 rounded p-2"
          >
            <p
              className="text-[9px] font-bold uppercase tracking-wide mb-1"
              style={{ color: colors[idx % colors.length] }}
            >
              {group.title}
            </p>
            <div className="flex flex-wrap gap-1">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[9px] px-1.5 py-0.5 bg-white/10 text-[#cbd5e1] rounded-sm font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
