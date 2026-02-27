"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const footnotes = [
  {
    id: 1,
    short: "Prisma ORM",
    full: "Prisma ORM — chosen for type-safe queries without raw SQL, reducing runtime errors",
  },
  {
    id: 2,
    short: "JWT/RBAC",
    full: "JWT/RBAC — role-based access for librarian, student, and admin roles",
  },
  {
    id: 3,
    short: "19 status enums",
    full: "19 status enums — governs every workflow state from PENDING to ARCHIVED",
  },
  {
    id: 4,
    short: "REST endpoints",
    full: "REST endpoints — 12 documented API routes with consistent error handling",
  },
];

export function TechnicalFootnotes() {
  const [activeFootnote, setActiveFootnote] = useState<number | null>(null);

  return (
    <div className="mt-12 pt-8 border-t" style={{ borderColor: "#e5ddd4" }}>
      <div className="flex flex-wrap gap-6 text-xs" style={{ color: "#7a6a58" }}>
        {footnotes.map((fn) => (
          <div
            key={fn.id}
            className="relative"
            onMouseEnter={() => setActiveFootnote(fn.id)}
            onMouseLeave={() => setActiveFootnote(null)}
          >
            <span className="inline-flex items-center gap-1.5 cursor-pointer hover:text-[#c0622f] transition-colors">
              <span
                className="text-[10px] px-1 py-0.5 rounded"
                style={{
                  backgroundColor: "#f0ebe3",
                  color: "#c0622f",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                [{fn.id}]
              </span>
              <span style={{ fontFamily: "var(--font-dm-sans)" }}>{fn.short}</span>
            </span>

            <AnimatePresence>
              {activeFootnote === fn.id && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 bottom-full mb-2 w-64 p-3 rounded shadow-lg z-10"
                  style={{
                    backgroundColor: "#1a1209",
                    color: "#faf7f2",
                    fontFamily: "var(--font-dm-sans)",
                  }}
                >
                  <p className="text-xs leading-relaxed">{fn.full}</p>
                  <div
                    className="absolute left-4 -bottom-1 w-2 h-2 rotate-45"
                    style={{ backgroundColor: "#1a1209" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
