"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading, MorphText } from "@/components/motion/MorphText";
import { Button } from "@/components/ui/Button";
import { personalInfo } from "@/data/projects";

export function Contact() {
  const { config, layout, mode } = useMode();
  const isAdvertising = mode === "advertising";
  const isPublic = mode === "public";

  // CTA Dominant layout for advertising
  if (layout.contactLayout === "cta-dominant") {
    return (
      <section
        id="contact"
        className="section"
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <div className="container">
          <div className="flex flex-col items-center text-center">
            <SpringBox layoutId="contactHeading" stagger="sectionHeadings">
              <MorphHeading
                as="h2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "64px",
                  fontWeight: 900,
                  color: "var(--color-text)",
                  marginBottom: "48px",
                  textTransform: "uppercase",
                  letterSpacing: "-0.02em",
                }}
              >
                {config.microcopy.contactHeading}
              </MorphHeading>
            </SpringBox>

            <SpringBox layoutId="contactCta" stagger="buttons">
              <Button href={`mailto:${personalInfo.email}`}>
                {personalInfo.email}
              </Button>
            </SpringBox>
          </div>
        </div>
      </section>
    );
  }

  // Form layouts for corporate and public
  if (
    layout.contactLayout === "form" ||
    layout.contactLayout === "accessible-form"
  ) {
    return (
      <section
        id="contact"
        className="section"
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <div className="container">
          <SpringBox layoutId="contactHeading" stagger="sectionHeadings">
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
              {config.microcopy.contactHeading}
            </MorphHeading>
          </SpringBox>

          <SpringBox layoutId="contactContent" stagger="cards">
            <form
              className="max-w-lg"
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label
                  htmlFor="name"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    color: "var(--color-text)",
                    marginBottom: "8px",
                  }}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    border: `2px solid ${isPublic ? "var(--color-text-muted)" : "var(--color-surface)"}`,
                    borderRadius: "var(--radius-button)",
                    backgroundColor: "var(--color-bg)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    color: "var(--color-text)",
                    marginBottom: "8px",
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    border: `2px solid ${isPublic ? "var(--color-text-muted)" : "var(--color-surface)"}`,
                    borderRadius: "var(--radius-button)",
                    backgroundColor: "var(--color-bg)",
                    color: "var(--color-text)",
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    color: "var(--color-text)",
                    marginBottom: "8px",
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontFamily: "var(--font-ui)",
                    fontSize: "var(--font-size-body)",
                    border: `2px solid ${isPublic ? "var(--color-text-muted)" : "var(--color-surface)"}`,
                    borderRadius: "var(--radius-button)",
                    backgroundColor: "var(--color-bg)",
                    color: "var(--color-text)",
                    resize: "vertical",
                  }}
                />
              </div>

              <Button>Send message</Button>
            </form>
          </SpringBox>
        </div>
      </section>
    );
  }

  // Email display layout for brand
  return (
    <section
      id="contact"
      className="section"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="container">
        <SpringBox layoutId="contactHeading" stagger="sectionHeadings">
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
            {config.microcopy.contactHeading}
          </MorphHeading>
        </SpringBox>

        <SpringBox layoutId="contactContent" stagger="cards">
          <a
            href={`mailto:${personalInfo.email}`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 6vw, 64px)",
              fontWeight: 700,
              color: "var(--color-primary)",
              textDecoration: "none",
              display: "block",
              marginBottom: "32px",
            }}
          >
            {personalInfo.email}
          </a>

          <Button href={`mailto:${personalInfo.email}`}>Get in touch</Button>
        </SpringBox>
      </div>
    </section>
  );
}
