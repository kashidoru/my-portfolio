"use client";

import { useMode } from "@/context/ModeContext";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  const { layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isBrand = mode === "brand";

  const getBrandProjects = () => {
    const byId = (id: string) => projects.find((p) => p.id === id);
    const kcmi = byId("kcmi-library");
    const gov = byId("gov-agency") ?? byId("chedro-modernization");
    const picked = [kcmi, gov].filter((p): p is (typeof projects)[number] =>
      Boolean(p),
    );

    return picked.length === 2 ? picked : projects.slice(0, 2);
  };

  const getGridStyles = () => {
    // Brand Mode: 2 columns per wireframe
    if (isBrand) {
      return {
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "1px",
        alignItems: "stretch",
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
      {(isBrand ? getBrandProjects() : projects.slice(0, 2)).map(
        (project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            isFeatured={isAdvertising && index === 0}
          />
        ),
      )}
    </div>
  );
}
