"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { Tag } from "@/components/ui/Tag";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  isFeatured?: boolean;
}

function BrandCard({ project }: { project: Project; index?: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const isKcmi = project.id.toLowerCase().includes("kcmi");
  const isGov = project.id.toLowerCase().includes("gov");

  const meta = isKcmi
    ? { cat: "Library · Inventory · Workflow", status: "Deployed" }
    : isGov
      ? { cat: "Government · Access Control · Audit", status: "In Progress" }
      : { cat: "Selected Work", status: "" };

  const chips = isKcmi
    ? ["Next.js", "Prisma", "MySQL", "React Native"]
    : isGov
      ? ["Requirements", "Role Design", "Next.js", "Vercel"]
      : project.tags.slice(0, 4);

  return (
    <SpringBox layoutId={`card-${project.id}`} stagger="cards">
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          background: "#f5f2ec",
          border: "1px solid #d8d3c8",
          overflow: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transform: isHovered ? "translateY(-2px)" : "translateY(0)",
          boxShadow: isHovered ? "0 10px 30px rgba(26,25,22,0.08)" : "none",
          transition: "transform 0.18s ease, box-shadow 0.18s ease",
        }}
      >
        <div
          style={{
            height: "220px",
            background: isGov ? "#ede9e0" : "#e8e3d8",
            borderBottom: "1px solid #d8d3c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "22px",
            position: "relative",
            overflow: "hidden",
            filter: isHovered ? "saturate(1.05)" : "saturate(1)",
            transition: "filter 0.18s ease",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              right: "14px",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "9px",
              color: "#b5b0a8",
              letterSpacing: "0.1em",
            }}
          >
            {isKcmi
              ? "KCMI · 2024 · Deployed"
              : "Gov Agency · 2025 · Internship"}
          </div>

          {isKcmi ? (
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {[
                {
                  l: "requirements",
                  t: "6 stakeholder problems → 6 requirements",
                  bg: "#f5ece6",
                  fg: "#c0622f",
                },
                {
                  l: "roles",
                  t: "Librarian · Student · Admin — 3 roles",
                  bg: "#e8f0e8",
                  fg: "#2d5a2d",
                },
                {
                  l: "data model",
                  t: "18 models · normalized · type-safe",
                  bg: "#e8eef8",
                  fg: "#1d4ed8",
                },
                {
                  l: "states",
                  t: "19 explicit borrow states · no ambiguity",
                  bg: "#f8f0d8",
                  fg: "#8b6914",
                },
              ].map((r) => (
                <div
                  key={r.l}
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "9px",
                      color: "#6b6560",
                      minWidth: "80px",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {r.l}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: "20px",
                      borderRadius: "2px",
                      display: "flex",
                      alignItems: "center",
                      padding: "0 8px",
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "9px",
                      fontWeight: 500,
                      background: r.bg,
                      color: r.fg,
                    }}
                  >
                    {r.t}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  gap: "4px",
                  marginBottom: "4px",
                  paddingLeft: "72px",
                }}
              >
                {["Supvr/Admin", "Manager", "Staff", "Public"].map((r) => (
                  <span
                    key={r}
                    style={{
                      flex: 1,
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "8px",
                      color: "#b5b0a8",
                      textAlign: "center",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {r}
                  </span>
                ))}
              </div>

              {[
                {
                  page: "Dashboard",
                  cells: ["g", "g", "b", "r"],
                  txt: ["✓", "✓", "R", "✕"],
                },
                {
                  page: "Evaluation",
                  cells: ["g", "g", "g", "a"],
                  txt: ["✓", "✓", "✓", "★"],
                },
                {
                  page: "Eval Results",
                  cells: ["g", "g", "r", "r"],
                  txt: ["✓", "✓", "✕", "✕"],
                },
                {
                  page: "Staff Records",
                  cells: ["g", "b", "r", "r"],
                  txt: ["✓", "R", "✕", "✕"],
                },
                {
                  page: "Settings",
                  cells: ["g", "r", "r", "r"],
                  txt: ["✓", "✕", "✕", "✕"],
                },
              ].map((row) => (
                <div
                  key={row.page}
                  style={{
                    display: "flex",
                    gap: "4px",
                    alignItems: "center",
                    marginBottom: "3px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "8px",
                      color: "#6b6560",
                      width: "72px",
                      flexShrink: 0,
                      letterSpacing: "0.04em",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.page}
                  </span>
                  {row.cells.map((c, idx) => {
                    const bg =
                      c === "g"
                        ? "#dcfce7"
                        : c === "b"
                          ? "#dbeafe"
                          : c === "r"
                            ? "#fee2e2"
                            : "#fef9c3";
                    const fg =
                      c === "g"
                        ? "#166534"
                        : c === "b"
                          ? "#1e40af"
                          : c === "r"
                            ? "#991b1b"
                            : "#854d0e";
                    return (
                      <div
                        key={`${row.page}-${idx}`}
                        style={{
                          flex: 1,
                          height: "16px",
                          borderRadius: "1px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "8px",
                          fontWeight: 700,
                          background: bg,
                          color: fg,
                        }}
                      >
                        {row.txt[idx]}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            padding: "24px 28px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "10px",
                color: "#c0622f",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {meta.cat}
            </span>
            {meta.status ? (
              <span
                style={{
                  fontSize: "10px",
                  padding: "2px 8px",
                  border: "1px solid #d8d3c8",
                  color: "#6b6560",
                  letterSpacing: "0.06em",
                }}
              >
                {meta.status}
              </span>
            ) : null}
          </div>

          <h3
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "22px",
              letterSpacing: "-0.01em",
              color: "#1a1916",
              marginBottom: "14px",
              lineHeight: 1.2,
              fontWeight: 700,
            }}
          >
            {isGov ? "Government Agency System Redesign" : project.title}
          </h3>

          <div
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "15px",
              fontStyle: "italic",
              color: "#5a544f",
              lineHeight: 1.7,
              padding: "12px 16px",
              borderLeft: "2px solid #d8d3c8",
              marginBottom: "16px",
            }}
          >
            {isKcmi ? (
              <>
                "Built for{" "}
                <strong style={{ color: "#1a1916", fontStyle: "normal" }}>
                  the librarian who lost track of 200 books a year
                </strong>
                — and the students who never knew if what they needed was
                available."
              </>
            ) : (
              <>
                "Built for{" "}
                <strong style={{ color: "#1a1916", fontStyle: "normal" }}>
                  a government office where everyone shares two roles
                </strong>
                — and the public needed access without ever creating an
                account."
              </>
            )}
          </div>

          <p
            style={{
              fontSize: "14px",
              color: "#5a544f",
              lineHeight: 1.75,
              marginBottom: "18px",
              fontWeight: 300,
            }}
          >
            {isKcmi
              ? "A real library with a real problem: paper-based tracking, no availability visibility, manual follow-up for overdue books. I defined the requirements, mapped three user roles, modeled 19 explicit workflow states, and shipped a full web and mobile system in 6 weeks. I also build — using AI tools to implement, then checking every output against the requirements I wrote before the first line of code was generated."
              : "No codebase, no documentation — only screenshots of the old system and a supervisor walkthrough of what was broken. I mapped four access levels, merged supervisor and admin into one role by design, and rebuilt from scratch. After the internship I went back and formally documented what should have been written before development started — problem statement, requirements list, user role definitions, and decision log. Nobody asked me to. That is what an analyst does."}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: "16px",
              borderTop: "1px solid #d8d3c8",
              marginTop: "auto",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              {chips.map((c) => (
                <span
                  key={c}
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "10px",
                    padding: "3px 9px",
                    border: "1px solid #d8d3c8",
                    color: "#6b6560",
                  }}
                >
                  {c}
                </span>
              ))}
              {isGov ? (
                <>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "10px",
                      padding: "3px 9px",
                      border: "1px solid #d8d3c8",
                      background: "#fefce8",
                      color: "#854d0e",
                    }}
                  >
                    Gap Analysis
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "10px",
                      padding: "3px 9px",
                      border: "1px solid #d8d3c8",
                      background: "#fefce8",
                      color: "#854d0e",
                    }}
                  >
                    Retroactive Docs
                  </span>
                </>
              ) : null}
            </div>
            <a
              href="#decisions"
              style={{
                fontSize: "11px",
                color: "#c0622f",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                textDecoration: isHovered ? "underline" : "none",
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: "5px",
                whiteSpace: "nowrap",
                transition:
                  "color 0.15s ease, text-decoration-color 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#1a1916";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#c0622f";
              }}
            >
              Read decisions <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    </SpringBox>
  );
}

