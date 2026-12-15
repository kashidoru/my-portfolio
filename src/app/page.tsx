"use client";

import { useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ProjectScreenshotGallery } from "@/components/ui/ProjectScreenshotGallery";
import {
  developerProfile,
  portfolioCatalog,
  WebProject,
} from "@/models/PortfolioData";
import {
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Mail,
  Sparkles,
} from "lucide-react";

function StatusBadge({
  status,
  tone,
}: {
  status: WebProject["status"];
  tone: WebProject["statusTone"];
}) {
  const styles =
    tone === "live"
      ? { background: "#dcfce7", color: "#166534" }
      : tone === "done"
        ? { background: "#dbeafe", color: "#1d4ed8" }
        : { background: "#fef3c7", color: "#92400e" };

  return (
    <span
      className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide"
      style={styles}
    >
      {status}
    </span>
  );
}

function ProjectShowcaseCard({ project }: { project: WebProject }) {
  return (
    <article className="rounded-xl border border-[#e4e3de] bg-white p-6 md:p-8 transition-shadow hover:shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#b85c2a]">
              {project.category}
            </span>
            <StatusBadge status={project.status} tone={project.statusTone} />
          </div>
          <h3
            className="text-2xl md:text-3xl text-[#111110] tracking-tight"
            style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
          >
            {project.title}
          </h3>
          <p className="text-xs text-[#7a7a75] mt-1">{project.client}</p>
        </div>

        <div className="flex items-center gap-2.5">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111110] px-3.5 py-2 text-xs font-medium text-[#f9f8f6] no-underline hover:bg-[#2a2a28] transition-colors"
            >
              Live Demo
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#e4e3de] bg-[#f9f8f6] px-3.5 py-2 text-xs font-medium text-[#111110] no-underline hover:border-[#111110] transition-colors"
            >
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div
        className={`grid gap-8 ${
          project.images.length > 0 ? "lg:grid-cols-[1.15fr_1fr]" : "grid-cols-1"
        }`}
      >
        <div className="flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <p className="text-sm md:text-[15px] leading-relaxed text-[#4f4f4b]">
              {project.summary}
            </p>

            <ul className="space-y-2 text-sm text-[#4f4f4b]">
              {project.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b85c2a]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-3 gap-2 rounded-lg border border-[#e4e3de] bg-[#f9f8f6] p-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-sm md:text-base font-semibold text-[#111110]">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-[#7a7a75]">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#e4e3de] bg-[#f9f8f6] px-2.5 py-1 text-[11px] font-medium text-[#52524e]"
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
            accentColor="#111110"
          />
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contact = developerProfile.getContact();
  const stackGroups = portfolioCatalog.getStackGroups();
  const projects = portfolioCatalog.getProjects();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#f9f8f6] text-[#111110]"
      style={{ fontFamily: "var(--font-geist), system-ui, sans-serif" }}
    >
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 border-b border-[#e4e3de] bg-[#f9f8f6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 md:px-10">
          <a
            href="#hero"
            className="text-sm font-semibold tracking-tight text-[#111110] no-underline"
          >
            {developerProfile.getShortName()}
          </a>

          <div className="hidden md:flex items-center gap-7 text-[13px] text-[#6b6b68]">
            <a
              href="#work"
              className="hover:text-[#111110] transition-colors no-underline text-inherit"
            >
              Work
            </a>
            <a
              href="#stack"
              className="hover:text-[#111110] transition-colors no-underline text-inherit"
            >
              Stack
            </a>
            <a
              href="#about"
              className="hover:text-[#111110] transition-colors no-underline text-inherit"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-[#111110] transition-colors no-underline text-inherit"
            >
              Contact
            </a>
          </div>

          <TransitionLink
            href="/start"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#e4e3de] bg-white px-3 py-1.5 text-xs font-medium text-[#111110] no-underline hover:border-[#111110] transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-[#b85c2a]" />
            UI Modes
          </TransitionLink>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="border-b border-[#e4e3de] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#b85c2a] mb-5">
                <span className="h-px w-6 bg-[#d6d4ce]" />
                {developerProfile.getSubtitle()}
              </div>

              <h1
                className="text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight text-[#111110] mb-5"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                Jade Lawrence{" "}
                <em className="italic font-normal text-[#6b6b68]">
                  S. Arcenal
                </em>
              </h1>

              <p className="max-w-xl text-base md:text-lg leading-relaxed text-[#52524e] mb-8">
                {developerProfile.getBio()}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-md bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#f9f8f6] no-underline hover:bg-[#2a2a28] transition-colors"
                >
                  View Projects
                </a>
                <TransitionLink
                  href="/start"
                  className="inline-flex items-center gap-2 rounded-md border border-[#d6d4ce] bg-white px-5 py-2.5 text-sm font-medium text-[#111110] no-underline hover:border-[#111110] transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#b85c2a]" />
                  Explore 4 UI Modes
                </TransitionLink>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2.5 text-sm font-medium text-[#6b6b68] hover:text-[#111110] no-underline transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col md:items-end gap-2">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e4e3de] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4f4f4b]">
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                {contact.availability}
              </div>
              <span className="text-xs text-[#8a8a84]">
                {contact.location} · Remote-ready
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Web Stack */}
      <section id="stack" className="border-b border-[#e4e3de] py-14 md:py-16">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-8">
            <h2
              className="text-2xl md:text-3xl tracking-tight text-[#111110]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              Core Stack
            </h2>
            <span className="text-xs text-[#8a8a84]">
              Web & Full-Stack Focus
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stackGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-[#e4e3de] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <span
                    className="block text-2xl text-[#d6d4ce] leading-none mb-3"
                    style={{
                      fontFamily: "var(--font-instrument), Georgia, serif",
                    }}
                  >
                    {group.num}
                  </span>
                  <h3 className="text-sm font-semibold text-[#111110] mb-1.5">
                    {group.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6b6b68] mb-4">
                    {group.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#f4f3ef] px-2 py-0.5 text-[11px] font-medium text-[#4f4f4b]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section id="work" className="border-b border-[#e4e3de] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-8">
            <h2
              className="text-2xl md:text-3xl tracking-tight text-[#111110]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              Selected Work
            </h2>
            <span className="text-xs text-[#8a8a84]">
              {projects.length} projects
            </span>
          </div>

          <div className="space-y-6">
            {projects.map((project) => (
              <ProjectShowcaseCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience & About */}
      <section id="about" className="border-b border-[#e4e3de] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 md:px-10 grid gap-10 md:grid-cols-2">
          <div>
            <h2
              className="text-2xl md:text-3xl tracking-tight text-[#111110] mb-5"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              About
            </h2>
            <div className="space-y-4 text-sm md:text-[15px] leading-relaxed text-[#52524e]">
              <p>
                I&apos;m a web developer based in {contact.location} focused on
                building clean, responsive interfaces and reliable full-stack
                applications.
              </p>
              <p>
                I care about clarity — keeping layouts easy to scan, components
                reusable, and user flows frictionless from first click to
                deployment.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#e4e3de] bg-white p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#b85c2a]">
                Experience
              </span>
              <span className="text-xs text-[#8a8a84]">2026 – Ongoing</span>
            </div>
            <h3 className="text-base font-semibold text-[#111110] mb-1">
              Web & Systems Intern · CHEDRO 12
            </h3>
            <p className="text-xs text-[#7a7a75] mb-4">
              South Cotabato, Philippines
            </p>
            <ul className="space-y-2 text-xs md:text-[13px] text-[#52524e]">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                <span>
                  Modernized a legacy government portal to React + Laravel with
                  cleaner navigation and responsive layouts.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                <span>
                  Implemented clear role-based dashboards for staff, managers,
                  and admins.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                <span>
                  Shipped a zero-login public evaluation flow for external users.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <div className="rounded-2xl border border-[#e4e3de] bg-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#b85c2a] mb-2">
                Contact
              </span>
              <h2
                className="text-3xl md:text-4xl tracking-tight text-[#111110] mb-3"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                Let&apos;s build something{" "}
                <em className="italic font-normal text-[#6b6b68]">clean.</em>
              </h2>
              <p className="text-sm text-[#52524e] max-w-md">
                {contact.availability}. {contact.responseTime}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#f9f8f6] no-underline hover:bg-[#2a2a28] transition-colors"
              >
                <Mail className="w-4 h-4" />
                {contact.email}
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#e4e3de] bg-[#f9f8f6] px-3.5 py-2 text-xs font-medium text-[#111110] hover:border-[#111110] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy email
                    </>
                  )}
                </button>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[#e4e3de] bg-[#f9f8f6] px-3.5 py-2 text-xs font-medium text-[#111110] no-underline hover:border-[#111110] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e4e3de] py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 md:px-10 text-xs text-[#8a8a84]">
          <span>
            © 2026 {developerProfile.getName()} · {developerProfile.getRole()}
          </span>
          <TransitionLink
            href="/start"
            className="inline-flex items-center gap-1.5 font-medium text-[#111110] no-underline hover:text-[#b85c2a] transition-colors"
          >
            Explore 4 UI Modes
            <ArrowUpRight className="w-3.5 h-3.5" />
          </TransitionLink>
        </div>
      </footer>
    </main>
  );
}
