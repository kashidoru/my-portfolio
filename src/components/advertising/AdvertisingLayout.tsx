"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { Mode } from "@/types";
import { FileText, Users, Settings2, Database, Building2 } from "lucide-react";

// ───────────────────────────────────────────
// MAIN HEADLINE - SHIPPED. ON TIME.
// ───────────────────────────────────────────
function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".ad-reveal"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function AdvertisingWorkCard({
  cat,
  status,
  statusTone,
  title,
  quote,
  metrics,
  chips,
}: {
  cat: string;
  status: string;
  statusTone: "live" | "wip";
  title: React.ReactNode;
  quote: React.ReactNode;
  metrics: { val: string; lbl: React.ReactNode }[];
  chips: string[];
}) {
  const statusStyle =
    statusTone === "live"
      ? { background: "#052e16", color: "#4ade80" }
      : { background: "#1c1007", color: "#fb923c" };

  return (
    <div
      className="ad-reveal"
      style={{
        background: "#080807",
        padding: "clamp(24px,3vw,40px)",
        opacity: 0,
        transform: "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "14px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#e8450a",
          }}
        >
          {cat}
        </span>
        <span
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "3px 9px",
            ...statusStyle,
          }}
        >
          {status}
        </span>
      </div>

      <div
        style={{
          fontFamily: "var(--font-barlow-cond)",
          fontSize: "clamp(24px,2.8vw,36px)",
          fontWeight: 800,
          textTransform: "uppercase",
          lineHeight: 0.92,
          letterSpacing: "-0.01em",
          marginBottom: "14px",
          color: "#f5f4f0",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontFamily: "var(--font-barlow)",
          fontSize: "13px",
          fontStyle: "italic",
          color: "#555552",
          lineHeight: 1.7,
          marginBottom: "16px",
          paddingLeft: "12px",
          borderLeft: "2px solid #e8450a",
        }}
      >
        {quote}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "1px",
          background: "#1e1e1c",
          border: "1px solid #1e1e1c",
          marginBottom: "16px",
        }}
      >
        {metrics.map((m) => (
          <div
            key={String(m.val)}
            style={{ background: "#0f0f0e", padding: "10px 12px" }}
          >
            <div
              style={{
                fontFamily: "var(--font-barlow-cond)",
                fontSize: "22px",
                fontWeight: 800,
                color: "#f5f4f0",
                lineHeight: 1,
                letterSpacing: "-0.02em",
              }}
            >
              {m.val}
            </div>
            <div
              style={{
                fontFamily: "var(--font-barlow-semi)",
                fontSize: "9px",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#555552",
                marginTop: "2px",
              }}
            >
              {m.lbl}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
        {chips.map((c) => (
          <span
            key={c}
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "3px 9px",
              border: "1px solid #1e1e1c",
              color: "#2a2a28",
            }}
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AdvertisingHero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "clamp(560px, 88vh, 820px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        paddingTop: "clamp(1px, 2.1vw, 20px)",
        paddingBottom: "clamp(28px,4vw,48px)",
        paddingLeft: "clamp(20px,4vw,56px)",
        paddingRight: "clamp(20px,4vw,56px)",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid #1e1e1c",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(to right, #1e1e1c 1px, transparent 1px), linear-gradient(to bottom, #1e1e1c 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.4,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-40px",
          bottom: "-46px",
          fontFamily: "var(--font-barlow-cond)",
          fontSize: "clamp(220px,28vw,420px)",
          fontWeight: 900,
          lineHeight: 0.85,
          color: "transparent",
          WebkitTextStroke: "1px #1e1e1c",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      >
        29
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#e8450a",
            marginBottom: "12px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span
            aria-hidden="true"
            style={{ width: "32px", height: "1px", background: "#e8450a" }}
          />
          Junior Systems Analyst — Available Now
        </div>

        <h1
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontWeight: 900,
            textTransform: "uppercase",
            fontSize: "clamp(64px,10vw,150px)",
            lineHeight: 0.88,
            letterSpacing: "-0.02em",
            marginBottom: "22px",
          }}
        >
          <span style={{ color: "#f5f4f0", display: "block" }}>Defined.</span>
          <span style={{ color: "#1e1e1c", display: "block" }}>Before</span>
          <span style={{ color: "#e8450a", display: "block" }}>Built.</span>
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "32px",
            alignItems: "end",
          }}
        >
          <p
            style={{
              fontSize: "14px",
              color: "#555552",
              lineHeight: 1.75,
              maxWidth: "420px",
            }}
          >
            I map what a system needs to do{" "}
            <strong style={{ color: "#f5f4f0", fontWeight: 500 }}>
              before anyone writes a line of code.
            </strong>
            <br />
            Requirements. Roles. Flows. States.
            <br />
            Two real systems. 29 DFDs. One government agency.
            <br />
            Koronadal City, South Cotabato.
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "10px",
            }}
          >
            <a
              href="#works"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#e8450a",
                color: "#080807",
                fontFamily: "var(--font-barlow-cond)",
                fontSize: "14px",
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "12px 28px",
                border: "none",
                cursor: "pointer",
                textDecoration: "none",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#ff5a1a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#e8450a")
              }
            >
              See the work →
            </a>
            <a
              href="https://github.com/kashidoru"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-barlow-semi)",
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#555552",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
            >
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────
// SHIPPED TICKER - Auto-scroll + Manual scroll
// ───────────────────────────────────────────
const tickerItems = [
  { text: "KCMI LIBRARY SYSTEM", dot: true, hi: true },
  { text: "DEPLOYED 2024", dot: true, acc: true },
  { text: "29 DFDs PRODUCED", dot: true },
  { text: "7 USER ROLES MAPPED", dot: true },
  { text: "CHEDRO 12 MODERNIZATION", dot: true, hi: true },
  { text: "GOVERNMENT SYSTEM", dot: true, acc: true },
  { text: "19 WORKFLOW STATES", dot: true },
  { text: "18 DATABASE MODELS", dot: true },
];

