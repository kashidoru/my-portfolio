"use client";

import { useEffect, useState } from "react";

type DecisionEntry = {
  num: string;
  project: string;
  tag: string;
  question: string;
  answer: React.ReactNode;
  principle: string;
};

class BrandDecisionLogModel {
  public getEntries(): DecisionEntry[] {
    return [
      {
        num: "01",
        project: "KCMI Library System",
        tag: "Data Layer",
        question: "Why Prisma ORM over writing raw SQL?",
        answer: (
          <>
            The system has <strong>18 relational models</strong> with foreign
            keys, enum types, and cascade rules. Writing raw SQL for that volume
            means manually managing type safety across every query. A missed
            type mismatch in a production borrow transaction could corrupt the
            audit trail. Prisma generates types from the schema — if the schema
            says <strong>BorrowStatus is an enum with 19 values</strong>,
            TypeScript will catch every invalid state assignment before it
            reaches the database. That&apos;s a category of error eliminated at
            the tooling level, not caught in testing.
          </>
        ),
        principle:
          "Choose tools that enforce business rules at the data layer — not just the application layer.",
      },
      {
        num: "02",
        project: "KCMI Library System",
        tag: "Architecture",
        question: "Why Next.js API routes over a separate Express backend?",
        answer: (
          <>
            The project had{" "}
            <strong>two developers and a six-week timeline</strong>. A separate
            Express server means a separate repository, separate deployment
            pipeline, separate environment variables, and separate debugging
            context. Every context switch costs time. Colocating the API with
            the frontend in Next.js means one codebase, one deployment to
            Vercel, one set of environment variables. The tradeoff is that the
            API is less portable — but portability wasn&apos;t a requirement.{" "}
            <strong>Shipping on time was.</strong>
          </>
        ),
        principle:
          "Match architecture to team size and timeline — not to what is theoretically scalable.",
      },
      {
        num: "03",
        project: "Gov. Internship System",
        tag: "Access Control",
        question: "Why merge Supervisor and Admin into one role?",
        answer: (
          <>
            The agency has one person who functions as both supervisor and
            system administrator. Designing two separate roles would mean{" "}
            <strong>
              two accounts, two login sessions, two sets of permissions to
              maintain
            </strong>
            — for one person doing one job. Separation of duties matters in
            large organizations. In a small government office with one
            administrator, separation creates confusion, not security. The real
            security concern was ensuring that{" "}
            <strong>managers cannot modify staff records</strong>— which the
            role matrix enforces regardless of the supervisor/admin merge.
          </>
        ),
        principle:
          "Design for the actual organization — not for a theoretical enterprise structure.",
      },
      {
        num: "04",
        project: "Gov. Internship System",
        tag: "UX Decision",
        question:
          "Why let the public access the evaluation page without login?",
        answer: (
          <>
            The evaluation page is a feedback form for{" "}
            <strong>
              external respondents — members of the public who have no account
              and no reason to create one
            </strong>
            . Requiring login to submit feedback would reduce response rates
            significantly. The data collected is feedback, not sensitive
            records. The security requirement is that{" "}
            <strong>results are only visible to authorized staff</strong> — not
            that submission requires authentication. I separated the act of
            submitting (public) from the act of viewing results (role-gated).
            Two different security requirements, two different access rules.
          </>
        ),
        principle:
          "Authentication is not always the right answer. Define the actual security requirement first.",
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

export function BrandDecisionLog() {
  useRevealOnScroll();
  const model = new BrandDecisionLogModel();
  const entries = model.getEntries();

  return (
    <section
      id="decisions"
      style={{
        borderBottom: "1px solid #d8d3c8",
        background: "#1a1916",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(56px,7vw,96px) clamp(32px,5vw,64px)",
        }}
      >
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "end",
            marginBottom: "56px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "10px",
                color: "#c0622f",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              Decision Log
            </div>
            <h2
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(36px,4.5vw,60px)",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "#ffffff",
                fontWeight: 700,
              }}
            >
              Why I made
              <br />
              each
              <br />
              <em style={{ fontStyle: "italic", color: "#c0622f" }}>choice.</em>
            </h2>
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#7a7d74",
              lineHeight: 1.8,
              paddingTop: "16px",
              borderTop: "1px solid #2a2a26",
            }}
          >
            Every systems decision has a reason. Not a tool preference — a
            reason. This log documents the thinking behind the key decisions in
            each project. These are the answers to interview questions before
            they are asked.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {entries.map((e) => (
            <div
              key={e.num}
              className="reveal"
              onMouseEnter={(ev) => {
                const root = ev.currentTarget;
                root.style.background = "#161614";
                const num = root.querySelector(
                  "[data-decision-num]",
                ) as HTMLElement | null;
                if (num) num.style.color = "#c0622f";

                const meta = root.querySelector(
                  "[data-decision-meta]",
                ) as HTMLElement | null;
                if (meta) meta.style.color = "#6b6d66";
              }}
              onMouseLeave={(ev) => {
                const root = ev.currentTarget;
                root.style.background = "#141412";
                const num = root.querySelector(
                  "[data-decision-num]",
                ) as HTMLElement | null;
                if (num) num.style.color = "#2a2a26";

                const meta = root.querySelector(
                  "[data-decision-meta]",
                ) as HTMLElement | null;
                if (meta) meta.style.color = "#3d3d38";
              }}
              style={{
                background: "#141412",
                border: "1px solid #1e1e1a",
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                transition: "background 0.15s ease",
              }}
            >
              <div
                style={{
                  padding: "28px 24px",
                  borderRight: "1px solid #1e1e1a",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  data-decision-num
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "48px",
                    fontWeight: 900,
                    color: "#2a2a26",
                    lineHeight: 1,
                    transition: "color 0.15s ease",
                  }}
                >
                  {e.num}
                </div>
                <div>
                  <div
                    data-decision-meta
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "9px",
                      color: "#3d3d38",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginTop: "8px",
                      transition: "color 0.15s ease",
                    }}
                  >
                    {e.project}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      marginTop: "12px",
                      fontSize: "10px",
                      padding: "3px 9px",
                      border: "1px solid #2a2a26",
                      color: "#3d3d38",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      fontFamily: "var(--font-dm-mono)",
                    }}
                  >
                    {e.tag}
                  </div>
                </div>
              </div>

              <div style={{ padding: "28px 32px" }}>
                <div
                  style={{
                    fontFamily: "var(--font-playfair)",
                    fontSize: "20px",
                    fontStyle: "italic",
                    color: "#ffffff",
                    marginBottom: "16px",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {e.question}
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    color: "#8e9188",
                    lineHeight: 1.8,
                    marginBottom: "20px",
                    fontWeight: 300,
                  }}
                >
                  {e.answer}
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderLeft: "2px solid #c0622f",
                    background: "rgba(192,98,47,0.08)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "9px",
                      color: "#c0622f",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      marginBottom: "5px",
                    }}
                  >
                    Analyst Principle
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "#b5b0a8",
                      lineHeight: 1.6,
                      fontStyle: "italic",
                    }}
                  >
                    {e.principle}
                  </div>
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
        @media (max-width: 800px) {
          #decisions .reveal {
            transform: none;
          }
          #decisions .reveal.visible {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
