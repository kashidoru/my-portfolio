"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading } from "@/components/motion/MorphText";
import { personalInfo } from "@/data/projects";

export function About() {
  const { config, layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isEcommerce = mode === "ecommerce";
  const isCorporate = mode === "corporate";
  const isBrand = mode === "brand";

  // Brand mode styling
  if (isBrand) {
    return (
      <section
        id="about"
        style={{
          borderBottom: "1px solid #d8d3c8",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          background: "#f5f2ec",
        }}
      >
        <div
          style={{
            padding: "clamp(48px,6vw,80px) clamp(32px,5vw,64px)",
            borderRight: "1px solid #d8d3c8",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "10px",
              color: "#c0622f",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "32px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            About
            <span style={{ flex: 1, height: "1px", background: "#d8d3c8" }} />
          </div>

          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(32px,4vw,48px)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: "28px",
              fontWeight: 700,
              color: "#1a1916",
            }}
          >
            I map systems
            <br />
            before they
            <br />
            <em style={{ fontStyle: "italic", color: "#c0622f" }}>exist.</em>
          </h2>

          <div>
            <p
              style={{
                fontSize: "14px",
                color: "#6b6560",
                lineHeight: 1.85,
                marginBottom: "18px",
                fontWeight: 300,
              }}
            >
              I am a junior systems analyst based in Koronadal City, South
              Cotabato. I specialize in{" "}
              <strong style={{ color: "#1a1916", fontWeight: 500 }}>
                understanding what a system needs to do before anyone builds it
              </strong>
              — mapping user roles, defining access logic, documenting
              requirements, and validating what gets delivered.
            </p>
            <p
              style={{
                fontSize: "14px",
                color: "#6b6560",
                lineHeight: 1.85,
                marginBottom: "18px",
                fontWeight: 300,
              }}
            >
              I am technical enough to deploy a full-stack web application,
              review a database schema, and explain an API to someone who has
              never written code. I use AI tools deliberately — to accelerate
              work I understand, not to replace judgment I am still developing.
            </p>
            <p
              style={{
                fontSize: "14px",
                color: "#6b6560",
                lineHeight: 1.85,
                fontWeight: 300,
              }}
            >
              I completed a government internship on a real agency system under
              real constraints — no documentation, no codebase, just screenshots
              and a supervisor walkthrough. I figured out what was broken and
              built something better.
            </p>
          </div>

          <div
            style={{
              marginTop: "32px",
              padding: "20px 24px",
              border: "1px solid #d8d3c8",
              background: "#ede9e0",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "10px",
                color: "#c0622f",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Currently learning
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#6b6560",
                lineHeight: 1.6,
                fontStyle: "italic",
              }}
            >
              Formal systems analysis methods — Use Case modeling,
              entity-relationship diagrams, and data flow diagrams. The sequence
              of design decisions matters as much as the decisions themselves.
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "clamp(48px,6vw,80px) clamp(32px,5vw,64px)",
            background: "#ede9e0",
            display: "flex",
            flexDirection: "column",
            gap: "1px",
          }}
        >
          {[
            ["Systems analyzed & rebuilt", "2"],
            ["User roles mapped", "7"],
            ["Database models reviewed", "18"],
            ["Workflow states documented", "19"],
            ["Government system experience", "1"],
            ["Systems deployed", "2"],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                background: "#f5f2ec",
                border: "1px solid #d8d3c8",
                padding: "18px 22px",
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: "13px", color: "#6b6560" }}>
                {label}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "32px",
                  letterSpacing: "-0.04em",
                  color: "#1a1916",
                  fontWeight: 700,
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Stats layout for advertising mode
  if (layout.aboutLayout === "stats") {
    return (
      <section
        id="about"
        className="section"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="container">
          <SpringBox layoutId="aboutHeading" stagger="sectionHeadings">
            <MorphHeading
              as="h2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "48px",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "48px",
                textTransform: "uppercase",
              }}
            >
              {config.microcopy.aboutHeading}
            </MorphHeading>
          </SpringBox>

          <div className="grid grid-cols-4 gap-8">
            {personalInfo.stats.map((stat) => (
              <SpringBox
                key={stat.label}
                layoutId={`stat-${stat.label}`}
                stagger="cards"
              >
                <div className="text-center">
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "64px",
                      fontWeight: 900,
                      color: "var(--color-primary)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-ui)",
                      fontSize: "14px",
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginTop: "8px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              </SpringBox>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Single column prose for public mode
  if (layout.aboutLayout === "single") {
    return (
      <section
        id="about"
        className="section"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="container">
          <SpringBox layoutId="aboutHeading" stagger="sectionHeadings">
            <MorphHeading
              as="h2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "32px",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "24px",
              }}
            >
              {config.microcopy.aboutHeading}
            </MorphHeading>
          </SpringBox>

          <SpringBox layoutId="aboutContent" stagger="cards">
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-body)",
                lineHeight: "var(--line-height-body)",
                color: "var(--color-text)",
                maxWidth: "65ch",
              }}
            >
              {personalInfo.bio}
            </p>
          </SpringBox>
        </div>
      </section>
    );
  }

  // Two-column layouts for brand and corporate
  const showImage = layout.aboutLayout === "two-col-img";
  const showSkills = layout.aboutLayout === "two-col-text";
  const skills = [
    "Design Systems",
    "Brand Strategy",
    "UI/UX Design",
    "Accessibility",
    "Typography",
  ];

  return (
    <section
      id="about"
      className="section"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="container">
        <SpringBox layoutId="aboutHeading" stagger="sectionHeadings">
          <MorphHeading
            as="h2"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: isAdvertising ? "48px" : "32px",
              fontWeight: "var(--font-weight-display)",
              color: "var(--color-text)",
              marginBottom: "48px",
              textTransform: isAdvertising ? "uppercase" : "none",
            }}
          >
            {config.microcopy.aboutHeading}
          </MorphHeading>
        </SpringBox>

        <div
          className="grid gap-12"
          style={{ gridTemplateColumns: showImage ? "1fr 2fr" : "1fr 1fr" }}
        >
          {showImage && (
            <SpringBox layoutId="aboutImage" stagger="cards">
              <div
                style={{
                  aspectRatio: "3/4",
                  backgroundColor: "var(--color-primary)",
                  opacity: 0.2,
                  borderRadius: "var(--radius-card)",
                }}
                aria-label="Portrait"
              />
            </SpringBox>
          )}

          <SpringBox layoutId="aboutContent" stagger="cards">
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-body)",
                lineHeight: "var(--line-height-body)",
                color: "var(--color-text)",
                marginBottom: showSkills ? "32px" : "0",
              }}
            >
              {personalInfo.bio}
            </p>

            {showSkills && (
              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "var(--color-text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "16px",
                  }}
                >
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        fontFamily: "var(--font-ui)",
                        fontSize: "14px",
                        padding: "8px 16px",
                        backgroundColor: "var(--color-bg)",
                        borderRadius: "var(--radius-button)",
                        color: "var(--color-text)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </SpringBox>
        </div>
      </div>
    </section>
  );
}
