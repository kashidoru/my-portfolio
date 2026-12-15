import { Project } from "@/types";
import { developerProfile, portfolioCatalog } from "@/models/PortfolioData";

const catalogProjects = portfolioCatalog.getProjects();
const contact = developerProfile.getContact();

export const projects: Project[] = catalogProjects.map((project) => ({
  id: project.id,
  title: project.title,
  description: project.summary,
  tags: project.stack,
  thumbnail: project.images[0]?.src ?? "/images/kcmi-web/landing.png",
  pullQuote: project.highlight,
  problemStatement: project.summary,
  metrics: {
    timeline: project.metrics[2]?.value ?? "Active",
    teamSize: project.client,
    impact: project.highlight,
  },
  links: project.links,
}));

export const personalInfo = {
  name: developerProfile.getName(),
  email: contact.email,
  bio: developerProfile.getBio(),
  github: contact.github,
  stats: [
    { label: "Framework", value: "Next.js" },
    { label: "UI", value: "React" },
    { label: "Language", value: "TypeScript" },
    { label: "Deploy", value: "Vercel" },
  ],
};
