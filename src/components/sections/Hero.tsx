"use client";

import { motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { SpringBox } from "@/components/motion/SpringBox";
import { MorphHeading, MorphText } from "@/components/motion/MorphText";
import { Button } from "@/components/ui/Button";
import {
  AdvertisingHeadline,
  ShippedTicker,
  StatsBar,
  SwingingFeatureCard,
  OpenToWorkBadge,
  LiveCounter,
  AdvertisingWorkSection,
  AdvertisingAboutSection,
} from "@/components/advertising/AdvertisingLayout";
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

  // Brand Mode hero per wireframe - clean, no duplicate sections
  if (isBrand) {
    return (
      <section id="work" style={{ backgroundColor: "#faf7f2" }}>
        {/* Top Hero Section */}
        <div className="pt-20 pb-16 px-6">
          <div className="max-w-full">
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
              I build complete web systems — from data model to deployment — and
              I care about why each decision is made, not just that it works.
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
        </div>

        {/* How I Work & Think - Merged Section for Brand Mode */}
        <div className="py-16 px-6 border-t" style={{ borderColor: "#e5ddd4" }}>
          <div className="max-w-full mx-auto">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: How I Work with Image */}
              <div className="flex flex-col md:flex-row gap-6">
                {/* Image placeholder */}
                <div
                  className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-80 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#e5ddd4" }}
                >
                  <span
                    className="text-xs uppercase tracking-wider"
                    style={{ color: "#9a8a78" }}
                  >
                    Image
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h2
                    className="text-3xl mb-4"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      color: "#1a1209",
                      fontWeight: 400,
                    }}
                  >
                    How I work.
                  </h2>
                  <div
                    className="space-y-3 text-sm leading-relaxed"
                    style={{ color: "#7a6a58" }}
                  >
                    <p>
                      I am a junior full-stack developer based in the
                      Philippines, specializing in Next.js, Prisma, and
                      relational databases. I build complete systems — not just
                      interfaces.
                    </p>
                    <p>
                      I completed a government internship that required me to
                      understand real constraints: low-bandwidth environments,
                      non-technical users, and strict data handling
                      requirements.
                    </p>
                    <p style={{ color: "#c0622f", fontStyle: "italic" }}>
                      Currently studying system design patterns and writing my
                      first meaningful tests.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: How I Think */}
              <div>
                <h2
                  className="text-3xl mb-6"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    color: "#1a1209",
                    fontWeight: 400,
                  }}
                >
                  How I think.
                </h2>
                <div className="space-y-6">
                  {/* Principle 01 */}
                  <div className="flex gap-4">
                    <span
                      className="text-4xl font-light shrink-0"
                      style={{
                        color: "#e5ddd4",
                        fontFamily: "var(--font-playfair)",
                      }}
                    >
                      01
                    </span>
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#1a1209" }}
                      >
                        Start with the data model
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#7a6a58" }}
                      >
                        Every system decision flows from how the data is
                        structured. I normalize before I build UI.
                      </p>
                    </div>
                  </div>

                  {/* Principle 02 */}
                  <div className="flex gap-4">
                    <span
                      className="text-4xl font-light shrink-0"
                      style={{
                        color: "#e5ddd4",
                        fontFamily: "var(--font-playfair)",
                      }}
                    >
                      02
                    </span>
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#1a1209" }}
                      >
                        Authentication from day one
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#7a6a58" }}
                      >
                        Adding auth later breaks architecture. I design role
                        boundaries before writing a single route.
                      </p>
                    </div>
                  </div>

                  {/* Principle 03 */}
                  <div className="flex gap-4">
                    <span
                      className="text-4xl font-light shrink-0"
                      style={{
                        color: "#e5ddd4",
                        fontFamily: "var(--font-playfair)",
                      }}
                    >
                      03
                    </span>
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1"
                        style={{ color: "#1a1209" }}
                      >
                        State machines govern workflows
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "#7a6a58" }}
                      >
                        Borrowing status, reservation flow, billing states — all
                        explicit, never implicit.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Advertising Mode hero per wireframe - FULL LAYOUT
  if (isAdvertising) {
    return (
      <section
        id="work"
        className="pb-16"
        style={{
          backgroundColor: "#000000",
        }}
      >
        {/* Top: Main Headline + Ticker */}
        <div className="px-6 py-10">
          <div className="max-w-full mx-auto">
            {/* Headline at very top */}
            <AdvertisingHeadline />

            {/* Shipped Ticker below headline */}
            <div className="mt-8">
              <ShippedTicker />
            </div>
          </div>
        </div>

        {/* Main Content Area: Featured Project + Stats */}
        <div className="px-6 py-10">
          <div className="max-w-full mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Left: Swinging Featured Card */}
              <div className="pt-8">
                <SwingingFeatureCard />
              </div>

              {/* Right: Stats + CTAs */}
              <div className="space-y-8">
                {/* Live Counter */}
                <LiveCounter />

                {/* Stats Bar */}
                <StatsBar />

                {/* Description */}
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "#888888" }}
                >
                  Full-stack web and mobile system for a real library managing
                  500+ books. Librarians. Students. Admins. Role-based access,
                  borrow workflows, 18 status states.
                </p>

                {/* CTA Row */}
                <div className="flex gap-4 pt-4">
                  <a
                    href="#work"
                    className="px-8 py-3 text-white text-xs uppercase tracking-wider font-black"
                    style={{ backgroundColor: "#ff3a00" }}
                  >
                    See the work
                  </a>
                  <a
                    href="https://github.com/kashidoru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 text-xs uppercase tracking-wider font-bold underline"
                    style={{ color: "#555555" }}
                  >
                    View on GitHub →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Open to Work Badge - Fixed */}
        <OpenToWorkBadge />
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
