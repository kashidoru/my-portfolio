"use client";

import { useEffect, useState } from "react";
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
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const pageTokens = {
    bg: "#f9f8f6",
    ink: "#111110",
    mid: "#6b6b68",
    faint: "#b8b7b2",
    rule: "#e4e3de",
    terra: "#b85c2a",
    max: "1080px",
    pad: "clamp(24px, 5vw, 72px)",
  };

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: pageTokens.bg, color: pageTokens.ink }}
    >
      {/* Navigation */}
      <nav
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "rgba(249,248,246,0.9)",
          backdropFilter: "blur(12px)",
          borderColor: pageTokens.rule,
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{
            maxWidth: pageTokens.max,
            padding: `0 ${pageTokens.pad}`,
            height: "56px",
          }}
        >
          <a
            href="#hero"
            style={{
              fontFamily: "var(--font-instrument), Georgia, serif",
              fontSize: "17px",
              color: pageTokens.ink,
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            {personalInfo.name}
          </a>
          <div className="flex items-center gap-8">
            <a
              href="#casestudies"
              style={{
                fontSize: "13px",
                color: pageTokens.mid,
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = pageTokens.ink;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pageTokens.mid;
              }}
            >
              Case Studies
            </a>
            <a
              href="#experience"
              style={{
                fontSize: "13px",
                color: pageTokens.mid,
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = pageTokens.ink;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pageTokens.mid;
              }}
            >
              Experience
            </a>
            <a
              href="#about"
              style={{
                fontSize: "13px",
                color: pageTokens.mid,
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = pageTokens.ink;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pageTokens.mid;
              }}
            >
              About
            </a>
            <TransitionLink
              href="/start"
              style={{
                fontSize: "13px",
                color: pageTokens.mid,
                textDecoration: "none",
                transition: "color 0.15s",
              }}
            >
              Modes ↗
            </TransitionLink>
            <a
              href="#contact"
              style={{
                fontSize: "13px",
                color: pageTokens.mid,
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = pageTokens.ink;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pageTokens.mid;
              }}
            >
              Contact
            </a>
            <TransitionLink
              href="/start"
              style={{
                fontSize: "12px",
                fontWeight: 500,
                color: pageTokens.ink,
                textDecoration: "none",
                padding: "6px 14px",
                border: `1px solid ${pageTokens.ink}`,
              }}
            >
              Explore Systems & UI Work →
            </TransitionLink>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        style={{
          paddingTop: "clamp(44px, 6vw, 84px)",
          paddingBottom: "clamp(64px, 8vw, 96px)",
          borderBottom: `1px solid ${pageTokens.rule}`,
        }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            className="grid items-end gap-8"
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
                  color: pageTokens.terra,
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    width: "24px",
                    height: "1px",
                    background: pageTokens.faint,
                  }}
                />
                Junior Systems Analyst
              </div>
              <h1
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "clamp(48px, 6.5vw, 82px)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: pageTokens.ink,
                  marginBottom: "24px",
                }}
              >
                Jade Lawrence
                <br />
                <em style={{ fontStyle: "italic", color: pageTokens.mid }}>
                  S. Arcenal
                </em>
              </h1>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  color: pageTokens.mid,
                  maxWidth: "540px",
                  marginBottom: "40px",
                }}
              >
                I analyze what systems should do, document how they should work,
                and bridge the gap between what stakeholders need and what gets
                built.
                <strong style={{ color: pageTokens.ink, fontWeight: 500 }}>
                  {" "}
                  Technical enough to speak with developers. Clear enough to
                  communicate with clients.
                </strong>
              </p>
              <div className="flex items-center gap-5 flex-wrap">
                <a
                  href="#"
                  className="inline-flex items-center gap-2"
                  aria-disabled={true}
                  onClick={(e) => e.preventDefault()}
                  style={{
                    padding: "13px 28px",
                    background: pageTokens.ink,
                    color: pageTokens.bg,
                    fontSize: "13px",
                    fontWeight: 500,
                    textDecoration: "none",
                    border: `1px solid ${pageTokens.ink}`,
                    letterSpacing: "0.04em",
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
                  href="#casestudies"
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = pageTokens.ink;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = pageTokens.mid;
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
                  border: `1px solid ${pageTokens.rule}`,
                  background: "#fff",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: pageTokens.mid,
                  marginBottom: "10px",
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
              <div
                style={{
                  fontSize: "12px",
                  color: pageTokens.faint,
                  letterSpacing: "0.04em",
                }}
              >
                Koronadal City, South Cotabato, PH
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do — 3 pillars */}
      <section
        id="pillars"
        style={{
          padding: "0",
          borderBottom: `1px solid ${pageTokens.rule}`,
        }}
      >
        <div
          className="mx-auto"
          style={{
            maxWidth: pageTokens.max,
            padding: `clamp(40px,5vw,56px) ${pageTokens.pad} clamp(40px,5vw,56px)`,
          }}
        >
          <div
            className="grid gap-px border"
            style={{
              gridTemplateColumns: "repeat(3, 1fr)",
              background: pageTokens.rule,
              borderColor: pageTokens.rule,
            }}
          >
            {[
              {
                num: "01",
                title: "Requirements Gathering",
                body: "I talk to stakeholders, study existing systems, and translate real-world problems into documented functional requirements before anything is built.",
              },
              {
                num: "02",
                title: "Systems & Flow Design",
                body: "I map user roles, access levels, and page flows. I define what each type of user can do and design the logic before a single line of code is written.",
              },
              {
                num: "03",
                title: "Technical Bridging",
                body: "I understand databases, APIs, and deployments well enough to validate what engineers build — and explain it clearly to people who don’t code.",
              },
            ].map((p) => (
              <div
                key={p.num}
                className="reveal"
                style={{ background: pageTokens.bg, padding: "32px 28px" }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "42px",
                    color: pageTokens.rule,
                    lineHeight: 1,
                    marginBottom: "12px",
                  }}
                >
                  {p.num}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: pageTokens.ink,
                    marginBottom: "8px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    lineHeight: 1.7,
                  }}
                >
                  {p.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="evidence"
        style={{
          borderBottom: `1px solid ${pageTokens.rule}`,
          background:
            "radial-gradient(1200px 380px at 50% 40%, rgba(255,255,255,0.08), rgba(17,17,16,0) 62%), #111110",
          padding: "clamp(56px,7vw,80px) 0",
        }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(249,248,246,0.35)",
              marginBottom: "22px",
            }}
          >
            Analyst work by the numbers
          </div>

          <div
            className="reveal"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5,1fr)",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {[
              { v: "2", l: "Systems analyzed & rebuilt" },
              { v: "7", l: "User roles mapped across\nprojects" },
              { v: "29", l: "DFDs produced\n(1 context · 2 L0 · 27 L1)" },
              { v: "18", l: "Database models built &\nnormalized" },
              { v: "19", l: "Workflow states explicitly\nmodeled" },
            ].map((s, idx) => (
              <div
                key={s.v}
                style={{
                  padding: "22px 20px",
                  borderLeft:
                    idx === 0 ? "none" : "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "44px",
                    letterSpacing: "-0.03em",
                    color: "#f9f8f6",
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  {s.v}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "rgba(249,248,246,0.42)",
                    letterSpacing: "0.02em",
                    lineHeight: 1.55,
                    whiteSpace: "pre-line",
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section
        id="casestudies"
        style={{
          borderBottom: `1px solid ${pageTokens.rule}`,
          paddingBottom: "clamp(56px, 7vw, 80px)",
        }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            className="flex items-baseline justify-between reveal"
            style={{
              marginBottom: "36px",
              paddingTop: "clamp(56px, 7vw, 80px)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: pageTokens.ink,
                lineHeight: 1.1,
              }}
            >
              Case Studies
            </h2>
            <span style={{ fontSize: "12px", color: pageTokens.faint }}>
              02 projects
            </span>
          </div>
          <div
            className="flex flex-col reveal"
            style={{
              gap: "1px",
              background: pageTokens.rule,
              border: `1px solid ${pageTokens.rule}`,
            }}
          >
            {/* KCMI Project */}
            <div
              style={{
                background: pageTokens.bg,
                padding: "36px",
                display: "grid",
                gridTemplateColumns: "1fr 280px",
                gap: "40px",
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: pageTokens.terra,
                    marginBottom: "10px",
                  }}
                >
                  Full System Design · Database · Capstone
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "24px",
                    letterSpacing: "-0.01em",
                    color: pageTokens.ink,
                    lineHeight: 1.2,
                    marginBottom: "6px",
                  }}
                >
                  KCMI Library Management System
                </h3>
                <div
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    marginBottom: "14px",
                  }}
                >
                  Real Client · Capstone Project
                </div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "10px",
                    fontWeight: 500,
                    padding: "3px 9px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: "#dcfce7",
                    color: "#166534",
                    marginBottom: "14px",
                  }}
                >
                  Deployed
                </span>
              </div>
              <div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1px",
                    background: pageTokens.rule,
                    border: `1px solid ${pageTokens.rule}`,
                    height: "fit-content",
                  }}
                >
                  {[
                    { l: "User roles", v: "3" },
                    { l: "DB models", v: "18" },
                    { l: "Books managed", v: "500+" },
                    { l: "Delivery", v: "6wk" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      style={{
                        background: pageTokens.bg,
                        padding: "16px 18px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span style={{ fontSize: "12px", color: pageTokens.mid }}>
                        {s.l}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-instrument), Georgia, serif",
                          fontSize: "26px",
                          letterSpacing: "-0.03em",
                          color: pageTokens.ink,
                        }}
                      >
                        {s.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <KCMIDetailedContent />

            {/* Internship Case Study */}
            <div
              style={{
                background: pageTokens.bg,
                padding: "36px",
                display: "grid",
                gridTemplateColumns: "1fr 280px",
                gap: "40px",
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: pageTokens.terra,
                    marginBottom: "10px",
                  }}
                >
                  Systems Analysis · UI Redesign · Government
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "24px",
                    letterSpacing: "-0.01em",
                    color: pageTokens.ink,
                    lineHeight: 1.2,
                    marginBottom: "6px",
                  }}
                >
                  CHEDRO 12 System Modernization
                </h3>
                <div
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    marginBottom: "14px",
                  }}
                >
                  CHEDRO 12 · South Cotabato, PH
                </div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "10px",
                    fontWeight: 500,
                    padding: "3px 9px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: "#fef9c3",
                    color: "#854d0e",
                    marginBottom: "14px",
                  }}
                >
                  In Progress
                </span>
              </div>
              <div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1px",
                    background: pageTokens.rule,
                    border: `1px solid ${pageTokens.rule}`,
                    height: "fit-content",
                  }}
                >
                  {[
                    { l: "Roles Mapped", v: "4" },
                    { l: "System Audits", v: "5" },
                    { l: "Gov. System", v: "1" },
                    { l: "Built From", v: "Scratch" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      style={{
                        background: pageTokens.bg,
                        padding: "16px 18px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span style={{ fontSize: "12px", color: pageTokens.mid }}>
                        {s.l}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-instrument), Georgia, serif",
                          fontSize: "26px",
                          letterSpacing: "-0.03em",
                          color: pageTokens.ink,
                        }}
                      >
                        {s.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <RentalDetailedContent variant="government" />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        style={{
          borderBottom: `1px solid ${pageTokens.rule}`,
          paddingBottom: "clamp(56px, 7vw, 80px)",
        }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            className="flex items-baseline justify-between reveal"
            style={{
              marginBottom: "36px",
              paddingTop: "clamp(56px, 7vw, 80px)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: pageTokens.ink,
                lineHeight: 1.1,
              }}
            >
              Experience
            </h2>
          </div>
          <div
            className="flex flex-col reveal"
            style={{
              gap: "1px",
              background: pageTokens.rule,
              border: `1px solid ${pageTokens.rule}`,
            }}
          >
            <div
              style={{
                background: pageTokens.bg,
                padding: "28px 36px",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "24px",
                alignItems: "start",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 500,
                    color: pageTokens.ink,
                    marginBottom: "4px",
                  }}
                >
                  Systems Analyst Intern
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    marginBottom: "10px",
                  }}
                >
                  CHEDRO 12 · South Cotabato, Philippines
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                  }}
                >
                  {[
                    {
                      strong: "Conducted stakeholder interviews",
                      rest: "to identify pain points in the existing legacy system (ColdFusion)",
                    },
                    {
                      strong: "Mapped 4 user roles",
                      rest: "and defined access control logic across all system pages",
                    },
                    {
                      strong: "Designed role access matrix",
                      rest: "— merged Supervisor and Admin into one role by deliberate systems decision",
                    },
                    {
                      strong: "Produced system requirements",
                      rest: "from stakeholder walkthrough with no existing documentation",
                    },
                    {
                      strong: "Rebuilt the system from scratch",
                      rest: "— Laravel + React starter kit, PostgreSQL, deployed on Vercel",
                    },
                    {
                      strong: "Designed public evaluation flow",
                      rest: "with zero-login access for external respondents",
                    },
                  ].map((d) => (
                    <div
                      key={d.strong}
                      style={{
                        fontSize: "12px",
                        color: pageTokens.mid,
                        lineHeight: 1.6,
                        paddingLeft: "14px",
                        position: "relative",
                        maxWidth: "640px",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          color: pageTokens.faint,
                          fontSize: "11px",
                        }}
                      >
                        ↳
                      </span>
                      <strong
                        style={{ color: pageTokens.ink, fontWeight: 500 }}
                      >
                        {d.strong}
                      </strong>{" "}
                      {d.rest}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "5px",
                    marginTop: "10px",
                  }}
                >
                  {[
                    "Requirements Gathering",
                    "Flow Design",
                    "Access Control",
                    "Stakeholder Interviews",
                    "Laravel",
                    "React",
                    "PostgreSQL",
                  ].map((chip) => (
                    <span
                      key={chip}
                      style={{
                        fontSize: "10px",
                        padding: "2px 8px",
                        border: `1px solid ${pageTokens.rule}`,
                        color: pageTokens.faint,
                        background: "transparent",
                      }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: "12px",
                    color: pageTokens.faint,
                    letterSpacing: "0.04em",
                    whiteSpace: "nowrap",
                  }}
                >
                  2026-01-19 – Ongoing
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 500,
                    padding: "3px 8px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: "#dbeafe",
                    color: "#1d4ed8",
                    marginTop: "6px",
                    display: "inline-block",
                  }}
                >
                  INTERNSHIP
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{
          borderBottom: `1px solid ${pageTokens.rule}`,
          paddingBottom: "clamp(56px, 7vw, 80px)",
        }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            className="flex items-baseline justify-between reveal"
            style={{
              marginBottom: "24px",
              paddingTop: "clamp(28px, 4vw, 48px)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: pageTokens.ink,
                lineHeight: 1.1,
              }}
            >
              About
            </h2>
          </div>
          <div
            className="grid items-start gap-16 reveal"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div style={{ maxWidth: "560px" }}>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: pageTokens.mid,
                  marginBottom: "16px",
                }}
              >
                I am a junior systems analyst based in Koronadal City, South
                Cotabato. I specialize in{" "}
                <strong style={{ color: pageTokens.ink, fontWeight: 500 }}>
                  understanding what systems need to do
                </strong>{" "}
                before they are built — mapping user roles, defining access
                logic, documenting requirements, and validating what gets
                delivered.
              </p>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: pageTokens.mid,
                  marginBottom: "16px",
                }}
              >
                I am technical enough to set up and deploy a full-stack web
                application, review a database schema, and explain an API to a
                non-technical stakeholder. I use AI tools deliberately — to
                accelerate work I understand, not to replace judgment I haven’t
                developed.
              </p>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.8,
                  color: pageTokens.mid,
                }}
              >
                I completed a government internship working on a real agency
                system under real constraints — no documentation, no codebase,
                just screenshots and a supervisor walkthrough. I figured out
                what was broken and rebuilt it.
              </p>

              <div
                style={{
                  marginTop: "24px",
                  padding: "16px 20px",
                  border: `1px solid ${pageTokens.rule}`,
                  background: "#ffffff",
                }}
              >
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: pageTokens.faint,
                    marginBottom: "6px",
                  }}
                >
                  Currently Learning
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    lineHeight: 1.65,
                  }}
                >
                  Formal systems analysis methods — Use Case modeling,
                  entity-relationship diagramming, and data flow diagrams at a
                  deeper level. The sequence of design decisions matters as much
                  as the decisions themselves.
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1px",
                background: pageTokens.rule,
                border: `1px solid ${pageTokens.rule}`,
              }}
            >
              {[
                { label: "Systems analyzed & rebuilt", value: "2" },
                { label: "User roles mapped", value: "7" },
                { label: "DFDs produced", value: "29" },
                { label: "Database models reviewed", value: "18" },
                { label: "Government system experience", value: "1" },
                { label: "Systems deployed to production", value: "2" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: pageTokens.bg,
                    padding: "18px 22px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontSize: "13px", color: pageTokens.mid }}>
                    {stat.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-instrument), Georgia, serif",
                      fontSize: "30px",
                      letterSpacing: "-0.03em",
                      color: pageTokens.ink,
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
      <section
        id="contact"
        style={{ paddingBottom: "clamp(72px, 10vw, 120px)" }}
      >
        <div
          className="mx-auto"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <div
            className="flex items-baseline justify-between reveal"
            style={{
              marginBottom: "36px",
              paddingTop: "clamp(56px, 7vw, 80px)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 4vw, 38px)",
                letterSpacing: "-0.02em",
                color: pageTokens.ink,
                lineHeight: 1.1,
              }}
            >
              Contact
            </h2>
          </div>
          <div
            className="grid items-end gap-16"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div className="reveal">
              <h3
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "clamp(34px, 5vw, 50px)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                  marginBottom: "18px",
                  color: pageTokens.ink,
                }}
              >
                Let&apos;s solve
                <br />
                <em style={{ fontStyle: "italic", color: pageTokens.mid }}>
                  a real problem.
                </em>
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: pageTokens.mid,
                  lineHeight: 1.7,
                  marginBottom: "28px",
                  maxWidth: "380px",
                }}
              >
                Available for junior systems analyst, business analyst, and IT
                analyst roles. Based in South Cotabato — open to remote work. I
                respond within 48 hours.
              </p>
              <a
                href={`mailto:Jadelawrencea@gmail.com`}
                style={{
                  fontFamily: "var(--font-instrument), Georgia, serif",
                  fontSize: "20px",
                  color: pageTokens.ink,
                  textDecoration: "none",
                  display: "block",
                  marginBottom: "20px",
                  letterSpacing: "-0.01em",
                }}
              >
                Jadelawrencea@gmail.com
              </a>
              <div className="flex gap-5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                  }}
                >
                  GitHub ↗
                </a>
                <a
                  href="#"
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                  }}
                >
                  LinkedIn ↗
                </a>
                <TransitionLink
                  href="/start"
                  style={{
                    fontSize: "13px",
                    color: pageTokens.mid,
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                  }}
                >
                  UI/UX Design Showcase ↗
                </TransitionLink>
              </div>
            </div>
            <div className="reveal" style={{ textAlign: "right" }}>
              <div
                style={{
                  display: "inline-block",
                  border: `1px solid ${pageTokens.rule}`,
                  background: "#fff",
                  padding: "26px 28px",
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
                    color: pageTokens.faint,
                    marginBottom: "6px",
                  }}
                >
                  Resume
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-instrument), Georgia, serif",
                    fontSize: "18px",
                    color: pageTokens.ink,
                    letterSpacing: "-0.01em",
                    marginBottom: "3px",
                  }}
                >
                  {personalInfo.name}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: pageTokens.mid,
                    marginBottom: "14px",
                  }}
                >
                  Junior Business Systems Analyst
                </div>
                <div
                  className="flex flex-wrap gap-1.5"
                  style={{ marginBottom: "16px" }}
                >
                  {[
                    "Requirements Gathering",
                    "Flow Design",
                    "Next.js",
                    "Figma",
                  ].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "10px",
                        padding: "3px 9px",
                        border: `1px solid ${pageTokens.rule}`,
                        color: pageTokens.mid,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#"
                  aria-disabled={true}
                  onClick={(e) => e.preventDefault()}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "11px 0",
                    background: pageTokens.ink,
                    color: pageTokens.bg,
                    fontSize: "12px",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    textDecoration: "none",
                    letterSpacing: "0.06em",
                    border: "none",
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
              <div
                style={{
                  fontSize: "12px",
                  color: pageTokens.faint,
                  textAlign: "right",
                  letterSpacing: "0.03em",
                }}
              >
                Updated [Month Year]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ borderTop: `1px solid ${pageTokens.rule}`, padding: "24px 0" }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{ maxWidth: pageTokens.max, padding: `0 ${pageTokens.pad}` }}
        >
          <span style={{ fontSize: "12px", color: pageTokens.faint }}>
            2026 {personalInfo.name}
          </span>
          <TransitionLink
            href="/start"
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: pageTokens.mid,
              textDecoration: "none",
              padding: "6px 14px",
              border: `1px solid ${pageTokens.ink}`,
              letterSpacing: "0.03em",
            }}
          >
            Explore Systems & UI Work →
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

        .reveal {
          opacity: 0;
          transform: translateY(20px);
          transition:
            opacity 0.5s ease,
            transform 0.5s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </main>
  );
}

