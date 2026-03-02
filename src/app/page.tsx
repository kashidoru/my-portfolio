"use client";

import { useState } from "react";
import { personalInfo } from "@/data/projects";
import { TransitionLink } from "@/components/motion/TransitionLink";
import {
  Globe,
  Database,
  FileCode,
  AlertCircle,
  CheckCircle2,
  Clock,
  Users,
  BookOpen,
  CreditCard,
  Search,
  Smartphone,
  Layers,
  Cloud,
  Server,
  Construction,
  Shield,
} from "lucide-react";

export default function Home() {
  const [kcmiExpanded, setKcmiExpanded] = useState(true);
  const [rentalExpanded, setRentalExpanded] = useState(true);

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "#f9f8f6", color: "#111110" }}
    >
      {/* Navigation */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "rgba(249,248,246,0.88)",
          backdropFilter: "blur(12px)",
          borderColor: "#e4e3de",
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{
            padding: "0 24px",
            height: "56px",
          }}
        >
          <a
            href="#hero"
            style={{
              fontFamily: "var(--font-instrument), Georgia, serif",
              fontSize: "17px",
              color: "#111110",
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            {personalInfo.name}
          </a>
          <div className="flex items-center gap-8">
            <a
              href="#projects"
              style={{
                fontSize: "13px",
                color: "#6b6b68",
                textDecoration: "none",
              }}
            >
              Work
            </a>
            <a
              href="#experience"
              style={{
                fontSize: "13px",
                color: "#6b6b68",
                textDecoration: "none",
              }}
            >
              Experience
            </a>
            <a
              href="#about"
              style={{
                fontSize: "13px",
                color: "#6b6b68",
                textDecoration: "none",
              }}
            >
              About
            </a>
            <a
              href="#contact"
              style={{
                fontSize: "13px",
                color: "#6b6b68",
                textDecoration: "none",
              }}
            >
              Contact
            </a>
            <TransitionLink
              href="/systems"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: "#111110",
                textDecoration: "none",
                padding: "6px 14px",
                border: "1px solid #111110",
              }}
            >
              View UI/UX Design Showcase →
            </TransitionLink>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        style={{
          paddingTop: "48px",
          paddingBottom: "48px",
          borderBottom: "1px solid #e4e3de",
        }}
      >
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div
            className="grid items-end gap-12"
            style={{ gridTemplateColumns: "1fr auto" }}
          >
            <div>
              <div
                className="flex items-center gap-2"
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#6b6b68",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    width: "24px",
                    height: "1px",
                    background: "#c8c7c2",
                  }}
                />
                Junior Full-Stack Developer
              </div>
              <h1
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "clamp(44px, 6vw, 72px)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: "#111110",
                  marginBottom: "16px",
                }}
              >
                Jade Lawrence
                <br />
                <em style={{ fontStyle: "italic", color: "#6b6b68" }}>
                  S. Arcenal
                </em>
              </h1>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.7,
                  color: "#6b6b68",
                  maxWidth: "520px",
                  marginBottom: "24px",
                }}
              >
                I build complete web systems — database, API, and interface.
                Specializing in Next.js, Prisma, and relational databases. Based
                in the Philippines.
              </p>
              <div className="flex items-center gap-5 flex-wrap">
                <a
                  href="#"
                  className="inline-flex items-center gap-2"
                  style={{
                    padding: "13px 28px",
                    background: "#111110",
                    color: "#f9f8f6",
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  <svg
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ width: "14px", height: "14px" }}
                  >
                    <path d="M7 1v8M4 6l3 3 3-3M2 11h10" />
                  </svg>
                  Download Resume
                </a>
                <a
                  href="#projects"
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    textDecoration: "none",
                  }}
                >
                  See my work ↓
                </a>
              </div>
            </div>
            <div style={{ textAlign: "right", paddingBottom: "4px" }}>
              <div
                className="inline-flex items-center gap-2"
                style={{
                  padding: "8px 16px",
                  border: "1px solid #e4e3de",
                  background: "#fff",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#6b6b68",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: "#22c55e",
                    animation: "blink 2s infinite",
                  }}
                />
                Open to work
              </div>
              <div style={{ fontSize: "12px", color: "#c8c7c2" }}>
                Quezon City, PH
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stack Section */}
      <section
        id="stack"
        style={{ padding: "24px 0", borderBottom: "1px solid #e4e3de" }}
      >
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div className="flex items-center gap-0 flex-wrap">
            <span
              style={{
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#c8c7c2",
                marginRight: "32px",
                whiteSpace: "nowrap",
              }}
            >
              Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js 14",
                "TypeScript",
                "React",
                "Prisma ORM",
                "PostgreSQL",
                "MySQL",
                "Supabase",
                "React Native",
                "Vercel",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: "12px",
                    padding: "5px 13px",
                    border: "1px solid #e4e3de",
                    color: "#6b6b68",
                    background: "#fff",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        style={{ borderBottom: "1px solid #e4e3de", paddingBottom: "48px" }}
      >
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div
            className="flex items-baseline justify-between"
            style={{ marginBottom: "24px", paddingTop: "48px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: "#111110",
                lineHeight: 1.1,
              }}
            >
              Selected Work
            </h2>
            <span style={{ fontSize: "12px", color: "#c8c7c2" }}>
              02 projects
            </span>
          </div>
          <div
            className="flex flex-col"
            style={{
              gap: "1px",
              background: "#e4e3de",
              border: "1px solid #e4e3de",
            }}
          >
            {/* KCMI Project */}
            <div
              className="cursor-pointer"
              style={{
                background: "#f9f8f6",
                padding: "32px 36px",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "24px",
                alignItems: "start",
              }}
              onClick={() => setKcmiExpanded(!kcmiExpanded)}
            >
              <div>
                <div
                  className="flex items-center gap-3"
                  style={{ marginBottom: "10px" }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#c8c7c2",
                      width: "20px",
                    }}
                  >
                    01
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument), Georgia, serif",
                      fontSize: "22px",
                      letterSpacing: "-0.01em",
                      color: "#111110",
                      lineHeight: 1.2,
                    }}
                  >
                    KCMI Library Management System
                  </h3>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      padding: "3px 9px",
                      textTransform: "uppercase",
                      background: "#dcfce7",
                      color: "#166534",
                    }}
                  >
                    Deployed
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    lineHeight: 1.7,
                    maxWidth: "560px",
                    marginBottom: "16px",
                    paddingLeft: "32px",
                  }}
                >
                  Full-stack web and mobile system for a real library managing
                  500+ books. Handles borrowing workflows, real-time
                  availability, and role-based access. Built and deployed in 6
                  weeks.
                </p>
                <div
                  className="flex flex-wrap gap-1.5"
                  style={{ paddingLeft: "32px" }}
                >
                  {[
                    "Next.js 14",
                    "Prisma",
                    "MySQL",
                    "TypeScript",
                    "React Native",
                    "Cloudinary",
                  ].map((chip) => (
                    <span
                      key={chip}
                      style={{
                        fontSize: "11px",
                        padding: "3px 10px",
                        border: "1px solid #e4e3de",
                        color: "#6b6b68",
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  className="flex flex-col gap-2"
                  style={{ alignItems: "flex-end" }}
                >
                  {[
                    { v: "18", l: "DB Models" },
                    { v: "12", l: "API Routes" },
                    { v: "6wk", l: "Delivery" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="flex flex-col"
                      style={{ alignItems: "flex-end" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-instrument), Georgia, serif",
                          fontSize: "28px",
                          lineHeight: 1,
                          letterSpacing: "-0.03em",
                          color: "#111110",
                        }}
                      >
                        {s.v}
                      </span>
                      <span
                        style={{
                          fontSize: "10px",
                          color: "#c8c7c2",
                          textTransform: "uppercase",
                          marginTop: "1px",
                        }}
                      >
                        {s.l}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {kcmiExpanded && <KCMIDetailedContent />}

            {/* Dress Rental Project */}
            <div
              className="cursor-pointer"
              style={{
                background: "#f9f8f6",
                padding: "32px 36px",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "24px",
                alignItems: "start",
              }}
              onClick={() => setRentalExpanded(!rentalExpanded)}
            >
              <div>
                <div
                  className="flex items-center gap-3"
                  style={{ marginBottom: "10px" }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#c8c7c2",
                      width: "20px",
                    }}
                  >
                    02
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-instrument), Georgia, serif",
                      fontSize: "22px",
                      letterSpacing: "-0.01em",
                      color: "#111110",
                      lineHeight: 1.2,
                    }}
                  >
                    Dress Rental & Reservation System
                  </h3>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      padding: "3px 9px",
                      textTransform: "uppercase",
                      background: "#fef9c3",
                      color: "#854d0e",
                    }}
                  >
                    In Progress
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    lineHeight: 1.7,
                    maxWidth: "560px",
                    marginBottom: "16px",
                    paddingLeft: "32px",
                  }}
                >
                  Reservation management system replacing a manual spreadsheet
                  process. Features an availability calendar, sizing
                  appointments, and automated billing.
                </p>
                <div
                  className="flex flex-wrap gap-1.5"
                  style={{ paddingLeft: "32px" }}
                >
                  {["Next.js", "Prisma", "PostgreSQL", "Supabase Auth"].map(
                    (chip) => (
                      <span
                        key={chip}
                        style={{
                          fontSize: "11px",
                          padding: "3px 10px",
                          border: "1px solid #e4e3de",
                          color: "#6b6b68",
                        }}
                      >
                        {chip}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  className="flex flex-col gap-2"
                  style={{ alignItems: "flex-end" }}
                >
                  {[
                    { v: "Avail.", l: "Calendar" },
                    { v: "Auto", l: "Billing" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="flex flex-col"
                      style={{ alignItems: "flex-end" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-instrument), Georgia, serif",
                          fontSize: "28px",
                          lineHeight: 1,
                          letterSpacing: "-0.03em",
                          color: "#111110",
                        }}
                      >
                        {s.v}
                      </span>
                      <span
                        style={{
                          fontSize: "10px",
                          color: "#c8c7c2",
                          textTransform: "uppercase",
                          marginTop: "1px",
                        }}
                      >
                        {s.l}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <RentalDetailedContent />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        style={{ borderBottom: "1px solid #e4e3de", paddingBottom: "48px" }}
      >
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div
            className="flex items-baseline justify-between"
            style={{ marginBottom: "24px", paddingTop: "48px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: "#111110",
                lineHeight: 1.1,
              }}
            >
              Experience
            </h2>
          </div>
          <div
            className="flex flex-col"
            style={{
              gap: "1px",
              background: "#e4e3de",
              border: "1px solid #e4e3de",
            }}
          >
            <div
              style={{
                background: "#f9f8f6",
                padding: "20px 24px",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "16px",
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    color: "#111110",
                    marginBottom: "2px",
                  }}
                >
                  Junior Full-Stack Developer Intern
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    marginBottom: "6px",
                  }}
                >
                  Government Agency — Philippines
                </div>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    lineHeight: 1.6,
                    maxWidth: "560px",
                  }}
                >
                  Worked on public-facing web systems under real constraints —
                  low-bandwidth environments, non-technical users, and strict
                  data handling requirements.
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "12px", color: "#c8c7c2" }}>
                  [Year] – [Year]
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 500,
                    padding: "3px 8px",
                    textTransform: "uppercase",
                    background: "#eff6ff",
                    color: "#1d4ed8",
                    marginTop: "6px",
                    display: "inline-block",
                  }}
                >
                  Internship
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{ borderBottom: "1px solid #e4e3de", paddingBottom: "48px" }}
      >
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div
            className="flex items-baseline justify-between"
            style={{ marginBottom: "24px", paddingTop: "48px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: "#111110",
                lineHeight: 1.1,
              }}
            >
              About
            </h2>
          </div>
          <div
            className="grid items-start gap-12"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#6b6b68",
                  marginBottom: "12px",
                }}
              >
                I am a junior full-stack developer specializing in{" "}
                <strong style={{ color: "#111110", fontWeight: 500 }}>
                  Next.js, Prisma, and relational databases.
                </strong>{" "}
                I build complete systems — not just interfaces.
              </p>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#6b6b68",
                  marginBottom: "12px",
                }}
              >
                My approach: start with the data model, design authentication
                before writing routes, use state machines to govern workflows,
                and treat every API endpoint as a contract.
              </p>
              <p
                style={{ fontSize: "14px", lineHeight: 1.7, color: "#6b6b68" }}
              >
                I completed a government internship that required working under
                real constraints. I am currently studying{" "}
                <strong style={{ color: "#111110", fontWeight: 500 }}>
                  system design patterns
                </strong>{" "}
                and writing my first meaningful tests.
              </p>
            </div>
            <div
              className="flex flex-col"
              style={{
                gap: "1px",
                background: "#e4e3de",
                border: "1px solid #e4e3de",
              }}
            >
              {[
                { label: "Systems deployed", value: "2" },
                { label: "Database models built", value: "18" },
                { label: "API endpoints documented", value: "12" },
                { label: "Fastest delivery", value: "6wk" },
                { label: "Government internship", value: "1" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: "#f9f8f6",
                    padding: "16px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "#6b6b68" }}>
                    {stat.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument), Georgia, serif",
                      fontSize: "28px",
                      letterSpacing: "-0.03em",
                      color: "#111110",
                    }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ paddingBottom: "48px" }}>
        <div className="mx-auto" style={{ padding: "0 24px" }}>
          <div
            className="flex items-baseline justify-between"
            style={{ marginBottom: "24px", paddingTop: "48px" }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: "#111110",
                lineHeight: 1.1,
              }}
            >
              Contact
            </h2>
          </div>
          <div
            className="grid items-end gap-12"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "clamp(32px, 4vw, 44px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: "16px",
                  color: "#111110",
                }}
              >
                Let&apos;s build
                <br />
                <em style={{ fontStyle: "italic", color: "#6b6b68" }}>
                  something real.
                </em>
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#6b6b68",
                  lineHeight: 1.6,
                  marginBottom: "24px",
                }}
              >
                Currently available for junior full-stack developer roles. I
                respond within 48 hours.
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "18px",
                  color: "#111110",
                  textDecoration: "none",
                  display: "block",
                  marginBottom: "16px",
                }}
              >
                {personalInfo.email}
              </a>
              <div className="flex gap-5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    textDecoration: "none",
                  }}
                >
                  GitHub ↗
                </a>
                <a
                  href="#"
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    textDecoration: "none",
                  }}
                >
                  LinkedIn ↗
                </a>
                <TransitionLink
                  href="/systems"
                  style={{
                    fontSize: "13px",
                    color: "#6b6b68",
                    textDecoration: "none",
                  }}
                >
                  UI/UX Design Showcase ↗
                </TransitionLink>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  display: "inline-block",
                  border: "1px solid #e4e3de",
                  background: "#fff",
                  padding: "20px 24px",
                  textAlign: "left",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#c8c7c2",
                    marginBottom: "6px",
                  }}
                >
                  Resume
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "16px",
                    color: "#111110",
                  }}
                >
                  {personalInfo.name}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6b6b68",
                    marginBottom: "12px",
                  }}
                >
                  Junior Full-Stack Developer
                </div>
                <div
                  className="flex flex-wrap gap-1.5"
                  style={{ marginBottom: "16px" }}
                >
                  {["Next.js", "Prisma", "PostgreSQL", "TypeScript"].map(
                    (tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: "10px",
                          padding: "3px 9px",
                          border: "1px solid #e4e3de",
                          color: "#6b6b68",
                        }}
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
                <a
                  href="#"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "10px 0",
                    background: "#111110",
                    color: "#f9f8f6",
                    fontSize: "12px",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M7 1v8M4 6l3 3 3-3M2 11h10" />
                  </svg>
                  Download PDF
                </a>
              </div>
              <div style={{ fontSize: "12px", color: "#c8c7c2" }}>
                Updated [Month Year]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #e4e3de", padding: "24px 0" }}>
        <div
          className="mx-auto flex items-center justify-between"
          style={{ maxWidth: "1200px", padding: "0 2px" }}
        >
          <span style={{ fontSize: "12px", color: "#c8c7c2" }}>
            2025 {personalInfo.name}
          </span>
          <TransitionLink
            href="/systems"
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "#111110",
              textDecoration: "none",
              padding: "6px 14px",
              border: "1px solid #111110",
            }}
          >
            View UI/UX Design Showcase →
          </TransitionLink>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
      `}</style>
    </main>
  );
}

// KCMI Detailed Content
function KCMIDetailedContent() {
  const [activeTab, setActiveTab] = useState<"overview" | "schema" | "api">(
    "overview",
  );
  return (
    <div
      style={{
        background: "#fff",
        padding: "48px",
        border: "1px solid #e4e3de",
        borderTop: "none",
      }}
    >
      <div
        className="flex gap-1 mb-8 p-1 rounded-lg"
        style={{ background: "#f9f8f6" }}
      >
        {[
          {
            id: "overview",
            label: "Overview",
            icon: <Globe className="w-4 h-4" />,
          },
          {
            id: "schema",
            label: "Database Schema",
            icon: <Database className="w-4 h-4" />,
          },
          {
            id: "api",
            label: "API Reference",
            icon: <FileCode className="w-4 h-4" />,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md"
            style={{
              background: activeTab === tab.id ? "#fff" : "transparent",
              color: activeTab === tab.id ? "#111110" : "#6b6b68",
              boxShadow:
                activeTab === tab.id ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div
        style={{
          border: "1px solid #e4e3de",
          borderRadius: "12px",
          padding: "24px",
          background: "#f9f8f6",
        }}
      >
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "schema" && <SchemaTab />}
        {activeTab === "api" && <APITab />}
      </div>
      {/* Image Gallery - Library System */}
      <div style={{ marginTop: "32px" }}>
        {/* Web UI Screenshots */}
        <div className="mb-6">
          <h4
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "#6b6b68",
              marginBottom: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Web Interface
          </h4>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { name: "Landing Page", file: "/images/kcmi-web/landing.png" },
              { name: "Dashboard", file: "/images/kcmi-web/dashboard.png" },
              { name: "Book Management", file: "/images/kcmi-web/books.png" },
            ].map((screen) => (
              <div key={screen.name} style={{ textAlign: "center" }}>
                <img
                  src={screen.file}
                  alt={screen.name}
                  style={{
                    width: "100%",
                    aspectRatio: "16/10",
                    objectFit: "cover",
                    borderRadius: "6px",
                    border: "1px solid #e4e3de",
                    marginBottom: "6px",
                  }}
                />
                <span
                  style={{
                    fontSize: "12px",
                    color: "#111110",
                    fontWeight: 500,
                  }}
                >
                  {screen.name}
                </span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "11px", color: "#c8c7c2", marginTop: "8px" }}>
            Place images in: /public/images/kcmi-web/ (landing.png,
            dashboard.png, books.png)
          </p>
        </div>

        {/* Mobile App Screenshots */}
        <div>
          <h4
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "#6b6b68",
              marginBottom: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Mobile App
          </h4>
          <div className="grid grid-cols-5 gap-3">
            {[
              {
                name: "Login",
                file: "/images/kcmi-mobile/mobile app login.png",
              },
              { name: "Dashboard", file: "/images/kcmi-mobile/dashboard.png" },
              {
                name: "Book Catalog",
                file: "/images/kcmi-mobile/mobile catalog.png",
              },
              {
                name: "Book Details",
                file: "/images/kcmi-mobile/details mobile.png",
              },
              {
                name: "My Loans",
                file: "/images/kcmi-mobile/overdue book mobile.png",
              },
            ].map((screen) => (
              <div key={screen.name} style={{ textAlign: "center" }}>
                <img
                  src={screen.file}
                  alt={screen.name}
                  style={{
                    width: "100%",
                    aspectRatio: "9/16",
                    objectFit: "cover",
                    borderRadius: "6px",
                    border: "1px solid #e4e3de",
                    marginBottom: "6px",
                  }}
                />
                <span
                  style={{
                    fontSize: "11px",
                    color: "#111110",
                    fontWeight: 500,
                  }}
                >
                  {screen.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OverviewTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        {[
          {
            icon: <AlertCircle style={{ color: "#ea580c" }} />,
            t: "Problem",
            d: "KCMI library was losing track of 200+ books annually using a manual card-based tracking system. Librarians spent hours processing borrow and return transactions with no real-time visibility into book availability. Students often arrived at the library only to find books already checked out.",
          },
          {
            icon: <Users style={{ color: "#6b6b68" }} />,
            t: "Who",
            d: "Librarians managing 500+ books, 200+ students, and 50+ teachers at a private school. Users ranged from tech-savvy students to staff who had never used a digital system. The solution needed to work for everyone without extensive training.",
          },
          {
            icon: <CheckCircle2 style={{ color: "#22c55e" }} />,
            t: "Solution",
            d: "Built a comprehensive web application with Next.js and a companion React Native mobile app. Features include barcode scanning for instant checkouts, real-time availability tracking, automated fine calculation, reservation queue management, and role-based dashboards for librarians, students, and admins.",
          },
          {
            icon: <Construction style={{ color: "#6b6b68" }} />,
            t: "What was hard",
            d: "Designing a reservation queue system to prevent double-booking when multiple students wanted the same popular book. Handling 19 different status transitions (PENDING → APPROVED → BORROWED → RETURNED) across borrow, return, renewal, and fine workflows. Implementing offline support so mobile scanning works without constant connectivity.",
          },
        ].map((c) => (
          <div
            key={c.t}
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "16px",
              border: "1px solid #e4e3de",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              {c.icon}
              <h4
                style={{ fontWeight: 600, fontSize: "14px", color: "#111110" }}
              >
                {c.t}
              </h4>
            </div>
            <p style={{ fontSize: "13px", color: "#6b6b68", lineHeight: 1.6 }}>
              {c.d}
            </p>
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          paddingTop: "16px",
          borderTop: "1px solid #e4e3de",
        }}
      >
        {[
          { v: "18", l: "Database Models" },
          { v: "12", l: "API Endpoints" },
          { v: "6 weeks", l: "Delivery" },
        ].map((s) => (
          <div key={s.l} style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "28px",
                color: "#111110",
              }}
            >
              {s.v}
            </div>
            <div style={{ fontSize: "12px", color: "#6b6b68" }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SchemaTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <p style={{ fontSize: "14px", color: "#6b6b68" }}>
        18 normalized models with 19 enums. Cloudinary stores book/user images.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
        }}
      >
        {[
          {
            name: "book",
            icon: <BookOpen className="w-4 h-4" />,
            desc: "Master catalog with DDC, QR codes",
            fields: ["id (ISBN)", "title", "author", "ddc"],
          },
          {
            name: "bookcopy",
            icon: <Layers className="w-4 h-4" />,
            desc: "Individual copies with condition",
            fields: ["id", "bookId", "condition", "status"],
          },
          {
            name: "user",
            icon: <Users className="w-4 h-4" />,
            desc: "Multi-role users",
            fields: ["id", "email", "role", "name"],
          },
          {
            name: "borrowtransaction",
            icon: <Clock className="w-4 h-4" />,
            desc: "Active loans",
            fields: ["id", "userId", "bookId", "status"],
          },
          {
            name: "bookreservation",
            icon: <CheckCircle2 className="w-4 h-4" />,
            desc: "Priority queue",
            fields: ["id", "bookId", "userId"],
          },
          {
            name: "fine",
            icon: <CreditCard className="w-4 h-4" />,
            desc: "Automated fines",
            fields: ["id", "amount", "paid", "status"],
          },
        ].map((m) => (
          <div
            key={m.name}
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "12px",
              border: "1px solid #e4e3de",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              {m.icon}
              <h4
                style={{
                  fontFamily: "monospace",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111110",
                }}
              >
                {m.name}
              </h4>
            </div>
            <p
              style={{
                fontSize: "12px",
                color: "#6b6b68",
                marginBottom: "8px",
              }}
            >
              {m.desc}
            </p>
            <div className="flex flex-wrap gap-1">
              {m.fields.map((f) => (
                <span
                  key={f}
                  style={{
                    fontSize: "11px",
                    padding: "2px 6px",
                    background: "#f9f8f6",
                    color: "#6b6b68",
                    borderRadius: "4px",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function APITab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <p style={{ fontSize: "14px", color: "#6b6b68" }}>
        REST API with CORS enabled for cross-origin requests from mobile app.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {[
          { m: "GET", p: "/api/books", d: "List all books" },
          { m: "GET", p: "/api/books/:id", d: "Get book details" },
          { m: "POST", p: "/api/borrow", d: "Create borrow" },
          { m: "GET", p: "/api/borrows", d: "List user loans" },
          { m: "POST", p: "/api/return", d: "Process return" },
          { m: "POST", p: "/api/reserve", d: "Create reservation" },
          { m: "GET", p: "/api/reservations", d: "List reservations" },
          { m: "POST", p: "/api/fines/:id/pay", d: "Process payment" },
        ].map((e) => (
          <div
            key={e.p}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px",
              background: "#fff",
              borderRadius: "6px",
              border: "1px solid #e4e3de",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontFamily: "monospace",
                fontWeight: 600,
                padding: "4px 8px",
                borderRadius: "4px",
                background: e.m === "GET" ? "#dbeafe" : "#dcfce7",
                color: e.m === "GET" ? "#1e40af" : "#166534",
              }}
            >
              {e.m}
            </span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "13px",
                color: "#111110",
              }}
            >
              {e.p}
            </span>
            <span
              style={{ fontSize: "12px", color: "#6b6b68", marginLeft: "auto" }}
            >
              {e.d}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          background: "#f9f8f6",
          borderRadius: "8px",
          padding: "16px",
          fontSize: "12px",
          color: "#6b6b68",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4" />
          <span style={{ fontWeight: 600, color: "#111110" }}>Security</span>
        </div>
        <ul style={{ marginLeft: "24px" }}>
          <li>CORS configured for mobile app</li>
          <li>JWT token authentication</li>
          <li>Role-based access control</li>
        </ul>
      </div>
    </div>
  );
}

// Rental Detailed Content
function RentalDetailedContent() {
  const [activeTab, setActiveTab] = useState<"overview" | "schema">("overview");
  return (
    <div
      style={{
        background: "#fff",
        padding: "48px",
        border: "1px solid #e4e3de",
        borderTop: "none",
      }}
    >
      <div
        className="flex gap-1 mb-8 p-1 rounded-lg"
        style={{ background: "#f9f8f6" }}
      >
        {[
          {
            id: "overview",
            label: "Overview",
            icon: <Globe className="w-4 h-4" />,
          },
          {
            id: "schema",
            label: "Database Schema",
            icon: <Database className="w-4 h-4" />,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md"
            style={{
              background: activeTab === tab.id ? "#fff" : "transparent",
              color: activeTab === tab.id ? "#111110" : "#6b6b68",
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div
        style={{
          border: "1px solid #e4e3de",
          borderRadius: "12px",
          padding: "24px",
          background: "#f9f8f6",
        }}
      >
        {activeTab === "overview" && <RentalOverviewTab />}
        {activeTab === "schema" && <RentalSchemaTab />}
      </div>
      {/* Image Gallery - Dress Rental */}
      <div style={{ marginTop: "32px" }}>
        <h4
          style={{
            fontSize: "14px",
            fontWeight: 500,
            color: "#6b6b68",
            marginBottom: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Web Interface
        </h4>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { name: "Landing Page", file: "landing" },
            { name: "Dashboard", file: "dashboard" },
            { name: "Reservation Calendar", file: "calendar" },
          ].map((screen) => (
            <div key={screen.name} style={{ textAlign: "center" }}>
              <div
                style={{
                  aspectRatio: "16/10",
                  background: "#e4e3de",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px dashed #c8c7c2",
                  marginBottom: "6px",
                }}
              >
                <span style={{ fontSize: "11px", color: "#6b6b68" }}>
                  Image
                </span>
              </div>
              <span
                style={{ fontSize: "12px", color: "#111110", fontWeight: 500 }}
              >
                {screen.name}
              </span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "11px", color: "#c8c7c2", marginTop: "8px" }}>
          Place images in: /public/images/rental-web/ (landing.png,
          dashboard.png, calendar.png)
        </p>
      </div>
    </div>
  );
}

function RentalOverviewTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        {[
          {
            icon: <AlertCircle style={{ color: "#ea580c" }} />,
            t: "Problem",
            d: "Rental businesses managed dress availability through DMs and spreadsheets, causing double-bookings and scheduling conflicts. Customers couldn't see real-time availability online, requiring phone calls for every inquiry. Late returns were tracked manually with no automated reminders.",
          },
          {
            icon: <Users style={{ color: "#6b6b68" }} />,
            t: "Who",
            d: "Small dress rental business owners, boutique managers, and their customers. The system serves owners who need inventory control and customers who want self-service booking without back-and-forth communication.",
          },
          {
            icon: <CheckCircle2 style={{ color: "#22c55e" }} />,
            t: "Solution",
            d: "Building a complete rental platform with real-time availability calendar, multi-step reservation workflow (inquiry → sizing → reservation → pickup → return), automated billing with partial payment support, and late fee calculation. Web-based admin dashboard for inventory management.",
          },
          {
            icon: <Construction style={{ color: "#6b6b68" }} />,
            t: "What was hard",
            d: "Preventing double-bookings when two customers try to reserve overlapping dates simultaneously. Handling time-based availability queries efficiently in PostgreSQL. Designing a payment system that supports deposits, balance payments, and refunds. Managing dress condition tracking between rentals.",
          },
        ].map((c) => (
          <div
            key={c.t}
            style={{
              background: "#fff",
              borderRadius: "8px",
              padding: "16px",
              border: "1px solid #e4e3de",
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              {c.icon}
              <h4
                style={{ fontWeight: 600, fontSize: "14px", color: "#111110" }}
              >
                {c.t}
              </h4>
            </div>
            <p style={{ fontSize: "13px", color: "#6b6b68", lineHeight: 1.6 }}>
              {c.d}
            </p>
          </div>
        ))}
      </div>
      {/* System Architecture */}
      <div
        style={{
          background: "#fff",
          borderRadius: "8px",
          padding: "20px",
          border: "1px solid #e4e3de",
        }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4" style={{ color: "#6b6b68" }} />
          <h4 style={{ fontWeight: 600, fontSize: "14px", color: "#111110" }}>
            System Architecture
          </h4>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            fontSize: "12px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div
              style={{ fontWeight: 600, color: "#111110", textAlign: "center" }}
            >
              Frontend
            </div>
            <div
              style={{
                background: "#f9f8f6",
                borderRadius: "6px",
                padding: "12px",
                border: "1px solid #e4e3de",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4" style={{ color: "#6b6b68" }} />
                <span style={{ fontWeight: 600, color: "#111110" }}>
                  Next.js 14
                </span>
              </div>
              <ul
                style={{
                  color: "#6b6b68",
                  fontSize: "11px",
                  marginLeft: "12px",
                }}
              >
                <li>Customer booking UI</li>
                <li>Admin dashboard</li>
                <li>Calendar view</li>
              </ul>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div
              style={{ fontWeight: 600, color: "#111110", textAlign: "center" }}
            >
              API Layer
            </div>
            <div
              style={{
                background: "#f9f8f6",
                borderRadius: "6px",
                padding: "12px",
                border: "1px solid #e4e3de",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-4 h-4" style={{ color: "#6b6b68" }} />
                <span style={{ fontWeight: 600, color: "#111110" }}>
                  Next.js API
                </span>
              </div>
              <ul
                style={{
                  color: "#6b6b68",
                  fontSize: "11px",
                  marginLeft: "12px",
                }}
              >
                <li>REST endpoints</li>
                <li>CORS enabled</li>
                <li>Auth middleware</li>
              </ul>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div
              style={{ fontWeight: 600, color: "#111110", textAlign: "center" }}
            >
              Infrastructure
            </div>
            <div
              style={{
                background: "#f9f8f6",
                borderRadius: "6px",
                padding: "12px",
                border: "1px solid #e4e3de",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4" style={{ color: "#6b6b68" }} />
                <span style={{ fontWeight: 600, color: "#111110" }}>
                  PostgreSQL
                </span>
              </div>
              <ul
                style={{
                  color: "#6b6b68",
                  fontSize: "11px",
                  marginLeft: "12px",
                }}
              >
                <li>Railway hosting</li>
                <li>Time-based queries</li>
                <li>Prisma ORM</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RentalSchemaTab() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <p style={{ fontSize: "14px", color: "#6b6b68" }}>
        Database designed for time-based booking conflicts and multi-step
        workflows.
      </p>
      <div
        style={{
          background: "#111110",
          color: "#f9f8f6",
          padding: "16px",
          borderRadius: "8px",
          fontFamily: "monospace",
          fontSize: "12px",
          overflowX: "auto",
        }}
      >
        <pre>{`model User {
  id            String        @id @default(cuid())
  email         String        @unique
  role          UserRole      @default(CUSTOMER)
  reservations  Reservation[]
}

model Item {
  id            String        @id @default(cuid())
  name          String
  images        String[]      // Cloudinary URLs
  reservations  Reservation[]
}

model Reservation {
  id            String            @id @default(cuid())
  userId        String
  itemId        String
  startDate     DateTime
  endDate       DateTime
  status        ReservationStatus @default(PENDING)
  @@index([itemId, startDate, endDate])
}`}</pre>
      </div>
    </div>
  );
}
