"use client";

import { portfolioCatalog } from "@/models/PortfolioData";

export function TechnicalProfileSidebar() {
  const groups = portfolioCatalog.getStackGroups();
  const colors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];

  return (
    <div className="w-full">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60a5fa] mb-3 px-1">
        Tech Stack
      </p>
      <div className="flex flex-col gap-2">
        {groups.map((group, idx) => (
          <div
            key={group.id}
            className="bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-colors"
          >
            <p
              className="text-[10px] font-bold uppercase tracking-wide mb-2"
              style={{ color: colors[idx % colors.length] }}
            >
              {group.title}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {group.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] px-2 py-0.5 bg-white/10 text-[#cbd5e1] rounded-md font-medium"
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
