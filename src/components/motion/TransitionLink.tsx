"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

// Color schemes for different pages
const pageColors = {
  "/": {
    primary: "#171717",
    secondary: "#404040",
    accent: "#525252",
  },
  "/systems": {
    primary: "#1e3a5f",
    secondary: "#2563eb",
    accent: "#60a5fa",
  },
};

// Global transition state
let isTransitioning = false;
let transitionDirection: "to-systems" | "to-portfolio" = "to-systems";
let targetColors = pageColors["/"];

export function getTransitionState() {
  return {
    isTransitioning,
    direction: transitionDirection,
    colors: targetColors,
  };
}

export function TransitionLink({
  href,
  children,
  className,
  style,
}: TransitionLinkProps) {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(false);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      // Only intercept portfolio <-> systems navigation
      const currentPath = window.location.pathname;
      const isPortfolioToSystems = currentPath === "/" && href === "/systems";
      const isSystemsToPortfolio = currentPath === "/systems" && href === "/";

      if (!isPortfolioToSystems && !isSystemsToPortfolio) {
        // Regular navigation, let default behavior handle it
        return;
      }

      e.preventDefault();

      if (isTransitioning) return; // Prevent double-clicks

      // Set direction and colors
      if (isPortfolioToSystems) {
        transitionDirection = "to-systems";
        targetColors = pageColors["/systems"];
      } else {
        transitionDirection = "to-portfolio";
        targetColors = pageColors["/"];
      }

      isTransitioning = true;
      setShowSplash(true);

      // Navigate after splash covers screen
      setTimeout(() => {
        router.push(href);
      }, 400);

      // Reset after full animation
      setTimeout(() => {
        isTransitioning = false;
        setShowSplash(false);
      }, 900);
    },
    [href, router],
  );

  return (
    <>
      <Link
        href={href}
        onClick={handleClick}
        className={className}
        style={style}
      >
        {children}
      </Link>

      {/* Local splash overlay */}
      <AnimatePresence>
        {showSplash && (
          <>
            {/* Primary Splash */}
            <motion.div
              initial={{
                clipPath:
                  transitionDirection === "to-systems"
                    ? "circle(0% at 100% 50%)"
                    : "circle(0% at 0% 50%)",
              }}
              animate={{ clipPath: "circle(150% at 50% 50%)" }}
              exit={{
                clipPath:
                  transitionDirection === "to-systems"
                    ? "circle(0% at 0% 50%)"
                    : "circle(0% at 100% 50%)",
              }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="fixed inset-0 z-[100] pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${targetColors.primary} 0%, ${targetColors.secondary} 100%)`,
              }}
            />

            {/* Label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[101] flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <p className="text-white/60 text-sm uppercase tracking-widest mb-2">
                  {transitionDirection === "to-systems"
                    ? "Entering"
                    : "Returning to"}
                </p>
                <h2 className="text-white text-3xl md:text-5xl font-bold">
                  {transitionDirection === "to-systems"
                    ? "UI/UX Design Showcase"
                    : "Portfolio"}
                </h2>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
