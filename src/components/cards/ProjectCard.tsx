"use client";

import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { Tag } from "@/components/ui/Tag";
import { Project } from "@/types";
import { portfolioCatalog } from "@/models/PortfolioData";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  isFeatured?: boolean;
}

function BrandCard({ project }: { project: Project }) {
  const catalogProject = portfolioCatalog
    .getProjects()
    .find((p) => p.id === project.id);
  const previewSrc = catalogProject?.images[0]?.src;

  return (
    <article className="bg-[#faf8f4] border border-[#d8d3c8] flex flex-col overflow-hidden transition-all hover:shadow-md">
      {previewSrc ? (
        <div className="relative h-52 border-b border-[#d8d3c8] bg-[#ede9e0] overflow-hidden">
          <img
            src={previewSrc}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
          <span className="absolute top-3 left-3 bg-[#1a1916] text-[#f5f2ec] text-[10px] font-mono uppercase tracking-wider px-2.5 py-1">
            {catalogProject?.status ?? "Deployed"}
          </span>
        </div>
      ) : (
        <div className="h-52 border-b border-[#d8d3c8] bg-[#ede9e0] p-6 flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#c0622f]">
            {catalogProject?.category ?? "Web System"}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(catalogProject?.metrics ?? []).map((m) => (
              <div
                key={m.label}
                className="bg-[#f5f2ec] border border-[#d8d3c8] p-3"
              >
                <div
                  className="text-lg font-bold text-[#1a1916]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {m.value}
                </div>
                <div className="text-[10px] font-mono uppercase text-[#7a746c]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#c0622f]">
              {catalogProject?.client ?? "Project"}
            </span>
            {!previewSrc && (
              <span className="text-[10px] font-mono px-2 py-0.5 border border-[#d8d3c8] text-[#6b6560]">
                {catalogProject?.status ?? "Completed"}
              </span>
            )}
          </div>

          <h3
            className="text-xl font-bold text-[#1a1916] mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {project.title}
          </h3>

          <p className="text-sm text-[#5a544f] leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[#e4dfd4] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono px-2 py-0.5 border border-[#d8d3c8] text-[#6b6560]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs font-medium">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#c0622f] hover:text-[#1a1916] no-underline"
              >
                Live <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#6b6560] hover:text-[#1a1916] no-underline"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { mode } = useMode();

  if (mode === "brand") {
    return (
      <SpringBox layoutId={`card-${project.id}`} stagger="cards">
        <BrandCard project={project} />
      </SpringBox>
    );
  }

  return (
    <SpringBox layoutId={`card-${project.id}`} stagger="cards">
      <article
        className="p-6 rounded-md border flex flex-col justify-between h-full"
        style={{
          backgroundColor: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div>
          <h3
            className="text-xl font-semibold mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
            }}
          >
            {project.title}
          </h3>

          <p
            className="text-sm leading-relaxed mb-4"
            style={{
              fontFamily: "var(--font-ui)",
              color: "var(--color-text-muted)",
            }}
          >
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-black/10">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium no-underline"
              style={{ color: "var(--color-primary)" }}
            >
              Live <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </article>
    </SpringBox>
  );
}
