"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading } from "@/components/motion/MorphText";
import { personalInfo } from "@/data/projects";

export function About() {
  const { config, layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isPublic = mode === "public";
  const isCorporate = mode === "corporate";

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
