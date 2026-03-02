"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import {
  Rocket,
  Building2,
  Zap,
  Database,
  TrendingUp,
  Clock,
  ArrowRight,
  Circle,
} from "lucide-react";

// ───────────────────────────────────────────
// MAIN HEADLINE - SHIPPED. ON TIME.
// ───────────────────────────────────────────
export function AdvertisingHeadline() {
  return (
    <div className="space-y-4">
      {/* Label */}
      <p
        className="text-[11px] uppercase tracking-[0.2em] font-bold"
        style={{ color: "#ff3a00" }}
      >
        Junior Full-Stack Developer — Available Now
      </p>

      {/* Main Headline */}
      <h1
        className="text-[80px] md:text-[120px] font-black uppercase leading-[0.88] tracking-tight"
        style={{
          fontFamily: "var(--font-barlow)",
          color: "#ffffff",
        }}
      >
        Shipped.
        <br />
        <span style={{ color: "#444444" }}>On</span>
        <br />
        <span style={{ color: "#ff3a00" }}>Time.</span>
      </h1>

      {/* Subtext */}
      <p
        className="text-base tracking-wide max-w-lg leading-relaxed pt-4"
        style={{ color: "#888888" }}
      >
        KCMI Library System — deployed in 6 weeks.
        <br />
        Next.js + Prisma + MySQL + React Native. For a real client.
      </p>
    </div>
  );
}

// ───────────────────────────────────────────
// SHIPPED TICKER - Auto-scroll + Manual scroll
// ───────────────────────────────────────────
const tickerItems = [
  { text: "KCMI Library System", dot: true },
  { text: "Deployed 2024", dot: true },
  { text: "Next.js + Prisma + MySQL", dot: true },
  { text: "Dress Rental Platform", dot: true },
  { text: "In Progress 2025", dot: true },
  { text: "PostgreSQL + Supabase", dot: true },
  { text: "KCMI Library System", dot: true },
  { text: "Deployed 2024", dot: true },
];

