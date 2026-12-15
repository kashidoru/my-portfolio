export interface DeveloperContact {
  email: string;
  github: string;
  location: string;
  availability: string;
  responseTime: string;
}

export interface WebStackGroup {
  id: string;
  num: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPreviewImage {
  src: string;
  alt: string;
  caption: string;
}

export interface WebProject {
  id: "kcmi" | "chedro" | "rental";
  category: string;
  title: string;
  client: string;
  status: "Deployed" | "Completed" | "In Progress";
  statusTone: "live" | "done" | "wip";
  summary: string;
  highlight: string;
  outcomes: string[];
  stack: string[];
  metrics: ProjectMetric[];
  images: ProjectPreviewImage[];
  links: {
    live?: string;
    github?: string;
  };
}

/**
 * Encapsulates developer identity and contact information for web developer positioning.
 */
class DeveloperProfileModel {
  private readonly name = "Jade Lawrence S. Arcenal";
  private readonly shortName = "Jade Arcenal";
  private readonly role = "Web Developer";
  private readonly subtitle = "Full-Stack Web & UI Developer";
  private readonly headline = "Clean interfaces, solid architecture, shipped to production.";
  private readonly bio =
    "I build fast, responsive web applications with Next.js, React, and TypeScript. I focus on clean UI, intuitive user flows, and reliable full-stack delivery from database to Vercel deployment.";
  private readonly contact: DeveloperContact = {
    email: "Jadelawrencea@gmail.com",
    github: "https://github.com/kashidoru",
    location: "Koronadal City, PH",
    availability: "Open to Web Developer roles",
    responseTime: "Replies within 24–48 hours",
  };

  public getName(): string {
    return this.name;
  }

  public getShortName(): string {
    return this.shortName;
  }

  public getRole(): string {
    return this.role;
  }

  public getSubtitle(): string {
    return this.subtitle;
  }

  public getHeadline(): string {
    return this.headline;
  }

  public getBio(): string {
    return this.bio;
  }

  public getContact(): DeveloperContact {
    return { ...this.contact };
  }
}

/**
 * Encapsulates core web development capabilities and concise project records.
 */
class PortfolioCatalogModel {
  private readonly stackGroups: WebStackGroup[] = [
    {
      id: "frontend",
      num: "01",
      title: "Frontend & UI",
      summary: "Responsive, accessible interfaces built with reusable components and smooth motion.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "backend",
      num: "02",
      title: "APIs & Auth",
      summary: "REST endpoints, role-based access, and clean separation between UI and server logic.",
      tools: ["Next.js API", "Laravel", "REST", "Auth"],
    },
    {
      id: "data",
      num: "03",
      title: "Database & State",
      summary: "Type-safe schemas and predictable workflows that keep application state reliable.",
      tools: ["Prisma", "PostgreSQL", "MySQL", "React State"],
    },
    {
      id: "shipping",
      num: "04",
      title: "Deploy & Mobile",
      summary: "End-to-end delivery from Figma layouts to live production builds on Vercel.",
      tools: ["Vercel", "React Native", "Expo", "Git"],
    },
  ];

  private readonly projects: WebProject[] = [
    {
      id: "kcmi",
      category: "Full-Stack Web & Mobile",
      title: "KCMI Library System",
      client: "KCMI Church · Live Client",
      status: "Deployed",
      statusTone: "live",
      summary:
        "Replaced paper-based book tracking with a live web dashboard, searchable catalog, and companion mobile app.",
      highlight: "Real-time book availability and borrowing workflows for 500+ books.",
      outcomes: [
        "Built web portal + React Native app sharing one REST API",
        "Added role-based views for Librarians, Students, and Admins",
        "Deployed frontend and API seamlessly on Vercel with Cloudinary media",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "React Native"],
      metrics: [
        { label: "Books", value: "500+" },
        { label: "Platforms", value: "Web + Mobile" },
        { label: "Delivery", value: "6 Weeks" },
      ],
      images: [
        {
          src: "/images/kcmi-web/landing.png",
          alt: "KCMI Library landing page",
          caption: "Public catalog landing view",
        },
        {
          src: "/images/kcmi-web/dashboard.png",
          alt: "KCMI Library admin dashboard",
          caption: "Librarian dashboard",
        },
        {
          src: "/images/kcmi-web/books.png",
          alt: "KCMI Library books catalog",
          caption: "Searchable catalog management",
        },
        {
          src: "/images/kcmi-mobile/dashboard.png",
          alt: "KCMI Mobile app dashboard",
          caption: "Companion mobile app",
        },
      ],
      links: {
        live: "https://kcmi-library-system.vercel.app/",
        github: "https://github.com/kashidoru/kcmi-library-system",
      },
    },
    {
      id: "chedro",
      category: "UI Redesign · Government",
      title: "CHEDRO 12 Portal Modernization",
      client: "CHEDRO 12 · Internship",
      status: "Completed",
      statusTone: "done",
      summary:
        "Modernized an internal legacy agency portal into a clean React + Laravel interface with clear user roles and a public evaluation flow.",
      highlight: "Zero-login public feedback form paired with role-gated staff dashboards.",
      outcomes: [
        "Redesigned cluttered legacy screens into a clean React interface",
        "Streamlined 4 user roles so staff and supervisors have clear views",
        "Built frictionless public evaluation access without requiring sign-up",
      ],
      stack: ["React", "Laravel", "TypeScript", "PostgreSQL", "Vercel"],
      metrics: [
        { label: "Roles", value: "4" },
        { label: "Public Auth", value: "Zero-Login" },
        { label: "Stack", value: "Laravel + React" },
      ],
      images: [],
      links: {
        github: "https://github.com/kashidoru",
      },
    },
    {
      id: "rental",
      category: "Product UI · Booking",
      title: "Dress Rental & Booking App",
      client: "Personal Product Build",
      status: "In Progress",
      statusTone: "wip",
      summary:
        "Booking web app designed to replace spreadsheet and DM scheduling with live availability checks and reservation windows.",
      highlight: "Conflict-free date locking and clean mobile-first booking flow.",
      outcomes: [
        "Interactive date availability and fitting appointment flow",
        "Clean catalog cards with reservation status indicators",
      ],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
      metrics: [
        { label: "Focus", value: "Booking UI" },
        { label: "Status", value: "Active" },
      ],
      images: [],
      links: {
        github: "https://github.com/kashidoru/rental-system",
      },
    },
  ];

  public getStackGroups(): WebStackGroup[] {
    return this.stackGroups.map((g) => ({ ...g, tools: [...g.tools] }));
  }

  public getProjects(): WebProject[] {
    return this.projects.map((p) => ({
      ...p,
      outcomes: [...p.outcomes],
      stack: [...p.stack],
      metrics: p.metrics.map((m) => ({ ...m })),
      images: p.images.map((img) => ({ ...img })),
      links: { ...p.links },
    }));
  }

  public getPrimaryProjects(): WebProject[] {
    return this.getProjects().slice(0, 2);
  }
}

export const developerProfile = new DeveloperProfileModel();
export const portfolioCatalog = new PortfolioCatalogModel();
