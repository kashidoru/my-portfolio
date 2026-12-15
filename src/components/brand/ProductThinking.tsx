"use client";

import { motion } from "framer-motion";
import { Quote, Lightbulb, Footprints } from "lucide-react";

interface PullQuote {
  text: string;
  context: string;
}

const pullQuotes: PullQuote[] = [
  { text: "Normalized 5 tables.", context: "Library database schema" },
  { text: "Integrated Supabase auth.", context: "Secure user authentication" },
  { text: "Deployed via Vercel.", context: "Edge network deployment" },
];

export function ProductThinkingQuotes() {
  return (
    <div className="space-y-4 my-8">
      {pullQuotes.map((quote, index) => (
        <motion.div
          key={quote.text}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15 }}
          className="flex items-start gap-4 p-4 rounded-lg border-l-4"
          style={{
            borderLeftColor: "var(--color-primary)",
            backgroundColor: "var(--color-surface)",
          }}
        >
          <Quote className="w-5 h-5 opacity-40 flex-shrink-0 mt-1" />
          <div>
            <p className="font-medium text-lg italic">&ldquo;{quote.text}&rdquo;</p>
            <p className="text-sm opacity-50 mt-1">{quote.context}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function ProblemStatement({
  title,
  problem,
  solution,
}: {
  title: string;
  problem: string;
  solution: string;
}) {
  return (
    <div
      className="my-6 p-4 rounded-xl border"
      style={{ borderColor: "var(--color-text-muted)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb
          className="w-4 h-4"
          style={{ color: "var(--color-primary)" }}
        />
        <span className="text-xs uppercase tracking-wider opacity-60">
          Problem Statement
        </span>
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm opacity-70 mb-3">{problem}</p>
      <div
        className="pt-3 border-t"
        style={{ borderColor: "var(--color-text-muted)" }}
      >
        <span className="text-xs uppercase tracking-wider opacity-50">
          Solution
        </span>
        <p className="text-sm mt-1" style={{ color: "var(--color-primary)" }}>
          {solution}
        </p>
      </div>
    </div>
  );
}

export function TechnicalFootnote({
  number,
  text,
}: {
  number: number;
  text: string;
}) {
  return (
    <sup
      className="group relative cursor-help"
      style={{ color: "var(--color-primary)" }}
    >
      [{number}]
      <span
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-text-muted)",
          color: "var(--color-text)",
        }}
      >
        {text}
      </span>
    </sup>
  );
}

export function HowIThinkSection() {
  return (
    <section
      className="py-12"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="container max-w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <Footprints
              className="w-6 h-6"
              style={{ color: "var(--color-primary)" }}
            />
            How I think when building systems
          </h2>

          <div className="space-y-6 text-base leading-relaxed opacity-80">
            <p>
              I start with the data model. Every feature decision flows from
              understanding the relationships between entities — users, books,
              copies, loans.
              <TechnicalFootnote
                number={1}
                text="15+ normalized models with Prisma ORM"
              />
            </p>

            <p>
              Authentication is not an afterthought. I implement role-based
              access from day one, defining clear permissions for students,
              teachers, librarians.
              <TechnicalFootnote
                number={2}
                text="JWT + RBAC with 4 user roles"
              />
            </p>

            <p>
              State machines govern workflows. A book moves through clear
              states: AVAILABLE → BORROWED → RESERVED → RETURNED. Each
              transition is logged.
              <TechnicalFootnote
                number={3}
                text="19 status enums for workflow tracking"
              />
            </p>

            <p>
              APIs are contracts. I document endpoints before implementation,
              ensuring frontend and mobile teams can integrate simultaneously.
              <TechnicalFootnote
                number={4}
                text="12 REST endpoints with CORS"
              />
            </p>
          </div>

          <div
            className="mt-8 pt-6 border-t text-sm opacity-50"
            style={{ borderColor: "var(--color-text-muted)" }}
          >
            <p>Footnotes:</p>
            <ol className="list-decimal ml-4 mt-2 space-y-1">
              <li>15+ normalized models with Prisma ORM</li>
              <li>JWT + RBAC with 4 user roles</li>
              <li>19 status enums for workflow tracking</li>
              <li>12 REST endpoints with CORS enabled</li>
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