export function ShippedTicker() {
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
      className="w-full overflow-hidden py-3 border-y"
      style={{ borderColor: "#1a1a1a" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        ref={containerRef}
        className="flex items-center gap-8 whitespace-nowrap cursor-grab active:cursor-grabbing"
        style={{ x: springX }}
        drag="x"
        dragConstraints={{ left: -1000, right: 0 }}
        dragElastic={0.1}
      >
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <span
              className="text-xs uppercase tracking-wider font-medium"
              style={{ color: "#888888" }}
            >
              {item.text}
            </span>
            {item.dot && (
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: "#ff3a00" }}
              />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ───────────────────────────────────────────
// STATS BAR - Top stats with icons
// ───────────────────────────────────────────
interface Stat {
  icon: React.ReactNode;
  value: string;
  label: string;
}

const stats: Stat[] = [
  {
    icon: <Rocket className="w-5 h-5" />,
    value: "2",
    label: "Systems Deployed",
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    value: "1",
    label: "Govt Internship",
  },
  { icon: <Zap className="w-5 h-5" />, value: "12", label: "API Endpoints" },
  { icon: <Database className="w-5 h-5" />, value: "18", label: "DB Models" },
];

export function StatsBar() {
  return (
    <div className="w-full py-6 border-b" style={{ borderColor: "#1a1a1a" }}>
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div style={{ color: "#ff3a00" }}>{stat.icon}</div>
            <div>
              <div
                className="text-4xl font-black leading-none"
                style={{
                  fontFamily: "var(--font-barlow)",
                  color: "#ffffff",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-[10px] uppercase tracking-wider mt-1"
                style={{ color: "#666666" }}
              >
                {stat.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ───────────────────────────────────────────
// FLOATING FEATURED CARD - Subtle float, expands on hover
// ───────────────────────────────────────────
export function SwingingFeatureCard() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* String attachment */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div
          className="w-3 h-3 rounded-full mb-1"
          style={{ backgroundColor: "#333333" }}
        />
        <div className="w-0.5 h-10" style={{ backgroundColor: "#333333" }} />
      </div>

      {/* Card with floating animation */}
      <motion.div
        animate={{
          y: isHovered ? 0 : [0, -5, 0],
        }}
        transition={{
          y: {
            duration: isHovered ? 0.3 : 3,
            repeat: isHovered ? 0 : Infinity,
            ease: "easeInOut",
          },
        }}
        className="relative"
      >
        <div
          className="p-5 border overflow-hidden"
          style={{
            backgroundColor: "#111111",
            borderColor: isHovered ? "#ff3a00" : "#1a1a1a",
            transition: "border-color 0.3s ease",
          }}
        >
          {/* Featured Project Label */}
          <p
            className="text-[10px] uppercase tracking-wider mb-3"
            style={{ color: "#ff3a00" }}
          >
            Featured Project
          </p>

          {/* Title */}
          <h3
            className="text-2xl font-black uppercase mb-4 leading-tight"
            style={{
              fontFamily: "var(--font-barlow)",
              color: "#ffffff",
            }}
          >
            KCMI Library
            <br />
            System
          </h3>

          {/* Metric */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="text-6xl font-black"
              style={{
                fontFamily: "var(--font-barlow)",
                color: "#ff3a00",
              }}
            >
              6
            </div>
            <div className="text-xs" style={{ color: "#666666" }}>
              WEEKS
              <br />
              TO DEPLOY
            </div>
          </div>

          {/* Expanded content on hover */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div
              className="pt-4 mt-4 border-t"
              style={{ borderColor: "#1a1a1a" }}
            >
              <p
                className="text-xs leading-relaxed mb-4"
                style={{ color: "#888888" }}
              >
                Enterprise library management with 18 database models,
                reservation queues, automated fines, and role-based access.
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#ff3a00" }}
                  >
                    500+
                  </span>
                  <span className="text-[10px]" style={{ color: "#666666" }}>
                    Books managed
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#ff3a00" }}
                  >
                    18
                  </span>
                  <span className="text-[10px]" style={{ color: "#666666" }}>
                    Database models
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#ff3a00" }}
                  >
                    2
                  </span>
                  <span className="text-[10px]" style={{ color: "#666666" }}>
                    Platforms (Web + Mobile)
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://kcmi-library-system.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider hover:opacity-70 transition-opacity"
                  style={{ color: "#ff3a00" }}
                >
                  Live Demo →
                </a>
                <a
                  href="https://github.com/kashidoru/kcmi-library-system"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider hover:opacity-70 transition-opacity"
                  style={{ color: "#666666" }}
                >
                  GitHub →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Tech Tags - always visible */}
          <div className="flex flex-wrap gap-2 mt-4">
            {["Next.js", "Prisma", "MySQL", "TypeScript", "React Native"].map(
              (tech) => (
                <span
                  key={tech}
                  className="text-[10px] uppercase tracking-wider px-2 py-1"
                  style={{
                    border: "1px solid #333333",
                    color: "#888888",
                  }}
                >
                  {tech}
                </span>
              ),
            )}
          </div>

          {/* Hover hint */}
          <motion.p
            className="text-[9px] mt-4"
            style={{ color: "#444444" }}
            animate={{ opacity: isHovered ? 0 : 1 }}
          >
            Hover for details →
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ───────────────────────────────────────────
// ADVERTISING WORK SECTION
// ───────────────────────────────────────────
export function AdvertisingWorkSection() {
  return (
    <section
      id="work"
      className="py-16 px-6"
      style={{ backgroundColor: "#000000" }}
    >
      <div className="max-w-full mx-auto">
        <h2
          className="text-5xl font-black uppercase mb-12"
          style={{
            fontFamily: "var(--font-barlow)",
            color: "#ffffff",
          }}
        >
          Selected Work
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 - KCMI */}
          <div
            className="group relative overflow-hidden flex flex-col"
            style={{
              backgroundColor: "#0a0a0a",
            }}
          >
            {/* Image Area */}
            <div
              className="w-full relative overflow-hidden"
              style={{
                backgroundColor: "#ff3a00",
                height: "280px",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-7xl font-black uppercase"
                  style={{
                    fontFamily: "var(--font-barlow)",
                    color: "#000000",
                    opacity: 0.2,
                  }}
                >
                  KCMI
                </span>
              </div>
              <div className="absolute bottom-4 left-4 flex gap-2">
                {["NEXT.JS", "PRISMA", "MYSQL"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-1"
                    style={{
                      backgroundColor: "#000000",
                      color: "#ffffff",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Area */}
            <div
              className="p-6 border-t flex-1"
              style={{ borderColor: "#1a1a1a" }}
            >
              <h3
                className="text-2xl font-black uppercase mb-3"
                style={{
                  fontFamily: "var(--font-barlow)",
                  color: "#ffffff",
                }}
              >
                KCMI Library Management System
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#888888" }}
              >
                Full-stack web and mobile system for a real library managing
                500+ books, 18 status workflows, 12 API routes.
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="px-4 py-2 text-xs font-black uppercase tracking-wider"
                  style={{
                    backgroundColor: "#ff3a00",
                    color: "#ffffff",
                  }}
                >
                  See the work
                </button>
                <span className="text-xs" style={{ color: "#555555" }}>
                  View on GitHub →
                </span>
              </div>
            </div>
          </div>

          {/* Project 2 - Dress Rental */}
          <div
            className="group relative overflow-hidden flex flex-col"
            style={{
              backgroundColor: "#0a0a0a",
            }}
          >
            {/* Image Area */}
            <div
              className="w-full relative overflow-hidden"
              style={{
                backgroundColor: "#1a1a1a",
                height: "280px",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-7xl font-black uppercase"
                  style={{
                    fontFamily: "var(--font-barlow)",
                    color: "#333333",
                    opacity: 0.5,
                  }}
                >
                  RENTAL
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span
                  className="text-[9px] font-bold uppercase tracking-wider px-2 py-1"
                  style={{
                    backgroundColor: "#ff3a00",
                    color: "#ffffff",
                  }}
                >
                  In Progress
                </span>
              </div>
              <div className="absolute bottom-4 left-4 flex gap-2">
                {["NEXT.JS", "PRISMA", "POSTGRESQL"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-1"
                    style={{
                      backgroundColor: "#000000",
                      color: "#ffffff",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Area */}
            <div
              className="p-6 border-t flex-1"
              style={{ borderColor: "#1a1a1a" }}
            >
              <h3
                className="text-2xl font-black uppercase mb-3"
                style={{
                  fontFamily: "var(--font-barlow)",
                  color: "#ffffff",
                }}
              >
                Dress Rental & Reservation System
              </h3>
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "#888888" }}
              >
                Automated availability calendar, sizing appointments, and
                billing in one system.
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="px-4 py-2 text-xs font-black uppercase tracking-wider border"
                  style={{
                    borderColor: "#ff3a00",
                    color: "#ff3a00",
                  }}
                >
                  Coming Soon
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────
// ADVERTISING ABOUT SECTION - Who am I?
// ───────────────────────────────────────────
export function AdvertisingAboutSection() {
  return (
    <section
      id="about"
      className="py-16 px-6 border-t"
      style={{ backgroundColor: "#000000", borderColor: "#1a1a1a" }}
    >
      <div className="max-w-full mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Title */}
          <div>
            <h2
              className="text-5xl font-black uppercase leading-none"
              style={{
                fontFamily: "var(--font-barlow)",
                color: "#ffffff",
              }}
            >
              Who am I?
            </h2>
            <p className="text-lg mt-4" style={{ color: "#555555" }}>
              Junior Full-Stack Developer
            </p>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed" style={{ color: "#ffffff" }}>
              I build complete web systems — from data model to deployment.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "#888888" }}
            >
              Specializing in Next.js, Prisma, and relational databases. My
              approach: start with the data structure, add auth from day one,
              and use state machines to govern workflows.
            </p>

            {/* Quick Facts */}
            <div
              className="grid grid-cols-3 gap-6 pt-8 border-t"
              style={{ borderColor: "#1a1a1a" }}
            >
              <div>
                <div
                  className="text-4xl font-black"
                  style={{ color: "#ff3a00", fontFamily: "var(--font-barlow)" }}
                >
                  6<span className="text-xl">wks</span>
                </div>
                <div
                  className="text-[10px] uppercase tracking-wider mt-1"
                  style={{ color: "#666666" }}
                >
                  Fastest Delivery
                </div>
              </div>
              <div>
                <div
                  className="text-4xl font-black"
                  style={{ color: "#ff3a00", fontFamily: "var(--font-barlow)" }}
                >
                  18
                </div>
                <div
                  className="text-[10px] uppercase tracking-wider mt-1"
                  style={{ color: "#666666" }}
                >
                  DB Models
                </div>
              </div>
              <div>
                <div
                  className="text-4xl font-black"
                  style={{ color: "#ff3a00", fontFamily: "var(--font-barlow)" }}
                >
                  2
                </div>
                <div
                  className="text-[10px] uppercase tracking-wider mt-1"
                  style={{ color: "#666666" }}
                >
                  Systems Shipped
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────
// OPEN TO WORK BADGE
// ───────────────────────────────────────────
export function OpenToWorkBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div
        className="px-5 py-3 flex items-center gap-3"
        style={{
          backgroundColor: "#ff3a00",
        }}
      >
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: "#ffffff" }}
        />
        <span
          className="text-xs font-black uppercase tracking-wider"
          style={{ color: "#ffffff" }}
        >
          Open to work — Junior Full-Stack
        </span>
      </div>
    </motion.div>
  );
}

// ───────────────────────────────────────────
// LIVE COUNTER
// ───────────────────────────────────────────
export function LiveCounter() {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-1.5 h-1.5 rounded-full animate-pulse"
        style={{ backgroundColor: "#ff3a00" }}
      />
      <span
        className="text-[10px] uppercase tracking-wider"
        style={{ color: "#ff3a00" }}
      >
        2 systems shipped this year
      </span>
    </div>
  );
}

// ───────────────────────────────────────────
// BOTTOM TICKER (2nd row)
// ───────────────────────────────────────────
const bottomTickerItems = [
  "KCMI Library System",
  "Deployed 2024",
  "Next.js + Prisma + MySQL",
  "Dress Rental Platform",
  "In Progress 2025",
  "PostgreSQL + Supabase",
  "KCMI Library System",
  "Deployed 2024",
];

export function BottomTicker() {
  return (
    <div
      className="w-full overflow-hidden py-2 border-t"
      style={{ borderColor: "#1a1a1a" }}
    >
      <motion.div
        className="flex items-center gap-6 whitespace-nowrap"
        animate={{ x: [0, -500] }}
        transition={{
          x: {
            duration: 20,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          },
        }}
      >
        {[...bottomTickerItems, ...bottomTickerItems].map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span
              className="text-[10px] uppercase tracking-wider"
              style={{ color: "#555555" }}
            >
              {item}
            </span>
            <span style={{ color: "#ff3a00" }}>•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
