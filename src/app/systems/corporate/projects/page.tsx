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
    <article className="bg-white border border-[#e2e8f0] rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="px-6 py-5 border-b border-[#e2e8f0] bg-gradient-to-r from-[#f8fafc] to-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-lg font-semibold text-[#0f172a]">
              {project.title}
            </h2>
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full"
              style={statusStyles}
            >
              {project.status}
            </span>
          </div>
          <p className="text-xs text-[#64748b] font-medium">{project.client}</p>
        </div>

        <div className="flex items-center gap-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2563eb] text-white text-xs font-semibold hover:bg-[#1d4ed8] transition-colors no-underline"
            >
              Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#e2e8f0] text-xs font-medium text-[#475569] hover:border-[#2563eb] hover:text-[#2563eb] transition-colors no-underline"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div
        className={`p-6 grid gap-6 ${
          project.images.length > 0 ? "lg:grid-cols-2" : "grid-cols-1"
        }`}
      >
        <div className="space-y-5">
          <p className="text-sm text-[#334155] leading-relaxed">
            {project.summary}
          </p>

          <div className="bg-[#f8fafc] rounded-lg p-4 border border-[#e2e8f0]">
            <h3 className="text-xs font-semibold text-[#0f172a] mb-3 uppercase tracking-wider">
              Key Outcomes
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              {project.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#2563eb] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#0f172a] mb-3 uppercase tracking-wider">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-3 py-1.5 rounded-md border border-[#e2e8f0] bg-white text-[#475569] hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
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
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#e2e8f0]">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-[#2563eb] rounded-full" />
          <h1 className="text-2xl font-semibold text-[#0f172a]">Projects</h1>
        </div>
        <p className="text-sm text-[#64748b] ml-4">
          Production web applications, UI redesigns, and key engineering outcomes
        </p>
      </div>

      <div className="space-y-5">
        {projects.map((p) => (
          <CorporateProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
