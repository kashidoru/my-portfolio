"use client";

import { useMode } from "@/context/ModeContext";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  const { layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isBrand = mode === "brand";

  const visibleProjects = projects.slice(0, isBrand ? 2 : 3);

  if (isBrand) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            isFeatured={false}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid gap-6"
      style={{
        gridTemplateColumns:
          layout.gridCols === 1
            ? "1fr"
            : "repeat(auto-fit, minmax(300px, 1fr))",
      }}
    >
      {visibleProjects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          isFeatured={isAdvertising && index === 0}
        />
      ))}
    </div>
  );
}