// Advertising: Swinging featured card component
function SwingingCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      layoutId={`card-${project.id}`}
      initial={{ rotate: 0, y: -40 }}
      animate={{
        rotate: [0, 10, -8, 6, -4, 2, -1, 0],
        y: 0,
      }}
      transition={{
        rotate: {
          duration: 2.5,
          ease: "easeOut",
          times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
        },
        y: {
          type: "spring",
          stiffness: 80,
          damping: 12,
          mass: 1.4,
        },
      }}
      style={{
        transformOrigin: "top center",
      }}
    >
      <article
        style={{
          backgroundColor: "var(--color-surface)",
          borderRadius: "var(--radius-card)",
          overflow: "hidden",
          padding: "var(--spacing-card)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        {/* Hanging clip visual */}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "40px",
            height: "20px",
            backgroundColor: "var(--color-primary)",
            borderRadius: "0 0 4px 4px",
          }}
        />

        <div
          style={{
            width: "100%",
            aspectRatio: "16/9",
            backgroundColor: "var(--color-primary)",
            opacity: 0.3,
            borderRadius: "calc(var(--radius-card) / 2)",
            marginBottom: "16px",
          }}
          aria-label={project.title}
        />

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            fontWeight: 900,
            marginBottom: "12px",
            color: "var(--color-text)",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {project.title}
        </h3>

        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <p
          style={{
            fontFamily: "var(--font-ui)",
            color: "var(--color-text-muted)",
            fontSize: "14px",
            lineHeight: "1.5",
          }}
        >
          {project.description}
        </p>
      </article>
    </motion.div>
  );
}

