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
  const isEcommerce = mode === "ecommerce";
  const isBrand = mode === "brand";

  // Brand mode styling from page.tsx
  if (isBrand) {
    return (
      <section
        id="contact"
        style={{
          padding: "clamp(56px,7vw,96px) clamp(32px,5vw,64px)",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          alignItems: "end",
          background: "#f5f2ec",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(36px,5vw,60px)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              marginBottom: "20px",
              fontWeight: 700,
              color: "#1a1916",
            }}
          >
            Let&apos;s define
            <br />
            what gets
            <br />
            <em style={{ fontStyle: "italic", color: "#c0622f" }}>built.</em>
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#6b6560",
              lineHeight: 1.7,
              marginBottom: "32px",
              maxWidth: "380px",
              fontWeight: 300,
            }}
          >
            Available for junior systems analyst and IT business analyst roles.
            I respond within 48 hours. Based in Koronadal City — open to remote.
          </p>
          <a
            href="mailto:Jadelawrencea@gmail.com"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "20px",
              color: "#1a1916",
              textDecoration: "none",
              display: "block",
              marginBottom: "20px",
            }}
          >
            Jadelawrencea@gmail.com
          </a>
          <div style={{ display: "flex", gap: "20px" }}>
            {[
              { label: "GitHub", href: "https://github.com/kashidoru" },
              { label: "LinkedIn", href: "#" },
              { label: "System Demo", href: "/systems" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontSize: "12px",
                  color: "#6b6560",
                  textDecoration: "none",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                {l.label}{" "}
                <span style={{ fontSize: "10px" }} aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div
            style={{
              border: "1px solid #d8d3c8",
              padding: "28px 30px",
              background: "#ede9e0",
              display: "inline-block",
              textAlign: "left",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "10px",
                color: "#b5b0a8",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "8px",
              }}
            >
              Resume
            </div>
            <div
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "17px",
                color: "#1a1916",
                marginBottom: "3px",
                fontWeight: 700,
              }}
            >
              Jade Lawrence S. Arcenal
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#6b6560",
                marginBottom: "16px",
              }}
            >
              Junior Systems Analyst · Koronadal City, PH
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "5px",
                marginBottom: "20px",
              }}
            >
              {["Requirements", "Flow Design", "Next.js", "Figma"].map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "10px",
                    padding: "3px 9px",
                    border: "1px solid #d8d3c8",
                    color: "#6b6560",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href="#"
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "11px 0",
                background: "#1a1916",
                color: "#f5f2ec",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                cursor: "pointer",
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
              fontSize: "11px",
              color: "#b5b0a8",
              textAlign: "right",
              marginTop: "10px",
              fontFamily: "var(--font-dm-mono)",
              letterSpacing: "0.04em",
            }}
          >
            Updated March 2026
          </div>
        </div>
      </section>
    );
  }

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
                    border: `2px solid ${isEcommerce ? "var(--color-text-muted)" : "var(--color-surface)"}`,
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
                    border: `2px solid ${isEcommerce ? "var(--color-text-muted)" : "var(--color-surface)"}`,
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
                    border: `2px solid ${isEcommerce ? "var(--color-text-muted)" : "var(--color-surface)"}`,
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
