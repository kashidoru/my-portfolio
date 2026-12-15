"use client";

import { useMemo, useState } from "react";
import { ArtifactModal } from "@/components/ecommerce/ArtifactModal";
import { ProjectScreenshotGallery } from "@/components/ui/ProjectScreenshotGallery";
import { TransitionLink } from "@/components/motion/TransitionLink";
import {
  developerProfile,
  portfolioCatalog,
  WebProject,
} from "@/models/PortfolioData";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";

interface EcommerceShowcaseProps {
  query: string;
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

type CategoryFilter = "all" | "web" | "ui" | "booking";

function StoreProjectCard({
  project,
  onInspect,
}: {
  project: WebProject;
  onInspect: () => void;
}) {
  const badgeStyle =
    project.statusTone === "live"
      ? { background: "#00e5a0", color: "#0a0a09" }
      : project.statusTone === "done"
        ? { background: "#ffffff", color: "#0a0a09" }
        : { background: "#f59e0b", color: "#0a0a09" };

  return (
    <article className="bg-white border border-[#e5e6e0] rounded-lg overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md">
      <div>
        <div className="relative h-44 bg-[#111410] overflow-hidden border-b border-[#e5e6e0]">
          {project.images[0] ? (
            <img
              src={project.images[0].src}
              alt={project.images[0].alt}
              className="w-full h-full object-cover object-top opacity-90"
            />
          ) : (
            <div className="h-full w-full p-5 flex flex-col justify-end bg-gradient-to-br from-[#111410] to-[#1d231a]">
              <span className="text-[11px] font-mono text-[#00e5a0]">
                {project.stack.join(" · ")}
              </span>
            </div>
          )}

          <span
            className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm"
            style={badgeStyle}
          >
            {project.status}
          </span>
        </div>

        <div className="p-5">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#059669] mb-1.5">
            {project.category}
          </div>
          <h3 className="text-lg font-extrabold text-[#0f0f0e] tracking-tight mb-2">
            {project.title}
          </h3>
          <p className="text-xs text-[#5c5f58] leading-relaxed mb-4">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[10px] px-2 py-0.5 border border-[#e5e6e0] bg-[#f9faf7] text-[#4b4e47] rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-[#e5e6e0] bg-[#fafbf8] flex items-center justify-between gap-3">
        <span className="text-[11px] text-[#6b6e66]">{project.client}</span>
        <button
          type="button"
          onClick={onInspect}
          className="px-3.5 py-1.5 bg-[#0f0f0e] text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-[#00e5a0] hover:text-[#0a0a09] transition-colors cursor-pointer"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export function EcommerceShowcase({
  query,
  onScrollToProjects,
}: EcommerceShowcaseProps) {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [selectedProject, setSelectedProject] = useState<WebProject | null>(null);
  const [copied, setCopied] = useState(false);

  const projects = useMemo(() => portfolioCatalog.getProjects(), []);
  const contact = developerProfile.getContact();

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk =
        filter === "all" ||
        (filter === "web" && p.id === "kcmi") ||
        (filter === "ui" && p.id === "chedro") ||
        (filter === "booking" && p.id === "rental");
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.category} ${p.summary} ${p.stack.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filter, projects, query]);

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
    <section aria-label="Storefront web developer showcase">
      {/* Storefront Hero */}
      <div className="bg-[#111410] text-white border-b-2 border-[#00e5a0] px-6 md:px-12 py-12 md:py-16">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#00e5a0] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e5a0]" />
              {developerProfile.getRole()} · {contact.availability}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.04] tracking-tight mb-4">
              Clean web products,
              <span className="block text-[#00e5a0]">built for real users.</span>
            </h1>

            <p className="text-sm md:text-base text-[#9ca396] max-w-lg leading-relaxed mb-7">
              {developerProfile.getBio()}
            </p>

            <button
              type="button"
              onClick={onScrollToProjects}
              className="px-6 py-3 bg-[#00e5a0] text-[#0a0a09] text-xs font-extrabold uppercase tracking-wider rounded-sm border-0 cursor-pointer hover:bg-[#1ef2b3] transition-colors"
            >
              Browse Projects
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { val: "3", lbl: "Web Projects", sub: "Full-stack & UI" },
              { val: "2", lbl: "Live Clients", sub: "Real production use" },
              { val: "Next.js", lbl: "Frontend", sub: "React + TypeScript" },
              { val: "Vercel", lbl: "Deployment", sub: "Fast & reliable" },
            ].map((s) => (
              <div
                key={s.lbl}
                className="bg-[#1a1c18] border border-[#252822] p-4 rounded"
              >
                <div className="text-2xl font-extrabold text-white font-mono">
                  {s.val}
                </div>
                <div className="text-xs text-[#00e5a0] font-semibold mt-1">
                  {s.lbl}
                </div>
                <div className="text-[11px] text-[#7a7f74]">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-[#e5e6e0] px-6 md:px-12 py-3">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All Projects"],
                ["web", "Full-Stack Web"],
                ["ui", "UI Redesign"],
                ["booking", "Booking Apps"],
              ] as const
            ).map(([id, label]) => {
              const active = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-sm border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? "#0f0f0e" : "#e5e6e0",
                    background: active ? "#0f0f0e" : "#ffffff",
                    color: active ? "#ffffff" : "#5c5f58",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#7a7d75]">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {/* Product Grid */}
      <div id="ecom-projects" className="mx-auto max-w-6xl px-6 md:px-12 py-10">
        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#e5e6e0] rounded-lg p-10 text-center text-sm text-[#5c5f58]">
            No projects match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <StoreProjectCard
                key={project.id}
                project={project}
                onInspect={() => setSelectedProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Contact Band */}
      <div
        id="ecom-contact"
        className="bg-[#111410] text-white px-6 md:px-12 py-12 border-t border-[#1e201a]"
      >
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#00e5a0] mb-1.5">
              Ready to ship
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Let&apos;s build something{" "}
              <span className="text-[#00e5a0]">great.</span>
            </h2>
            <p className="text-xs text-[#9ca396] mt-1">
              {contact.availability} · {contact.responseTime}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00e5a0] text-[#0a0a09] text-xs font-extrabold uppercase tracking-wider no-underline rounded-sm hover:bg-[#1ef2b3] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {contact.email}
            </a>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#2a2d24] text-xs font-semibold text-[#d4d8ce] rounded-sm bg-transparent cursor-pointer hover:border-[#00e5a0] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00e5a0]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0a0a09] px-6 md:px-12 py-5 border-t border-[#1a1c18] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7d8478]">
        <span>
          © 2026 {developerProfile.getName()} · {developerProfile.getRole()}
        </span>
        <TransitionLink
          href="/"
          className="text-[#9ca396] hover:text-white no-underline transition-colors"
        >
          ← Back to Main Portfolio
        </TransitionLink>
      </footer>

      {/* Project Detail Modal */}
      <ArtifactModal
        open={Boolean(selectedProject)}
        title={selectedProject?.title ?? ""}
        subtitle={selectedProject?.client}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="space-y-5 text-[#e5e7eb]">
            <p className="text-sm leading-relaxed text-[#cbd5e1]">
              {selectedProject.summary}
            </p>

            {selectedProject.images.length > 0 && (
              <ProjectScreenshotGallery
                images={selectedProject.images}
                accentColor="#00e5a0"
              />
            )}

            <ul className="space-y-2 text-xs text-[#cbd5e1]">
              {selectedProject.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <span className="text-[#00e5a0]">→</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2.5 py-1 rounded bg-white/10 text-[#e5e7eb]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs font-semibold">
                {selectedProject.links.live && (
                  <a
                    href={selectedProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#00e5a0] no-underline hover:underline"
                  >
                    Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.links.github && (
                  <a
                    href={selectedProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white/80 no-underline hover:text-white"
                  >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </ArtifactModal>
    </section>
  );
}