export function ProjectCard({
  project,
  index,
  isFeatured = false,
}: ProjectCardProps) {
  const { layout, mode, showMetrics, readingMode } = useMode();
  const isAdvertising = mode === "advertising";
  const isPublic = layout.layoutStructure === "reading";
  const isCorporate = mode === "corporate";
  const isBrand = mode === "brand";
  const [isHovered, setIsHovered] = useState(false);

  // Advertising swinging featured card
  if (isAdvertising && isFeatured) {
    return <SwingingCard project={project} index={index} />;
  }

  // Brand Mode - New horizontal layout per wireframe
  if (isBrand) {
    return <BrandCard project={project} index={index} />;
  }

  // Public reading mode - simplified text-only view
  if (isPublic) {
    return (
      <SpringBox
        layoutId={`card-${project.id}`}
        stagger="cards"
        className="border-b"
        style={{
          borderColor: "var(--color-text-muted)",
          padding: readingMode ? "32px 0" : "24px 0",
        }}
      >
        <a href="#" style={{ textDecoration: "none" }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: readingMode ? "28px" : "24px",
              marginBottom: readingMode ? "16px" : "8px",
              color: "var(--color-primary)",
              lineHeight: readingMode ? "1.4" : "1.2",
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-ui)",
              color: "var(--color-text)",
              marginBottom: readingMode ? "16px" : "8px",
              fontSize: readingMode ? "18px" : "16px",
              lineHeight: readingMode ? "1.8" : "1.6",
              maxWidth: readingMode ? "75ch" : "65ch",
            }}
          >
            {project.description}
          </p>
          {!readingMode && (
            <span
              style={{
                color: "var(--color-accent)",
                textDecoration: "underline",
              }}
            >
              View project
            </span>
          )}
        </a>
      </SpringBox>
    );
  }

  return (
    <SpringBox
      layoutId={`card-${project.id}`}
      stagger="cards"
      className={isAdvertising ? "flex gap-4" : ""}
    >
      <article
        style={{
          display: isAdvertising ? "flex" : "block",
          gap: isAdvertising ? "16px" : undefined,
          backgroundColor: isAdvertising
            ? "transparent"
            : "var(--color-surface)",
          borderRadius: "var(--radius-card)",
          overflow: "hidden",
          padding: "var(--spacing-card)",
          position: "relative",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Brand mode: Editorial pull quote reveal */}
        <AnimatePresence>
          {isBrand && isHovered && project.pullQuote && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.85, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              style={{
                position: "absolute",
                top: "30%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: 400,
                fontStyle: "italic",
                color: "#c0622f",
                pointerEvents: "none",
                zIndex: 10,
                lineHeight: 1.2,
                textAlign: "center",
                maxWidth: "85%",
                textShadow: "0 2px 8px rgba(250,247,242,0.9)",
                padding: "8px 16px",
                backgroundColor: "rgba(250,247,242,0.7)",
                borderRadius: "4px",
              }}
            >
              &ldquo;{project.pullQuote}&rdquo;
            </motion.div>
          )}
        </AnimatePresence>

        {!isPublic && (
          <div
            style={{
              width: isAdvertising ? "50%" : "100%",
              aspectRatio: "16/9",
              backgroundColor: "var(--color-primary)",
              opacity: 0.2,
              borderRadius: isAdvertising
                ? "0"
                : "calc(var(--radius-card) / 2)",
              marginBottom: isAdvertising ? "0" : "16px",
              position: "relative",
              zIndex: 1,
            }}
            aria-label={project.title}
          />
        )}

        <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
          <SpringBox
            layoutId={`card-title-${project.id}`}
            stagger="cardInternals"
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: isAdvertising ? "20px" : "24px",
                marginBottom: "12px",
                color: "var(--color-text)",
                textTransform: isAdvertising ? "uppercase" : "none",
              }}
            >
              {project.title}
            </h3>
          </SpringBox>

          <SpringBox
            layoutId={`card-tags-${project.id}`}
            stagger="cardInternals"
          >
            <div className="flex flex-wrap gap-2 mb-3">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </SpringBox>

          <SpringBox
            layoutId={`card-desc-${project.id}`}
            stagger="cardInternals"
          >
            <p
              style={{
                fontFamily: "var(--font-ui)",
                color: "var(--color-text-muted)",
                fontSize: isAdvertising ? "14px" : "var(--font-size-body)",
                lineHeight: "1.5",
              }}
            >
              {project.description}
            </p>
          </SpringBox>

          {/* Corporate mode: Metrics overlay */}
          <AnimatePresence>
            {isCorporate && showMetrics && project.metrics && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{
                  marginTop: "16px",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--color-text-muted)",
                  overflow: "hidden",
                }}
              >
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-text-muted)",
                        marginBottom: "4px",
                      }}
                    >
                      Timeline
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "var(--color-text)",
                      }}
                    >
                      {project.metrics.timeline}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-text-muted)",
                        marginBottom: "4px",
                      }}
                    >
                      Team
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "var(--color-text)",
                      }}
                    >
                      {project.metrics.teamSize}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-text-muted)",
                        marginBottom: "4px",
                      }}
                    >
                      Impact
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "var(--color-text)",
                      }}
                    >
                      {project.metrics.impact}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </article>
    </SpringBox>
  );
}
