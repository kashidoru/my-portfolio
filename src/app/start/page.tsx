"use client";

import { useEffect } from "react";
import { useMode } from "@/context/ModeContext";
import { Mode } from "@/types";
import { TransitionLink } from "@/components/motion/TransitionLink";

type ModeCard = {
  mode: Mode;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  bg: string;
  ink: string;
};

class ModeLandingModel {
  public getIntro() {
    return {
      name: "Jade Lawrence S. Arcenal",
      title: "Junior Business Systems Analyst",
      oneLiner:
        "I translate stakeholder problems into system specifications — then verify what gets built matches what was documented.",
    };
  }

  public getCards(): ModeCard[] {
    return [
      {
        mode: "brand",
        title: "Brand",
        subtitle: "Editorial · deliberate",
        description:
          "Narrative-first. Read the decisions, see the work, and understand how I think about systems.",
        accent: "#b85c2a",
        bg: "#f5f2ec",
        ink: "#1a1916",
      },
      {
        mode: "advertising",
        title: "Advertising",
        subtitle: "Campaign · fast",
        description:
          "High-signal proof. Metrics, outcomes, and a sharp first impression — designed for scanning.",
        accent: "#e8450a",
        bg: "#080807",
        ink: "#f5f4f0",
      },
      {
        mode: "corporate",
        title: "Corporate",
        subtitle: "Institutional · precise",
        description:
          "Dashboard-style modules. Requirements, governance artifacts, and delivery proof — structured like internal documentation.",
        accent: "#2563eb",
        bg: "#f1f5f9",
        ink: "#0f172a",
      },
      {
        mode: "ecommerce",
        title: "E-commerce",
        subtitle: "Client-facing · approachable",
        description:
          "A friendly view for non-technical readers — what changes, why it matters, and how to start a project.",
        accent: "#111111",
        bg: "#ffffff",
        ink: "#111111",
      },
    ];
  }
}

export default function StartPage() {
  const { setMode } = useMode();
  const model = new ModeLandingModel();
  const intro = model.getIntro();
  const cards = model.getCards();

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-mode", "public");
    }
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0b0a",
        color: "#f5f4f0",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "clamp(28px, 5vw, 64px)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "24px",
            marginBottom: "36px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "10px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#8b8178",
                marginBottom: "10px",
              }}
            >
              Mode Selector
            </div>
            <div
              style={{
                fontFamily: "var(--font-instrument), Georgia, serif",
                fontSize: "clamp(28px, 3.8vw, 44px)",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                marginBottom: "8px",
              }}
            >
              {intro.name}
            </div>
            <div
              style={{
                fontSize: "13px",
                color: "#cbd5e1",
                marginBottom: "12px",
              }}
            >
              {intro.title}
            </div>
            <div
              style={{ fontSize: "14px", color: "#a3a3a3", maxWidth: "70ch" }}
            >
              {intro.oneLiner}
            </div>
          </div>

          <TransitionLink
            href="/"
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "11px",
              color: "#a3a3a3",
              textDecoration: "none",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              paddingTop: "6px",
              whiteSpace: "nowrap",
            }}
          >
            Back to main portfolio
          </TransitionLink>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "16px",
          }}
        >
          {cards.map((c) => (
            <div
              key={c.mode}
              style={{
                border: "1px solid #1f1f1d",
                background: "#0f0f0e",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "18px 18px 14px",
                  borderBottom: "1px solid #1f1f1d",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "12px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow-cond)",
                      fontSize: "22px",
                      fontWeight: 900,
                      letterSpacing: "0.02em",
                      textTransform: "uppercase",
                      color: "#f5f4f0",
                      marginBottom: "4px",
                    }}
                  >
                    {c.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "10px",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#a3a3a3",
                    }}
                  >
                    {c.subtitle}
                  </div>
                </div>

                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "999px",
                    background: c.accent,
                    flexShrink: 0,
                  }}
                />
              </div>

              <div style={{ padding: "16px 18px 18px" }}>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#cbd5e1",
                    lineHeight: 1.6,
                    marginBottom: "14px",
                  }}
                >
                  {c.description}
                </div>

                <TransitionLink
                  href="/systems"
                  onClick={() => setMode(c.mode)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: `1px solid ${c.accent}`,
                    color: "#f5f4f0",
                    textDecoration: "none",
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    width: "100%",
                  }}
                >
                  Enter {c.title} →
                </TransitionLink>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "18px",
            fontFamily: "var(--font-dm-mono)",
            fontSize: "10px",
            color: "#6b6b68",
            letterSpacing: "0.06em",
          }}
        >
          Tip: share this page when someone asks “which version should I view?”
        </div>

        <style jsx global>{`
          @media (max-width: 860px) {
            body {
              overflow-x: hidden;
            }
            main > div {
              padding: 24px !important;
            }
          }
          @media (max-width: 760px) {
            main > div > div:nth-child(2) {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}
