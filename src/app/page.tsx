"use client";

import { personalInfo, projects } from "@/data/projects";
import { KCMICaseStudy } from "@/components/sections/KCMICaseStudy";
import { RentalSystemCaseStudy } from "@/components/sections/RentalSystemCaseStudy";
import { TransitionLink } from "@/components/motion/TransitionLink";

export default function Home() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Simple Navigation */}
      <nav className="sticky top-0 z-50 bg-neutral-50/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16 py-4 flex items-center justify-between">
          <a href="/" className="text-lg font-semibold text-neutral-900">
            {personalInfo.name}
          </a>
          <div className="flex items-center gap-6">
            <a
              href="#work"
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Contact
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-4">
                Junior Full-Stack Developer
              </h1>
              <p className="text-xl text-neutral-600 mb-6">
                I build full-stack web and mobile systems with complex database
                design.
              </p>
              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  "Next.js",
                  "Prisma",
                  "MySQL",
                  "TypeScript",
                  "React Native",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-base text-neutral-600 mb-6 leading-relaxed">
                {personalInfo.bio}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-md hover:bg-neutral-800 transition-colors"
                >
                  View my projects
                </a>
                <TransitionLink
                  href="/systems"
                  className="inline-flex items-center px-4 py-2 border border-neutral-300 text-neutral-700 text-sm font-medium rounded-md hover:bg-neutral-100 transition-colors"
                >
                  View design system demo →
                </TransitionLink>
              </div>
            </div>
            {/* Right: Image Skeleton */}
            <div className="hidden md:flex justify-center items-center">
              <div className="relative w-full max-w-sm h-96 bg-neutral-100 border-2 border-dashed border-neutral-300 rounded-2xl flex flex-col items-center justify-center overflow-hidden">
                {/* Skeleton Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse" />
                {/* Skeleton Content */}
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="w-20 h-20 rounded-full bg-neutral-200 border-2 border-neutral-300" />
                  <div className="w-32 h-4 bg-neutral-200 rounded" />
                  <div className="w-24 h-3 bg-neutral-200 rounded" />
                  <p className="text-sm text-neutral-400 mt-4">
                    Add your photo
                  </p>
                  <p className="text-xs text-neutral-300">
                    /public/images/hero/
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 bg-white">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
          <h2 className="text-2xl font-semibold mb-12">Selected Work</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article key={project.id} className="group">
                <div className="aspect-video bg-neutral-200 rounded-lg mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-neutral-300 to-neutral-200 group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-neutral-600 transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-neutral-100 text-neutral-600 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-neutral-600 line-clamp-2 mb-3">
                  {project.description}
                </p>
                {project.links && (
                  <div className="flex flex-wrap gap-3 mt-3">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-neutral-900 font-medium hover:text-neutral-600 transition-colors inline-flex items-center gap-1"
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors inline-flex items-center gap-1"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KCMI Case Study */}
      <KCMICaseStudy />

      {/* Rental System Case Study */}
      <RentalSystemCaseStudy />

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-semibold mb-6">About</h2>
              <p className="text-neutral-600 leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              <div className="grid grid-cols-4 gap-4 pt-6 border-t border-neutral-200">
                {personalInfo.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-semibold text-neutral-900">
                      {stat.value}
                    </div>
                    <div className="text-xs text-neutral-500 uppercase tracking-wider mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-[3/4] bg-neutral-200 rounded-lg" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-neutral-900 text-white">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Let&apos;s work together
            </h2>
            <p className="text-neutral-400 mb-8">
              Open for junior full-stack developer roles. Reach out to discuss
              web systems, database design, or mobile development.
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-2xl md:text-3xl font-semibold hover:text-neutral-300 transition-colors"
            >
              {personalInfo.email}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-neutral-200">
        <div className="w-full pl-4 pr-6 md:pl-8 md:pr-12 lg:pl-12 lg:pr-16 flex items-center justify-between">
          <p className="text-sm text-neutral-500">2024 {personalInfo.name}</p>
          <TransitionLink
            href="/systems"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            Design system demonstration →
          </TransitionLink>
        </div>
      </footer>
    </main>
  );
}
