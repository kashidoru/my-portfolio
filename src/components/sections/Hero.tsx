"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading, MorphText } from "@/components/motion/MorphText";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

export function Hero() {
  const { config, layout, mode } = useMode();

  const getHeroStyles = () => {
    switch (layout.heroSize) {
      case "xlarge":
        return {
          fontSize: "120px",
          textTransform: "uppercase" as const,
          letterSpacing: "-0.04em",
          lineHeight: 0.88,
        };
      case "large":
        return {
          fontSize: "72px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.0,
        };
      case "medium":
        return {
          fontSize: "40px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.1,
        };
      case "small":
        return {
          fontSize: "36px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.2,
        };
      default:
        return {
          fontSize: "72px",
          textTransform: "none" as const,
          letterSpacing: "0",
          lineHeight: 1.0,
        };
    }
  };

  const heroStyles = getHeroStyles();
  const isAdvertising = mode === "advertising";
  const isBrand = mode === "brand";

  // Brand Mode hero per wireframe
  if (isBrand) {
    return (
      <section
        id="work"
        className="pt-20 pb-16 px-16"
        style={{ backgroundColor: "#faf7f2" }}
      >
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <p
            className="text-[11px] uppercase tracking-[0.18em] mb-5"
            style={{ color: "#c0622f", fontFamily: "var(--font-dm-sans)" }}
          >
            Junior Full-Stack Developer
          </p>

          {/* Headline with italic "with intent" */}
          <h1
            className="text-7xl leading-none mb-6"
            style={{
              fontFamily: "var(--font-playfair)",
              color: "#1a1209",
              fontWeight: 400,
            }}
          >
            Systems built
            <br />
            <span className="italic">with intent.</span>
          </h1>

          {/* Subhead */}
          <p
            className="text-base leading-relaxed max-w-md mb-10"
            style={{ color: "#7a6a58", fontFamily: "var(--font-dm-sans)" }}
          >
            I build complete web systems — from data model to deployment — and I
            care about why each decision is made, not just that it works.
          </p>

          {/* CTA Row */}
          <div className="flex gap-4 items-center">
            <a
              href="#work"
              className="px-8 py-3.5 text-white text-sm uppercase tracking-wide font-semibold"
              style={{ backgroundColor: "#c0622f" }}
            >
              See the work
            </a>
            <a
              href="/systems"
              className="text-sm italic underline"
              style={{ color: "#7a6a58" }}
            >
              View design system demo →
            </a>
          </div>
        </div>

        {/* Stats Row */}
        <div
          className="flex gap-12 mt-16 py-10 border-y"
          style={{ borderColor: "#e5ddd4" }}
        >
          {[
            { value: "2", label: "Systems Deployed" },
            { value: "18", label: "DB Models" },
            { value: "6wks", label: "Fastest Delivery" },
            { value: "500+", label: "Books Managed" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="text-4xl"
                style={{
                  fontFamily: "var(--font-playfair)",
                  color: "#c0622f",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-[11px] uppercase tracking-wide mt-1"
                style={{ color: "#7a6a58" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Advertising Mode hero per wireframe
  if (isAdvertising) {
    return (
      <section
        id="work"
        className="px-10 py-16"
        style={{
          backgroundColor: "#000000",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Label */}
          <p
            className="text-[11px] uppercase tracking-[0.2em] font-bold mb-3"
            style={{ color: "#ff3a00" }}
          >
            Junior Full-Stack Developer — Available Now
          </p>

          {/* Headline */}
          <h1
            className="text-[120px] font-black uppercase leading-[0.88] tracking-tight mb-5"
            style={{
              fontFamily: "var(--font-barlow)",
              color: "#ffffff",
            }}
          >
            Shipped.
            <br />
            On
            <br />
            <span style={{ color: "#ff3a00" }}>Time.</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-lg tracking-wide max-w-lg leading-relaxed mb-7"
            style={{ color: "#888888" }}
          >
            KCMI Library System — deployed in 6 weeks.
            <br />
            Next.js + Prisma + MySQL + React Native. For a real client.
          </p>

          {/* CTA Row */}
          <div className="flex gap-4">
            <a
              href="#work"
              className="px-9 py-3.5 text-white text-sm uppercase tracking-wide font-black"
              style={{ backgroundColor: "#ff3a00" }}
            >
              See the work
            </a>
            <a
              href="https://github.com/kashidoru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#555555] uppercase tracking-wide font-bold underline"
            >
              View on GitHub →
            </a>
          </div>
        </div>
      </section>
    );
  }

  // Default hero for other modes
  return (
    <section
      id="work"
      className="section"
      style={{
        minHeight: isAdvertising ? "60vh" : "auto",
        display: "flex",
        alignItems: isAdvertising ? "flex-start" : "center",
        paddingTop: isAdvertising ? "120px" : undefined,
      }}
    >
      <div className="container">
        <div
          className="flex flex-col"
          style={{
            alignItems:
              layout.heroAlignment === "center" ? "center" : "flex-start",
            textAlign: layout.heroAlignment === "center" ? "center" : "left",
          }}
        >
          <SpringBox layoutId="heroHeading" stagger="heroHeading">
            <MorphHeading
              as="h1"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: "var(--font-weight-display)",
                color: "var(--color-text)",
                marginBottom: "24px",
                ...heroStyles,
              }}
            >
              {config.microcopy.heroTagline}
            </MorphHeading>
          </SpringBox>

          <SpringBox
            layoutId="heroSub"
            stagger="heroSub"
            style={{
              alignSelf: isAdvertising ? "flex-end" : "auto",
              marginTop: isAdvertising ? "auto" : "0",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--font-size-body)",
                color: "var(--color-text-muted)",
                maxWidth: "500px",
                marginBottom: "32px",
              }}
            >
              {projects.length} projects · Design systems strategist
            </p>
          </SpringBox>

          <SpringBox
            layoutId="heroCta"
            stagger="heroCta"
            style={{
              alignSelf: isAdvertising ? "flex-end" : "auto",
            }}
          >
            <Button href="#work">
              <MorphText value={config.microcopy.ctaLabel} />
            </Button>
          </SpringBox>
        </div>
      </div>
    </section>
  );
}
