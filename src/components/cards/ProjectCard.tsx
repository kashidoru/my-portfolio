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

// Brand Mode: Horizontal layout card per wireframe
function BrandCard({ project, index }: { project: Project; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <SpringBox layoutId={`card-${project.id}`} stagger="cards">
      <article
        className="flex gap-0 border border-[#e5ddd4] bg-white overflow-hidden"
        style={{ minHeight: "320px" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left side: Image placeholder with pull quote overlay on hover */}
        <div
          className="relative w-[45%] bg-[#e8dfd4] flex items-center justify-center"
          style={{ minHeight: "320px" }}
        >
          {/* Image placeholder box */}
          <div className="w-full h-full bg-[#d4c8b8] flex items-center justify-center">
            <span className="text-[#a09080] text-xs uppercase tracking-wider">
              Image
            </span>
          </div>

          {/* Pull quote on hover - centered over image */}
          <AnimatePresence>
            {isHovered && project.pullQuote && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center bg-[#faf7f2]/90 p-6"
              >
                <p
                  className="text-center text-xl italic"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    color: "#c0622f",
                    lineHeight: 1.4,
                  }}
                >
                  &ldquo;{project.pullQuote}&rdquo;
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right side: Content */}
        <div className="flex-1 p-8 flex flex-col justify-center">
          {/* Tech tags - uppercase, small, at top */}
          <div className="mb-4">
            <span
              className="text-[10px] uppercase tracking-[0.15em] text-[#c0622f] font-semibold"
              style={{ fontFamily: "var(--font-dm-sans)" }}
            >
              {project.tags.map((tag) => tag.toUpperCase()).join(" · ")}
            </span>
          </div>

          {/* Title - large serif */}
          <h3
            className="text-3xl mb-5 leading-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              color: "#1a1209",
              fontWeight: 400,
            }}
          >
            {project.title}
          </h3>

          {/* Problem Statement - orange left border */}
          {project.problemStatement && (
            <div className="mb-5 pl-4 border-l-2 border-[#c0622f]">
              <p
                className="text-sm leading-relaxed italic"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  color: "#7a6a58",
                }}
              >
                {project.problemStatement}
              </p>
            </div>
          )}

          {/* Description */}
          <p
            className="text-sm leading-relaxed"
            style={{
              fontFamily: "var(--font-dm-sans)",
              color: "#5a5045",
            }}
          >
            {project.description}
          </p>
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
  const isPublic = mode === "public";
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

