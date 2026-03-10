"use client";

import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading, MorphText } from "@/components/motion/MorphText";
import { Button } from "@/components/ui/Button";
import { AdvertisingPage } from "@/components/advertising/AdvertisingLayout";
import { projects } from "@/data/projects";

export function Hero() {
  const { config, layout, mode } = useMode();

  const getHeroStyles = () => {
    switch (layout.heroSize) {
      case "xlarge":
        return {
          fontSize: "120px",
          textTransform: "uppercase" as const,
          letterSpacing: "-0.04em",
          lineHeight: 0.88,
        };
      case "large":
        return {
          fontSize: "72px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.0,
        };
      case "medium":
        return {
          fontSize: "40px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.1,
        };
      case "small":
        return {
          fontSize: "36px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.2,
        };
      default:
        return {
          fontSize: "72px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.0,
        };
    }
  };

  const heroStyles = getHeroStyles();
  const isAdvertising = mode === "advertising";
  const isBrand = mode === "brand";

  // Brand Mode hero per wireframe - clean, no duplicate sections
  if (isBrand) {
    return (
      <section
        id="hero"
        style={{
          minHeight: "88vh",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          borderBottom: "1px solid #d8d3c8",
          overflow: "hidden",
          background: "#f5f2ec",
        }}
      >
        <div
          style={{
            padding: "clamp(16px,2vw,24px) clamp(32px,5vw,80px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: "1px solid #d8d3c8",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "18px",
              top: "50%",
              transform: "translateY(-50%) rotate(-90deg)",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "9px",
              color: "#d8d3c8",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Systems Analyst · 2025
          </div>

          <div>
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "11px",
                color: "#c0622f",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span style={{ color: "#d8d3c8" }}>01</span>
              Junior Business Systems Analyst
            </div>

            <h1
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(52px, 6.5vw, 96px)",
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "#1a1916",
                marginBottom: "32px",
                fontWeight: 700,
              }}
            >
              I define what
              <br />
              gets built,
              <em
                style={{
                  fontStyle: "italic",
                  color: "#c0622f",
                  display: "block",
                  fontWeight: 700,
                }}
              >
                then help
                <br />
                build it.
              </em>
            </h1>

            <p
              style={{
                fontSize: "16px",
                color: "#6b6560",
                lineHeight: 1.8,
                maxWidth: "440px",
                marginBottom: "48px",
                fontWeight: 300,
              }}
            >
              Based in Koronadal City, South Cotabato. I map systems before they
              exist —{" "}
              <strong style={{ color: "#1a1916", fontWeight: 500 }}>
                user roles, access logic, state machines, requirements
              </strong>
              — so that when development starts, every decision has a reason.
            </p>

            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <a
                href="#work"
                style={{
                  padding: "13px 32px",
                  background: "#1a1916",
                  border: "none",
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#f5f2ec",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                See the work
              </a>
              <a
                href="#decisions"
                style={{
                  fontSize: "12px",
                  color: "#6b6560",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                Read my decisions <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "10px",
              color: "#b5b0a8",
              letterSpacing: "0.08em",
              marginTop: "48px",
            }}
          >
            Koronadal City, South Cotabato, PH
          </div>
        </div>

        <div
          style={{
            background: "#ede9e0",
            padding: "clamp(48px,6vw,96px) clamp(32px,5vw,64px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              right: "-10px",
              fontFamily: "var(--font-playfair)",
              fontSize: "200px",
              fontWeight: 900,
              color: "#e8e3d8",
              lineHeight: 1,
              pointerEvents: "none",
              letterSpacing: "-0.08em",
            }}
          >
            SA
          </div>

          <div
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "10px",
              color: "#b5b0a8",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginBottom: "32px",
              position: "relative",
              zIndex: 1,
            }}
          >
            How I approach every system
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {[
              {
                n: "01",
                t: "Stakeholder requirements first",
                b: "Before drawing a single flow, I ask: who has the problem, what does it cost them, and what does success look like to them — not to me.",
              },
              {
                n: "02",
                t: "Map roles before pages",
                b: "Every page is an access control decision. I define who can see what and why before any interface exists.",
              },
              {
                n: "03",
                t: "Model states before code",
                b: "Every workflow has explicit states and valid transitions. No ambiguous states — each one is a business rule enforced at the data layer.",
              },
              {
                n: "04",
                t: "Document gaps honestly",
                b: "If a requirement is still in progress, it is tracked — not hidden. A systems analyst who shows gaps is more trusted than one who hides them.",
              },
            ].map((s) => (
              <div
                key={s.n}
                style={{
                  background: "#f5f2ec",
                  border: "1px solid #d8d3c8",
                  padding: "20px 24px",
                  display: "grid",
                  gridTemplateColumns: "36px 1fr",
                  gap: "14px",
                  alignItems: "start",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "28px",
                    color: "#d8d3c8",
                    lineHeight: 1,
                    fontWeight: 700,
                  }}
                >
                  {s.n}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#1a1916",
                      marginBottom: "4px",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {s.t}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b6560",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.b}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              padding: "8px 16px",
              border: "1px solid #d8d3c8",
              background: "#f5f2ec",
              fontSize: "11px",
              color: "#6b6560",
              marginTop: "32px",
              letterSpacing: "0.04em",
              position: "relative",
              zIndex: 1,
              width: "fit-content",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#22c55e",
              }}
            />
            Open to work · Junior Business Systems Analyst
          </div>
        </div>
      </section>
    );
  }

  // Advertising Mode hero per wireframe - FULL LAYOUT
  if (isAdvertising) {
    return <AdvertisingPage />;
  }

  // Default hero for other modes
  return (
    <section
      id="work"
      className="section"
      style={{
        minHeight: isAdvertising ? "60vh" : "auto",
        display: "flex",
        alignItems: isAdvertising ? "flex-start" : "center",
        paddingTop: isAdvertising ? "120px" : undefined,
      }}
    >
      <div className="container">
        <div
          className="flex flex-col"
          style={{
            alignItems:
              layout.heroAlignment === "center" ? "center" : "flex-start",
            textAlign: layout.heroAlignment === "center" ? "center" : "left",
          }}
        >
          <SpringBox layoutId="heroHeading" stagger="heroHeading">
            <MorphHeading
              as="h1"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "24px",
                ...heroStyles,
              }}
            >
              {config.microcopy.heroTagline}
            </MorphHeading>
          </SpringBox>

          <SpringBox
            layoutId="heroSub"
            stagger="heroSub"
            style={{
              alignSelf: isAdvertising ? "flex-end" : "auto",
              marginTop: isAdvertising ? "auto" : "0",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-body)",
                color: "var(--color-text-muted)",
                maxWidth: "500px",
                marginBottom: "32px",
              }}
            >
              {projects.length} projects · Design systems strategist
            </p>
          </SpringBox>

          <SpringBox
            layoutId="heroCta"
            stagger="heroCta"
            style={{
              alignSelf: isAdvertising ? "flex-end" : "auto",
            }}
          >
            <Button href="#work">
              <MorphText value={config.microcopy.ctaLabel} />
            </Button>
          </SpringBox>
        </div>
      </div>
    </section>
  );
}