export function AdvertisingTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (isHovered) return;

    let animationId: number;
    let currentX = 0;
    const speed = 0.5;

    const animate = () => {
      currentX -= speed;
      const containerWidth = containerRef.current?.scrollWidth || 0;
      if (Math.abs(currentX) >= containerWidth / 2) {
        currentX = 0;
      }
      x.set(currentX);
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered, x]);

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        marginTop: "-1px",
        borderBottom: "1px solid #1e1e1c",
        background: "#0f0f0e",
        height: "40px",
        display: "flex",
        alignItems: "center",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={containerRef}
        className="flex items-center whitespace-nowrap cursor-grab active:cursor-grabbing"
        style={{ x: springX }}
        drag="x"
        dragConstraints={{ left: -1000, right: 0 }}
        dragElastic={0.1}
      >
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <div key={index} className="flex items-center">
            <span
              style={{
                fontFamily: "var(--font-barlow-cond)",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: item.hi ? "#f5f4f0" : item.acc ? "#e8450a" : "#555552",
                padding: "0 24px",
              }}
            >
              {item.text}
            </span>
            {item.dot && (
              <span
                aria-hidden="true"
                style={{
                  color: "#e8450a",
                  padding: "0 8px",
                  fontSize: "12px",
                  lineHeight: 1,
                }}
              />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function AdvertisingStats() {
  useRevealOnScroll();

  const stats = [
    {
      icon: FileText,
      val: "29",
      lbl: "DFDs Produced",
      sub: "(Context · L0 · L1)",
    },
    { icon: Users, val: "7", lbl: "User Roles", sub: "Mapped" },
    {
      icon: Settings2,
      val: "19",
      lbl: "Workflow States",
      sub: "Explicitly Modeled",
    },
    {
      icon: Database,
      val: "18",
      lbl: "Database Models",
      sub: "Built & Normalized",
    },
    {
      icon: Building2,
      val: "2",
      lbl: "Real Systems",
      sub: "Analyzed & Deployed",
      acc: true,
    },
  ];

  return (
    <section
      id="stats"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        borderBottom: "1px solid #1e1e1c",
      }}
    >
      {stats.map((s) => (
        <div
          key={s.lbl}
          className="ad-reveal"
          style={{
            padding: "clamp(24px,3vw,40px) clamp(20px,3vw,36px)",
            borderRight: "1px solid #1e1e1c",
            cursor: "default",
            opacity: 0,
            transform: "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                color: s.acc ? "#e8450a" : "#757572",
                display: "flex",
                alignItems: "center",
              }}
            >
              <s.icon size={18} strokeWidth={1.5} />
            </span>
            <div
              style={{
                fontFamily: "var(--font-barlow-cond)",
                fontSize: "clamp(32px,3vw,48px)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: s.acc ? "#e8450a" : "#f5f4f0",
              }}
            >
              {s.val}
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#555552",
              lineHeight: 1.5,
            }}
          >
            {s.lbl}
            <br />
            {s.sub}
          </div>
        </div>
      ))}
      <style jsx global>{`
        .ad-reveal.visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        @media (max-width: 680px) {
          #stats {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AdvertisingFeatured() {
  useRevealOnScroll();

  return (
    <section
      id="featured"
      style={{
        display: "grid",
        gridTemplateColumns: "400px 1fr",
        minHeight: "520px",
        borderBottom: "1px solid #1e1e1c",
      }}
    >
      <div
        className="ad-reveal"
        style={{
          borderRight: "1px solid #1e1e1c",
          padding: "clamp(32px,4vw,56px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f0f0e",
          position: "relative",
          overflow: "hidden",
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-30px",
            right: "-20px",
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "180px",
            fontWeight: 900,
            color: "#2a2a28",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          SA
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#e8450a",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span aria-hidden="true" style={{ fontSize: "7px" }}>
              ◆
            </span>
            Featured Project
          </div>
          <div
            style={{
              fontFamily: "var(--font-barlow-cond)",
              fontSize: "clamp(36px,4vw,56px)",
              fontWeight: 900,
              textTransform: "uppercase",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              marginBottom: "20px",
            }}
          >
            KCMI Library
            <br />
            System
          </div>
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "24px",
              alignItems: "baseline",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-barlow-cond)",
                fontSize: "72px",
                fontWeight: 900,
                lineHeight: 1,
                color: "#e8450a",
                letterSpacing: "-0.04em",
              }}
            >
              6
            </span>
            <span style={{ fontSize: "14px", color: "#555552" }}>
              weeks
              <br />
              conception to
              <br />
              deployment
            </span>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
          {["Next.js", "Prisma", "MySQL", "React Native", "Cloudinary"].map(
            (c) => (
              <span
                key={c}
                style={{
                  fontFamily: "var(--font-barlow-semi)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "4px 10px",
                  border: "1px solid #1e1e1c",
                  color: "#555552",
                }}
              >
                {c}
              </span>
            ),
          )}
        </div>
      </div>

      <div
        className="ad-reveal"
        style={{
          padding: "clamp(32px,4vw,56px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#2a2a28",
              marginBottom: "20px",
            }}
          >
            What I actually did
          </div>

          <div
            style={{
              fontFamily: "var(--font-barlow-cond)",
              fontSize: "clamp(48px,5.5vw,80px)",
              fontWeight: 900,
              textTransform: "uppercase",
              lineHeight: 0.88,
              letterSpacing: "-0.02em",
              marginBottom: "28px",
            }}
          >
            Analyzed.
            <br />
            Documented.
            <br />
            <span style={{ color: "#e8450a" }}>Then built.</span>
          </div>

          <p
            style={{
              fontSize: "14px",
              color: "#555552",
              lineHeight: 1.75,
              marginBottom: "32px",
              maxWidth: "520px",
            }}
          >
            KCMI Church Library had 500+ books tracked on paper. Before writing
            a line of code, I{" "}
            <strong style={{ color: "#f5f4f0", fontWeight: 500 }}>
              mapped 3 user roles, produced 29 data flow diagrams, and defined
              19 explicit workflow states.
            </strong>{" "}
            Only then did development start — with every decision already
            justified.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1px",
              marginBottom: "32px",
            }}
          >
            {[
              {
                t: "Context diagram + 2 Level 0 DFDs",
                b: "system boundary defined before any page existed",
              },
              {
                t: "27 Level 1 DFDs",
                b: "every sub-process: borrow, return, reservation, authentication, overdue flagging",
              },
              {
                t: "Role access matrix",
                b: "Librarian, Student, Admin — who can see what and why",
              },
              {
                t: "19 BorrowStatus states",
                b: "every transition explicit, no ambiguous states",
              },
              {
                t: "Database normalization",
                b: "18 models, schema-first before any API was written",
              },
            ].map((d) => {
              const [isHovered, setIsHovered] = useState(false);
              return (
                <div
                  key={d.t}
                  style={{
                    background: isHovered ? "#1a1a18" : "#0f0f0e",
                    border: "1px solid #1e1e1c",
                    padding: "12px 16px",
                    display: "grid",
                    gridTemplateColumns: "20px 1fr",
                    gap: "12px",
                    alignItems: "start",
                    transition: "background 0.2s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-barlow-cond)",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#e8450a",
                      marginTop: "1px",
                      transition: "transform 0.2s ease",
                      transform: isHovered
                        ? "translateX(3px)"
                        : "translateX(0)",
                    }}
                  >
                    →
                  </span>
                  <span
                    style={{
                      fontSize: "13px",
                      color: isHovered ? "#888888" : "#555552",
                      lineHeight: 1.5,
                      transition: "color 0.2s ease",
                    }}
                  >
                    <strong style={{ color: "#f5f4f0", fontWeight: 500 }}>
                      {d.t}
                    </strong>{" "}
                    — {d.b}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <a
            href="#works"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "#e8450a",
              color: "#080807",
              fontFamily: "var(--font-barlow-cond)",
              fontSize: "16px",
              fontWeight: 800,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "14px 36px",
              border: "none",
              cursor: "pointer",
              textDecoration: "none",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#ff5a1a")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#e8450a")}
          >
            See full case study →
          </a>
          <a
            href="https://github.com/kashidoru"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-barlow-semi)",
              fontSize: "12px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#555552",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#555552")}
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <style jsx global>{`
        @media (max-width: 900px) {
          #featured {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AdvertisingWorks() {
  useRevealOnScroll();

  return (
    <section id="works" style={{ borderBottom: "1px solid #1e1e1c" }}>
      <div
        className="ad-reveal"
        style={{
          padding: "clamp(32px,4vw,48px) clamp(20px,4vw,56px)",
          borderBottom: "1px solid #1e1e1c",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "clamp(28px,3.5vw,44px)",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
            color: "#f5f4f0",
          }}
        >
          Selected Work
        </span>
        <span
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "11px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#555552",
          }}
        >
          02 projects
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1px",
          background: "#1e1e1c",
        }}
      >
        <AdvertisingWorkCard
          cat="Full System Design · Capstone"
          status="Deployed"
          statusTone="live"
          title={
            <>
              KCMI Library
              <br />
              Management System
            </>
          }
          quote={
            <>
              &quot;Built for{" "}
              <strong style={{ color: "#f5f4f0", fontStyle: "normal" }}>
                the librarian who lost track of 200 books a year
              </strong>{" "}
              — and the students who never knew if what they needed was on the
              shelf.&quot;
            </>
          }
          metrics={[
            { val: "29", lbl: "DFDs" },
            { val: "3", lbl: "Roles" },
            { val: "19", lbl: "States" },
          ]}
          chips={["Next.js 14", "Prisma", "MySQL", "React Native", "Expo"]}
        />
        <AdvertisingWorkCard
          cat="System Audit · Internship · Government"
          status="In Progress"
          statusTone="wip"
          title={
            <>
              CHEDRO 12
              <br />
              System Modernization
            </>
          }
          quote={
            <>
              &quot;Built for{" "}
              <strong style={{ color: "#f5f4f0", fontStyle: "normal" }}>
                a government office where the supervisor is the administrator
              </strong>{" "}
              — and the public needed access without ever creating an
              account.&quot;
            </>
          }
          metrics={[
            { val: "4", lbl: "Roles" },
            { val: "5", lbl: "Audits" },
            {
              val: "0",
              lbl: (
                <>
                  Login
                  <br />
                  for public
                </>
              ),
            },
          ]}
          chips={[
            "Requirements",
            "Role Design",
            "Laravel",
            "React",
            "PostgreSQL",
          ]}
        />
      </div>

      <style jsx global>{`
        @media (max-width: 680px) {
          #works > div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AdvertisingWho() {
  useRevealOnScroll();
  useEffect(() => {
    const fills = Array.from(
      document.querySelectorAll(".sb-fill"),
    ) as HTMLDivElement[];
    fills.forEach((el) => {
      const target = el.getAttribute("data-w") ?? "0";
      el.style.width = "0%";
      requestAnimationFrame(() => {
        el.style.width = target;
      });
    });
  }, []);

  return (
    <section
      id="who"
      style={{
        padding: "clamp(56px,6vw,96px) clamp(20px,4vw,56px)",
        borderBottom: "1px solid #1e1e1c",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "64px",
        alignItems: "start",
      }}
    >
      <div
        className="ad-reveal"
        style={{
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#e8450a",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          Who Am I
          <span
            aria-hidden="true"
            style={{ flex: 1, height: "1px", background: "#1e1e1c" }}
          />
        </div>
        <div
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "clamp(48px,5vw,80px)",
            fontWeight: 900,
            textTransform: "uppercase",
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            marginBottom: "24px",
            color: "#f5f4f0",
          }}
        >
          I define
          <br />
          what gets
          <br />
          <span style={{ color: "#e8450a" }}>built.</span>
        </div>
        <p
          style={{
            fontSize: "15px",
            color: "#888888",
            lineHeight: 1.8,
            marginBottom: "28px",
          }}
        >
          Junior systems analyst based in Koronadal City, South Cotabato. I
          specialize in{" "}
          <strong style={{ color: "#f5f4f0", fontWeight: 500 }}>
            understanding what a system needs to do before it exists
          </strong>{" "}
          — mapping roles, flows, states, and requirements so that when
          development starts, every decision already has a reason.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {[
            {
              n: "01",
              t: "Talk to stakeholders first",
              b: "Before drawing a single flow: who has the problem, what does it cost them, what does success look like. Not to me — to them.",
            },
            {
              n: "02",
              t: "Map roles before pages",
              b: "Every page is an access control decision. Who can see what and why — defined before any interface.",
            },
            {
              n: "03",
              t: "Model states before code",
              b: "Every workflow has explicit states and valid transitions. If a transition isn't defined, it cannot happen.",
            },
            {
              n: "04",
              t: "Document gaps honestly",
              b: "An analyst who shows gaps is more trusted than one who hides them. REQ-05 is in progress. It's tracked, not hidden.",
            },
          ].map((p) => {
            const [isHovered, setIsHovered] = useState(false);
            return (
              <div
                key={p.n}
                style={{
                  background: "#0f0f0e",
                  border: "1px solid #1e1e1c",
                  padding: "14px 16px",
                  display: "grid",
                  gridTemplateColumns: "28px 1fr",
                  gap: "12px",
                  alignItems: "start",
                  transition: "background 0.2s ease, border-color 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div
                  style={{
                    fontFamily: "var(--font-barlow-cond)",
                    fontSize: "20px",
                    fontWeight: 900,
                    color: isHovered ? "#e8450a" : "#1e1e1c",
                    lineHeight: 1,
                    transition: "color 0.2s ease",
                  }}
                >
                  {p.n}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#f5f4f0",
                      marginBottom: "3px",
                    }}
                  >
                    {p.t}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#777777",
                      lineHeight: 1.6,
                    }}
                  >
                    {p.b}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="ad-reveal"
        style={{
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-barlow-semi)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#2a2a28",
            marginBottom: "16px",
          }}
        >
          Technical Stack
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {[
            {
              name: "Requirements Gathering",
              level: "Active · 2 projects",
              w: "80%",
            },
            { name: "DFD & Flow Diagrams", level: "29 produced", w: "85%" },
            {
              name: "Role & Access Design",
              level: "7 roles across 2 systems",
              w: "88%",
            },
            {
              name: "State Machine Design",
              level: "19 states modeled",
              w: "75%",
            },
            { name: "Database Normalization", level: "18 models", w: "70%" },
            {
              name: "Stakeholder Interviews",
              level: "Gov. internship",
              w: "72%",
            },
          ].map((s) => (
            <div key={s.name}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-barlow-semi)",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#f5f4f0",
                  }}
                >
                  {s.name}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-barlow-cond)",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#555552",
                    letterSpacing: "0.06em",
                  }}
                >
                  {s.level}
                </span>
              </div>
              <div
                style={{
                  height: "3px",
                  background: "#1e1e1c",
                  position: "relative",
                }}
              >
                <div
                  className="sb-fill"
                  data-w={s.w}
                  style={{
                    height: "100%",
                    background: "#e8450a",
                    width: "0%",
                    transition: "width 1s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            background: "#1e1e1c",
            border: "1px solid #1e1e1c",
          }}
        >
          {[
            {
              tier: "Frontend",
              items: ["Next.js 14", "React", "Tailwind CSS"],
            },
            { tier: "Mobile", items: ["React Native", "Expo Go"] },
            {
              tier: "Backend",
              items: ["Laravel", "Next.js API Routes", "Prisma ORM"],
            },
            {
              tier: "Analysis Tools",
              items: ["draw.io", "Figma", "Whiteboarding"],
            },
          ].map((c) => (
            <div
              key={c.tier}
              style={{ background: "#0f0f0e", padding: "14px 16px" }}
            >
              <div
                style={{
                  fontFamily: "var(--font-barlow-semi)",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#e8450a",
                  marginBottom: "8px",
                }}
              >
                {c.tier}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                {c.items.map((it) => (
                  <div key={it} style={{ fontSize: "13px", color: "#555552" }}>
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx global>{`
        @media (max-width: 900px) {
          #who {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AdvertisingHire() {
  useRevealOnScroll();
  return (
    <section
      id="hire"
      style={{
        background: "#e8450a",
        padding: "clamp(56px,7vw,96px) clamp(20px,4vw,56px)",
        display: "grid",
        gridTemplateColumns: "1fr auto",
        gap: "48px",
        alignItems: "center",
      }}
    >
      <div
        className="ad-reveal"
        style={{
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "clamp(56px,7vw,96px)",
            fontWeight: 900,
            textTransform: "uppercase",
            lineHeight: 0.88,
            letterSpacing: "-0.03em",
            color: "#080807",
          }}
        >
          Hire
          <br />
          Me.
        </div>
        <div
          style={{
            fontSize: "14px",
            color: "rgba(0,0,0,0.65)",
            lineHeight: 1.7,
            maxWidth: "360px",
            marginTop: "16px",
          }}
        >
          Available for junior systems analyst, IT business analyst, and
          requirements analyst roles. Open to remote. Based in Koronadal City,
          South Cotabato. I respond within 48 hours.
        </div>
      </div>

      <div
        className="ad-reveal"
        style={{
          textAlign: "right",
          opacity: 0,
          transform: "translateY(24px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <a
          href="mailto:Jadelawrencea@gmail.com"
          style={{
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "clamp(14px,1.8vw,22px)",
            fontWeight: 700,
            color: "#080807",
            textDecoration: "none",
            display: "block",
            marginBottom: "14px",
            letterSpacing: "-0.01em",
          }}
        >
          Jadelawrencea@gmail.com
        </a>
        <a
          href="mailto:Jadelawrencea@gmail.com"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "#080807",
            color: "#e8450a",
            fontFamily: "var(--font-barlow-cond)",
            fontSize: "16px",
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "14px 32px",
            border: "none",
            cursor: "pointer",
            textDecoration: "none",
            transition: "background 0.2s ease, color 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#1a1a1a";
            e.currentTarget.style.color = "#ff5a1a";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#080807";
            e.currentTarget.style.color = "#e8450a";
          }}
        >
          Send a message →
        </a>
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "14px",
            justifyContent: "flex-end",
          }}
        >
          {[
            { label: "GitHub", href: "https://github.com/kashidoru" },
            { label: "LinkedIn", href: "#" },
            { label: "Download Resume", href: "#" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={
                l.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              style={{
                fontFamily: "var(--font-barlow-semi)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(0,0,0,0.5)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "rgba(0,0,0,0.8)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(0,0,0,0.5)")
              }
            >
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
      <style jsx global>{`
        @media (max-width: 900px) {
          #hire {
            grid-template-columns: 1fr !important;
          }
          #hire > div:last-child {
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  );
}

export function AdvertisingFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid #1e1e1c",
        padding: "24px clamp(20px,4vw,56px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0a0a09",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-barlow-semi)",
          fontSize: "11px",
          color: "#555552",
          letterSpacing: "0.06em",
        }}
      >
        © 2025 Jade Lawrence S. Arcenal · Systems Analyst
      </span>
      <a
        href="/systems"
        style={{
          fontFamily: "var(--font-barlow-semi)",
          fontSize: "11px",
          color: "#757572",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#f5f4f0")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#757572")}
      >
        View System Demo <span aria-hidden="true">→</span>
      </a>
    </footer>
  );
}

export function AdvertisingPage() {
  return (
    <div>
      <AdvertisingHero />
      <AdvertisingTicker />
      <AdvertisingStats />
      <AdvertisingFeatured />
      <AdvertisingWho />
      <AdvertisingHire />
      <AdvertisingFooter />
    </div>
  );
}
