"use client";

import { useEffect, useState } from "react";

type ThinkItem = {
  num: string;
  title: string;
  body: React.ReactNode;
};

class BrandHowIThinkModel {
  public getItems(): ThinkItem[] {
    return [
      {
        num: "01",
        title: "Start with the data model",
        body: (
          <>
            Every system decision flows from how the data is structured. I
            normalize before I build UI.{" "}
            <em>Schema first, interface second.</em>
          </>
        ),
      },
      {
        num: "02",
        title: "Authentication lives in the architecture",
        body: (
          <>
            Adding auth later breaks architecture. I design role boundaries
            before writing a single route.{" "}
            <em>Access is not a feature — it is the foundation.</em>
          </>
        ),
      },
      {
        num: "03",
        title: "State machines govern workflows",
        body: (
          <>
            Borrowing status, reservation flows, billing states — all explicit,
            never implicit.{" "}
            <em>If a transition is not defined, it cannot happen.</em>
          </>
        ),
      },
      {
        num: "04",
        title: "Stakeholders define success, not requirements docs",
        body: (
          <>
            A requirement document that doesn&apos;t trace back to a stakeholder
            problem is fiction. <em>I gather, then I write.</em>
          </>
        ),
      },
      {
        num: "05",
        title: "What I&apos;m learning next",
        body: (
          <>
            Formal systems analysis methods — Use Case modeling,
            entity-relationship diagramming, and data flow diagrams. And writing
            my first meaningful tests.{" "}
            <em>The sequence matters as much as the code.</em>
          </>
        ),
      },
    ];
  }
}

function useRevealOnScroll() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08 },
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ready]);
}

export function BrandHowIThink() {
  useRevealOnScroll();

  const model = new BrandHowIThinkModel();
  const items = model.getItems();

  return (
    <section
      id="think"
      style={{
        borderBottom: "1px solid #d8d3c8",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "#f5f2ec",
      }}
    >
      <div
        className="reveal"
        style={{
          padding: "clamp(64px,8vw,110px) clamp(32px,5vw,64px)",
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
            marginBottom: "28px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          How I think
          <span style={{ flex: 1, height: "1px", background: "#d8d3c8" }} />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(44px,5.2vw,72px)",
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: "#1a1916",
            marginBottom: "22px",
            fontWeight: 700,
          }}
        >
          Principles that
          <br />
          guide every
          <br />
          system I touch.
        </h2>

        <p
          style={{
            fontSize: "15px",
            color: "#5a544f",
            lineHeight: 1.8,
            maxWidth: "420px",
            fontWeight: 300,
          }}
        >
          These aren&apos;t tools I use. They&apos;re positions I take — on how
          systems should be designed, documented, and handed off. A creative
          agency doesn&apos;t just hire skills. They hire a way of thinking.
        </p>
      </div>

      <div
        style={{
          background: "#ede9e0",
          padding: "clamp(64px,8vw,110px) clamp(32px,5vw,64px)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {items.map((i) => (
            <div
              key={i.num}
              className="reveal"
              style={{
                background: "#f5f2ec",
                border: "1px solid #d8d3c8",
                padding: "22px 24px",
                display: "grid",
                gridTemplateColumns: "44px 1fr",
                gap: "14px",
                cursor: "default",
                transition: "background 0.15s ease, transform 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ede9e0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#f5f2ec";
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "10px",
                  color: "#b5b0a8",
                  letterSpacing: "0.1em",
                }}
              >
                {i.num}
              </div>
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#1a1916",
                    fontWeight: 600,
                    marginBottom: "6px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {i.title}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#5a544f",
                    lineHeight: 1.7,
                  }}
                >
                  {i.body}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .reveal {
          opacity: 0;
          transform: translateY(18px);
          transition:
            opacity 0.55s ease,
            transform 0.55s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
