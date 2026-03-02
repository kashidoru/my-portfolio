"use client";

import { useMode } from "@/context/ModeContext";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  const { layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isBrand = mode === "brand";

  const getGridStyles = () => {
    // Brand Mode: 2 columns per wireframe
    if (isBrand) {
      return {
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "32px",
      };
    }

    switch (layout.gridCols) {
      case 3:
        return {
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        };
      case 2:
        return {
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "48px",
        };
      case 1:
        return {
          gridTemplateColumns: "1fr",
          gap: "0px",
        };
      default:
        return {
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "48px",
        };
    }
  };

  const gridStyles = getGridStyles();

  return (
    <div
      style={{
        display: "grid",
        ...gridStyles,
      }}
    >
      {projects.slice(0, 2).map((project, index) => (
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