// KCMI Detailed Content
function KCMIDetailedContent() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "dfd" | "access" | "arch"
  >("overview");

  const expandDFD = (src: string) => {
    if (!src) return;
    const overlay = document.createElement("div");
    overlay.style.cssText =
      "position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:40px";

    const img = document.createElement("img");
    img.src = src;
    img.style.cssText =
      "max-width:90vw;max-height:85vh;object-fit:contain;border:1px solid #333;background:#fff";

    overlay.appendChild(img);
    overlay.onclick = () => overlay.remove();
    document.body.appendChild(overlay);
  };

  const kcmiRam = [
    ["Dashboard / Overview", "System-wide stats and activity", ["✓", "R", "✓"]],
    ["Book Catalog", "Browse and search all books", ["✓", "R", "✓"]],
    ["Add / Edit Book", "Create or modify book records", ["✓", "✕", "✓"]],
    ["Borrow Request", "Submit a request to borrow", ["✕", "✓", "✕"]],
    ["Approve / Reject Borrow", "Review pending requests", ["✓", "✕", "✓"]],
    ["My Borrowed Books", "Personal borrowing history", ["✕", "✓", "✕"]],
    ["All Borrow Records", "System-wide transaction history", ["✓", "✕", "✓"]],
    ["User Management", "Create, edit, deactivate accounts", ["✕", "✕", "✓"]],
    ["Reports & Analytics", "Trends, overdue reports", ["R", "✕", "✓"]],
  ] as const;

  const accStyle: Record<string, { bg: string; fg: string }> = {
    "✓": { bg: "#dcfce7", fg: "#166534" },
    R: { bg: "#dbeafe", fg: "#1d4ed8" },
    "✕": { bg: "#fee2e2", fg: "#991b1b" },
    "★": { bg: "#fef9c3", fg: "#854d0e" },
  };

  const setTab = (tab: typeof activeTab) => setActiveTab(tab);

  return (
    <div style={{ borderTop: `1px solid ${"#e4e3de"}` }}>
      <div style={{ display: "flex", borderBottom: "1px solid #e4e3de" }}>
        {[
          { id: "overview", label: "Overview" },
          { id: "dfd", label: "DFD & Flow Diagrams" },
          { id: "access", label: "Role Access Matrix" },
          { id: "arch", label: "Architecture" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            style={{
              padding: "12px 20px",
              fontSize: "12px",
              fontWeight: 500,
              color: activeTab === t.id ? "#111110" : "#b8b7b2",
              cursor: "pointer",
              border: "none",
              background: "none",
              fontFamily: "var(--font-geist, system-ui)",
              borderBottom:
                activeTab === t.id
                  ? "2px solid #111110"
                  : "2px solid transparent",
              transition: "all 0.15s",
              letterSpacing: "0.03em",
              marginBottom: "-1px",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "28px 36px", background: "#ffffff" }}>
        {activeTab === "overview" ? (
          <div style={{ fontSize: "13px", color: "#6b6b68", lineHeight: 1.7 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "1px",
                background: "#e4e3de",
                border: "1px solid #e4e3de",
                marginBottom: "24px",
              }}
            >
              {[
                [
                  "Stakeholder",
                  "KCMI Church Library",
                  "Real client, real users",
                ],
                ["Scope", "Web + Mobile App", "Next.js 14 + React Native"],
                [
                  "My Role",
                  "Lead Analyst + Dev",
                  "Requirements · DFDs · DB · Build",
                ],
                ["Status", "Deployed", "Live with real users"],
              ].map(([l, v, s]) => (
                <div
                  key={l}
                  style={{ background: "#f9f8f6", padding: "16px 18px" }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#b8b7b2",
                      marginBottom: "6px",
                    }}
                  >
                    {l}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#111110",
                      fontWeight: 500,
                    }}
                  >
                    {v}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#6b6b68",
                      marginTop: "2px",
                    }}
                  >
                    {s}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                border: "1px solid #e4e3de",
                padding: "18px",
                background: "#ffffff",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#ef4444" }}>●</span> The problem
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6b6b68",
                    lineHeight: 1.65,
                  }}
                >
                  KCMI Library had 500+ books tracked on paper. Staff spent
                  hours on borrowing and returns with no visibility into
                  availability. The problems: operational, and accessible.
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#3b82f6" }}>●</span> What I did
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {[
                    "Defined user profiles for librarians, students, and admins",
                    "Designed role-based access schema for all user types",
                    "Produced context, Level 0, and Level 1 DFDs for all workflows",
                    "Shipped full web + mobile system with 19 explicit borrow states",
                  ].map((it) => (
                    <div
                      key={it}
                      style={{
                        fontSize: "12px",
                        color: "#6b6b68",
                        lineHeight: 1.55,
                      }}
                    >
                      — {it}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#f59e0b" }}>●</span> What was hard
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6b6b68",
                    lineHeight: 1.65,
                  }}
                >
                  I was also the lead developer — systems analyst and builder at
                  the same time. The hardest part was stepping back from
                  building to ensure the design decisions were made before code
                  was written, not after.
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#22c55e" }}>●</span> What I learned
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6b6b68",
                    lineHeight: 1.65,
                  }}
                >
                  The database must be designed before the UI. Building one
                  feature before the schema was normalized forced rework. I now
                  normalize the schema completely before writing a single API
                  route.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "6px",
                flexWrap: "wrap",
                marginTop: "16px",
              }}
            >
              {[
                "Next.js 14",
                "Prisma ORM",
                "MySQL",
                "TypeScript",
                "React Native / Expo",
                "Cloudinary",
                "Vercel",
              ].map((chip) => (
                <span
                  key={chip}
                  style={{
                    fontSize: "11px",
                    padding: "3px 10px",
                    border: "1px solid #e4e3de",
                    color: "#6b6b68",
                    letterSpacing: "0.03em",
                    background: "#f9f8f6",
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "dfd" ? (
          <div>
            <div
              style={{
                padding: "14px 18px",
                background: "#f8ede6",
                border: "1px solid #e8c8b8",
                fontSize: "13px",
                color: "#b85c2a",
                marginBottom: "20px",
                lineHeight: 1.6,
              }}
            >
              <strong style={{ fontWeight: 600 }}>29 diagrams produced</strong>{" "}
              for this system — 1 context diagram, 2 Level 0 DFDs (Librarian
              flow + Borrower flow), and 27 Level 1 DFDs covering every
              sub-process.
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "12px",
              }}
            >
              {[
                {
                  frameId: "dfd-context",
                  label: "Context Diagram",
                  file: "dfd-context.png",
                  icon: "◎",
                },
                {
                  frameId: "dfd-l0-librarian",
                  label: "Level 0 · Librarian Flow",
                  file: "dfd-l0-librarian.png",
                  icon: "◈",
                },
                {
                  frameId: "dfd-l0-borrower",
                  label: "Level 0 · Borrower Flow",
                  file: "dfd-l0-borrower.png",
                  icon: "◈",
                },
                {
                  frameId: "dfd-l1-1",
                  label: "1.0 Borrow Request",
                  file: "dfd-l1-01.png",
                  icon: "◻",
                },
                {
                  frameId: "dfd-l1-2",
                  label: "2.0 Availability Check",
                  file: "dfd-l1-02.png",
                  icon: "◻",
                },
                {
                  frameId: "dfd-l1-3",
                  label: "3.0 Return Process",
                  file: "dfd-l1-03.png",
                  icon: "◻",
                },
                {
                  frameId: "dfd-l1-4",
                  label: "4.0 Authentication",
                  file: "dfd-l1-04.png",
                  icon: "◻",
                },
                {
                  frameId: "dfd-l1-5",
                  label: "Level 1 · Sample",
                  file: "dfd-l1-05.png",
                  icon: "◻",
                },
                {
                  frameId: "dfd-l1-6",
                  label: "Level 1 · Sample",
                  file: "dfd-l1-06.png",
                  icon: "◻",
                },
              ].map((f) => {
                const src = "";
                const hasImage = Boolean(src);

                return (
                  <div
                    key={f.frameId}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div
                      id={f.frameId}
                      role={hasImage ? "button" : undefined}
                      tabIndex={hasImage ? 0 : undefined}
                      onClick={() => {
                        if (hasImage) expandDFD(src);
                      }}
                      onKeyDown={(e) => {
                        if (!hasImage) return;
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          expandDFD(src);
                        }
                      }}
                      style={{
                        border: "1px solid #e4e3de",
                        background: "#ffffff",
                        aspectRatio: "4/3",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        position: "relative",
                        overflow: "hidden",
                        cursor: hasImage ? "zoom-in" : "default",
                      }}
                    >
                      {hasImage ? (
                        <img
                          src={src}
                          alt={f.label}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      ) : (
                        <>
                          <div style={{ fontSize: "28px", opacity: 0.2 }}>
                            {f.icon}
                          </div>
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#b8b7b2",
                              letterSpacing: "0.06em",
                              textAlign: "center",
                              padding: "0 12px",
                              lineHeight: 1.5,
                            }}
                          >
                            {f.label}
                            <br />
                            Add your export here
                          </div>
                          <div
                            style={{
                              fontFamily:
                                "var(--font-geist-mono, ui-monospace)",
                              fontSize: "10px",
                              color: "#b8b7b2",
                              opacity: 0.7,
                            }}
                          >
                            {f.file}
                          </div>
                        </>
                      )}
                    </div>
                    <div style={{ fontSize: "11px", color: "#6b6b68" }}>
                      {f.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {activeTab === "access" ? (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      padding: "10px 14px",
                      textAlign: "left",
                      borderBottom: "2px solid #e4e3de",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#6b6b68",
                      background: "#f9f8f6",
                    }}
                  >
                    Page / Feature
                  </th>
                  {["Librarian", "Student / Teacher", "Admin"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "10px 14px",
                        textAlign: "center",
                        borderBottom: "2px solid #e4e3de",
                        background: "#111110",
                        color: "#f9f8f6",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {kcmiRam.map(([page, desc, roles]) => (
                  <tr key={page}>
                    <td
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #e4e3de",
                        background: "#f9f8f6",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#111110",
                        }}
                      >
                        {page}
                      </div>
                      <div style={{ fontSize: "11px", color: "#b8b7b2" }}>
                        {desc}
                      </div>
                    </td>
                    {roles.map((r, idx) => (
                      <td
                        key={`${page}-${idx}`}
                        style={{
                          padding: "10px 14px",
                          borderBottom: "1px solid #e4e3de",
                          textAlign: "center",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            padding: "3px 10px",
                            fontSize: "11px",
                            fontWeight: 700,
                            background: accStyle[r].bg,
                            color: accStyle[r].fg,
                          }}
                        >
                          {r}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {activeTab === "arch" ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "1px",
              background: "#e4e3de",
              border: "1px solid #e4e3de",
            }}
          >
            {[
              [
                "Frontend",
                "Next.js 14",
                [
                  "Staff web dashboard",
                  "Student borrow portal",
                  "Public catalogue page",
                ],
              ],
              [
                "Mobile",
                "React Native / Expo",
                ["Librarian mobile app", "Barcode scanning", "Same API as web"],
              ],
              [
                "API Layer",
                "Next.js API Routes",
                ["12 API endpoints", "JWT authentication", "Role middleware"],
              ],
              [
                "Database",
                "Prisma + MySQL",
                ["18 models", "Normalized schema", "19 BorrowStatus states"],
              ],
              [
                "Storage",
                "Cloudinary",
                ["Book cover images", "Auto-optimize on upload"],
              ],
              [
                "Deploy",
                "Vercel",
                ["Web + API on Vercel", "Expo build for mobile"],
              ],
            ].map(([tier, name, items]) => (
              <div
                key={String(tier)}
                style={{ background: "#f9f8f6", padding: "18px 20px" }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                  }}
                >
                  {tier}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#111110",
                    marginBottom: "4px",
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  {(items as string[]).map((it) => (
                    <div
                      key={it}
                      style={{ fontSize: "12px", color: "#6b6b68" }}
                    >
                      {it}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RentalDetailedContent({
  variant = "rental",
}: {
  variant?: "rental" | "government";
}) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "access" | "req" | "arch"
  >("overview");

  if (variant !== "government") return null;

  const govRam = [
    [
      "Public Evaluation (No Login)",
      "External users submit evaluations",
      ["R", "R", "R", "✓"],
    ],
    [
      "Staff Dashboard",
      "Daily processing and submissions",
      ["R", "✓", "✕", "✕"],
    ],
    ["Manager Review", "Approve/reject submissions", ["R", "R", "✓", "✕"]],
    ["Admin Panel", "Configure roles and audit logs", ["R", "✓", "✓", "✓"]],
    ["Audit Logs", "Track changes for compliance", ["R", "R", "R", "✓"]],
  ] as const;

  const accStyle: Record<string, { bg: string; fg: string }> = {
    "✓": { bg: "#dcfce7", fg: "#166534" },
    R: { bg: "#dbeafe", fg: "#1d4ed8" },
    "✕": { bg: "#fee2e2", fg: "#991b1b" },
  };

  const reqTrace = [
    ["REQ-01", "Define 4 roles with clear permissions", "Completed"],
    ["REQ-02", "Public evaluation page must be login-free", "Completed"],
    ["REQ-03", "Audit changes to submissions and approvals", "In Progress"],
    [
      "REQ-04",
      "Modernize legacy CodeIgniter workflow to Laravel + React",
      "In Progress",
    ],
  ] as const;

  const setTab = (tab: typeof activeTab) => setActiveTab(tab);

  return (
    <div style={{ background: "#fff", borderTop: "1px solid #e4e3de" }}>
      <div style={{ display: "flex", borderBottom: "1px solid #e4e3de" }}>
        {[
          { id: "overview", label: "Overview" },
          { id: "access", label: "Role Access Matrix" },
          { id: "req", label: "Requirements Trace" },
          { id: "arch", label: "Architecture" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as any)}
            style={{
              padding: "12px 20px",
              fontSize: "12px",
              fontWeight: 500,
              color: activeTab === t.id ? "#111110" : "#b8b7b2",
              cursor: "pointer",
              border: "none",
              background: "none",
              fontFamily: "var(--font-geist, system-ui)",
              borderBottom:
                activeTab === t.id
                  ? "2px solid #111110"
                  : "2px solid transparent",
              transition: "all 0.15s",
              letterSpacing: "0.03em",
              marginBottom: "-1px",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "28px 36px" }}>
        {activeTab === "overview" ? (
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "1px",
                background: "#e4e3de",
                border: "1px solid #e4e3de",
                marginBottom: "24px",
              }}
            >
              {[
                ["Stakeholder", "CHEDRO 12", "Government office"],
                ["Scope", "Workflow + UI Redesign", "Modernization plan"],
                [
                  "My Role",
                  "Systems Analyst Intern",
                  "Interviews · roles · flows",
                ],
                ["Status", "In Progress", "Internship deliverable"],
              ].map(([l, v, s]) => (
                <div
                  key={l}
                  style={{ background: "#f9f8f6", padding: "16px 18px" }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#b8b7b2",
                      marginBottom: "6px",
                    }}
                  >
                    {l}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "#111110",
                      fontWeight: 500,
                    }}
                  >
                    {v}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#6b6b68",
                      marginTop: "2px",
                    }}
                  >
                    {s}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                border: "1px solid #e4e3de",
                padding: "18px",
                background: "#ffffff",
                marginBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#ef4444" }}>●</span> The problem
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#6b6b68",
                    lineHeight: 1.65,
                  }}
                >
                  The CHEDRO 12 system was running on an older stack
                  (CodeIgniter) and had workflow issues staff encountered daily.
                  We validated pain points directly with the users, then planned
                  a modernization to a Laravel + React build while preserving
                  the existing process.
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ color: "#3b82f6" }}>●</span> What I did
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {[
                    "Identified who uses the system and what each person needs to do",
                    "Mapped four access levels: combined supervisor/admin, staff employees, managers, and a public-facing evaluation page requiring no login",
                    "Redesigned the UI and translated the legacy workflow into a clearer, role-based experience for the new Laravel + React build",
                  ].map((it) => (
                    <div
                      key={it}
                      style={{
                        fontSize: "12px",
                        color: "#6b6b68",
                        lineHeight: 1.55,
                      }}
                    >
                      — {it}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <div
                  style={{
                    padding: "14px 18px",
                    background: "#f8ede6",
                    border: "1px solid #e8c8b8",
                    fontSize: "13px",
                    color: "#b85c2a",
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ fontWeight: 600 }}>Key decision:</strong>{" "}
                  merge the supervisor and admin into a single role to reduce
                  overhead, while keeping the public evaluation page login-free.
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "6px",
                flexWrap: "wrap",
              }}
            >
              {[
                "Requirements Gathering",
                "Role Mapping",
                "Access Control Design",
                "UI Redesign",
                "Government Context",
              ].map((chip) => (
                <span
                  key={chip}
                  style={{
                    fontSize: "11px",
                    padding: "3px 10px",
                    border: "1px solid #e4e3de",
                    color: "#6b6b68",
                    letterSpacing: "0.03em",
                    background: "#f9f8f6",
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "access" ? (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      padding: "10px 14px",
                      textAlign: "left",
                      borderBottom: "2px solid #e4e3de",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#6b6b68",
                      background: "#f9f8f6",
                    }}
                  >
                    Page / Feature
                  </th>
                  {["Public", "Staff", "Manager", "Supervisor/Admin"].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          padding: "10px 14px",
                          textAlign: "center",
                          borderBottom: "2px solid #e4e3de",
                          background: "#111110",
                          color: "#f9f8f6",
                          fontSize: "10px",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {govRam.map(([page, desc, roles]) => (
                  <tr key={page}>
                    <td
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #e4e3de",
                        background: "#f9f8f6",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#111110",
                        }}
                      >
                        {page}
                      </div>
                      <div style={{ fontSize: "11px", color: "#b8b7b2" }}>
                        {desc}
                      </div>
                    </td>
                    {roles.map((r, idx) => (
                      <td
                        key={`${page}-${idx}`}
                        style={{
                          padding: "10px 14px",
                          borderBottom: "1px solid #e4e3de",
                          textAlign: "center",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            padding: "3px 10px",
                            fontSize: "11px",
                            fontWeight: 700,
                            background: accStyle[r].bg,
                            color: accStyle[r].fg,
                          }}
                        >
                          {r}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {activeTab === "req" ? (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <thead>
                <tr>
                  {["ID", "Requirement", "Status"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "10px 14px",
                        textAlign: "left",
                        borderBottom: "2px solid #e4e3de",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#6b6b68",
                        background: "#f9f8f6",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reqTrace.map(([id, req, status]) => (
                  <tr key={id}>
                    <td
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #e4e3de",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-geist-mono, ui-monospace)",
                          fontSize: "11px",
                        }}
                      >
                        {id}
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #e4e3de",
                      }}
                    >
                      {req}
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #e4e3de",
                      }}
                    >
                      {status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {activeTab === "arch" ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "1px",
              background: "#e4e3de",
              border: "1px solid #e4e3de",
            }}
          >
            {[
              [
                "Legacy",
                "CodeIgniter",
                ["Workflow issues", "Hard to maintain", "Unclear roles"],
              ],
              [
                "Target",
                "Laravel + React",
                ["Role-based UI", "Clear workflows", "Modern stack"],
              ],
              [
                "Design",
                "Access Matrix",
                ["4 roles mapped", "No-login public page", "Audit visibility"],
              ],
            ].map(([tier, name, items]) => (
              <div
                key={String(tier)}
                style={{ background: "#f9f8f6", padding: "18px 20px" }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#b8b7b2",
                    marginBottom: "8px",
                  }}
                >
                  {tier}
                </div>
                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#111110",
                    marginBottom: "4px",
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                  }}
                >
                  {(items as string[]).map((it) => (
                    <div
                      key={it}
                      style={{ fontSize: "12px", color: "#6b6b68" }}
                    >
                      {it}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
