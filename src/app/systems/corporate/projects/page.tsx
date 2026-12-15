"use client";

import { portfolioCatalog, WebProject } from "@/models/PortfolioData";
import { ProjectScreenshotGallery } from "@/components/ui/ProjectScreenshotGallery";
import { ArrowUpRight } from "lucide-react";

function CorporateProjectCard({ project }: { project: WebProject }) {
  const statusStyles =
    project.statusTone === "live"
      ? { background: "#dcfce7", color: "#166534" }
      : project.statusTone === "done"
        ? { background: "#dbeafe", color: "#1d4ed8" }
        : { background: "#fef3c7", color: "#92400e" };

  return (
    <article className="bg-white border border-[#e2e8f0] rounded-md overflow-hidden">
      <div className="px-5 py-4 border-b border-[#e2e8f0] bg-[#f8fafc] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#0f172a]">
            {project.title}
          </h2>
          <p className="text-xs text-[#64748b] mt-0.5">{project.client}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded"
            style={statusStyles}
          >
            {project.status}
          </span>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] no-underline"
            >
              Live <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0f172a] no-underline"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div
        className={`p-5 grid gap-6 ${
          project.images.length > 0 ? "lg:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <div className="space-y-4">
          <p className="text-sm text-[#475569] leading-relaxed">
            {project.summary}
          </p>

          <ul className="space-y-1.5 text-xs text-[#475569]">
            {project.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#2563eb] font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded border border-[#e2e8f0] bg-[#f8fafc] text-[#475569]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.images.length > 0 && (
          <ProjectScreenshotGallery
            images={project.images}
            accentColor="#2563eb"
          />
        )}
      </div>
    </article>
  );
}

export default function CorporateProjectsPage() {
  const projects = portfolioCatalog.getProjects();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-[#0f172a]">Projects</h1>
        <p className="text-sm text-[#475569] mt-1">
          Production web apps, UI redesigns, and key engineering outcomes.
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((p) => (
          <CorporateProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
