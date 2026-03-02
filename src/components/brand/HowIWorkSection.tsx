"use client";

import { motion } from "framer-motion";

const thinkingPoints = [
  {
    number: "01",
    title: "Start with the data model",
    description:
      "Every system decision flows from how the data is structured. I normalize before I build UI.",
  },
  {
    number: "02",
    title: "Authentication from day one",
    description:
      "Adding auth later breaks architecture. I design role boundaries before writing a single route.",
  },
  {
    number: "03",
    title: "State machines govern workflows",
    description:
      "Borrowing status, reservation flow, billing states — all explicit, never implicit.",
  },
];

export function HowIWorkSection() {
  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Left column - How I work */}
          <div>
            <h2
              className="text-5xl mb-8"
              style={{
                fontFamily: "var(--font-playfair)",
                color: "#1a1209",
                fontWeight: 400,
              }}
            >
              How I work.
            </h2>

            <div className="space-y-6">
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "#5a5045",
                }}
              >
                I am a junior full-stack developer based in the Philippines,
                specializing in Next.js, Prisma, and relational databases. I
                build complete systems — not just interfaces.
              </p>

              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "#5a5045",
                }}
              >
                I completed a government internship that required me to
                understand real constraints: low-bandwidth environments,
                non-technical users, and strict data handling requirements.
              </p>

              <p
                className="text-sm leading-relaxed italic"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "#c0622f",
                }}
              >
                Currently studying system design patterns and writing my first
                meaningful tests.
              </p>
            </div>
          </div>

          {/* Right column - How I think */}
          <div>
            <h2
              className="text-5xl mb-12"
              style={{
                fontFamily: "var(--font-playfair)",
                color: "#1a1209",
                fontWeight: 400,
              }}
            >
              How I think.
            </h2>

            <div className="space-y-10">
              {thinkingPoints.map((point) => (
                <div key={point.number} className="flex gap-4">
                  <span
                    className="text-5xl font-light"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      color: "#e5ddd4",
                      lineHeight: 1,
                    }}
                  >
                    {point.number}
                  </span>
                  <div>
                    <h3
                      className="text-sm font-semibold mb-2"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        color: "#1a1209",
                      }}
                    >
                      {point.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        fontFamily: "var(--font-dm-sans)",
                        color: "#7a6a58",
                      }}
                    >
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
