"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState, useRef } from "react";

interface SplashTransitionProps {
  children: ReactNode;
}

// Color schemes for different pages
const pageColors = {
  "/": {
    primary: "#171717",    // Neutral dark (portfolio)
    secondary: "#404040",
    accent: "#525252",
  },
  "/systems": {
    primary: "#1e3a5f",    // Deep blue (systems)
    secondary: "#2563eb",
    accent: "#60a5fa",
  },
};

export function SplashTransition({ children }: SplashTransitionProps) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"to-systems" | "to-portfolio">("to-systems");
  const [targetColors, setTargetColors] = useState(pageColors["/"]);
  const [displayChildren, setDisplayChildren] = useState(children);
  const previousPathname = useRef(pathname);
  const isInitialLoad = useRef(true);

  useEffect(() => {
    // Skip transition on initial page load
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      previousPathname.current = pathname;
      return;
    }

    // Only trigger on actual navigation between / and /systems
    const prev = previousPathname.current;
    const current = pathname;
    
    const isPortfolioToSystems = prev === "/" && current === "/systems";
    const isSystemsToPortfolio = prev === "/systems" && current === "/";
    
    if (isPortfolioToSystems || isSystemsToPortfolio) {
      // Determine direction and colors
      if (isPortfolioToSystems) {
        setDirection("to-systems");
        setTargetColors(pageColors["/systems"]);
      } else {
        setDirection("to-portfolio");
        setTargetColors(pageColors["/"]);
      }
      
      // Start transition
      setIsTransitioning(true);
      
      // Hold the old content during cover phase
      setTimeout(() => {
        setDisplayChildren(children);
      }, 400);
      
      // End transition after reveal
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 800);
      
      return () => clearTimeout(timer);
    } else {
      // Regular navigation without splash
      setDisplayChildren(children);
    }
    
    previousPathname.current = pathname;
  }, [pathname, children]);

  // Splash phases:
  // 1. Cover (0-400ms): Color splashes cover the screen
  // 2. Hold (400-500ms): Brief pause with full cover
  // 3. Reveal (500-800ms): Color splashes move away to reveal new page

  const splashVariants = {
    initial: (direction: string) => ({
      clipPath: direction === "to-systems" 
        ? "circle(0% at 100% 50%)"  // Start from right edge
        : "circle(0% at 0% 50%)",   // Start from left edge
      opacity: 1,
    }),
    cover: {
      clipPath: "circle(150% at 50% 50%)",  // Expand to cover full screen
      opacity: 1,
    },
    reveal: (direction: string) => ({
      clipPath: direction === "to-systems"
        ? "circle(0% at 0% 50%)"    // Shrink to left
        : "circle(0% at 100% 50%)",  // Shrink to right
      opacity: 1,
    }),
  };

  const secondarySplashVariants = {
    initial: (direction: string) => ({
      clipPath: direction === "to-systems"
        ? "circle(0% at 95% 40%)"
        : "circle(0% at 5% 60%)",
      opacity: 0.8,
    }),
    cover: {
      clipPath: "circle(140% at 50% 50%)",
      opacity: 0.9,
    },
    reveal: (direction: string) => ({
      clipPath: direction === "to-systems"
        ? "circle(0% at 10% 70%)"
        : "circle(0% at 90% 30%)",
      opacity: 0.8,
    }),
  };

  const tertiarySplashVariants = {
    initial: (direction: string) => ({
      scaleX: 0,
      originX: direction === "to-systems" ? 1 : 0,
    }),
    cover: {
      scaleX: 1,
    },
    reveal: (direction: string) => ({
      scaleX: 0,
      originX: direction === "to-systems" ? 0 : 1,
    }),
  };

  return (
    <div className="relative min-h-screen">
      {/* Main Content - Always visible but gets covered */}
      <div className="relative z-10">
        {displayChildren}
      </div>

      {/* Splash Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <>
            {/* Primary Splash - Large circle wipe */}
            <motion.div
              custom={direction}
              initial="initial"
              animate={["cover", "reveal"]}
              exit="reveal"
              variants={splashVariants}
              transition={{
                times: [0, 0.5, 1],
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="fixed inset-0 z-50 pointer-events-none"
              style={{ 
                background: `radial-gradient(circle at center, ${targetColors.primary} 0%, ${targetColors.secondary} 100%)`,
              }}
            />

            {/* Secondary Splash - Smaller offset circle */}
            <motion.div
              custom={direction}
              initial="initial"
              animate={["cover", "reveal"]}
              exit="reveal"
              variants={secondarySplashVariants}
              transition={{
                times: [0, 0.45, 1],
                duration: 0.75,
                ease: [0.4, 0, 0.2, 1],
                delay: 0.05,
              }}
              className="fixed inset-0 z-40 pointer-events-none"
              style={{ 
                background: `radial-gradient(circle at center, ${targetColors.accent} 0%, ${targetColors.secondary} 70%)`,
              }}
            />

            {/* Tertiary Splash - Horizontal wipe overlay */}
            <motion.div
              custom={direction}
              initial="initial"
              animate={["cover", "reveal"]}
              exit="reveal"
              variants={tertiarySplashVariants}
              transition={{
                times: [0, 0.55, 1],
                duration: 0.7,
                ease: [0.4, 0, 0.2, 1],
                delay: 0.1,
              }}
              className="fixed inset-0 z-30 pointer-events-none"
              style={{ 
                background: targetColors.primary,
                opacity: 0.3,
              }}
            />

            {/* Page Label during transition */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
              transition={{ 
                times: [0, 0.2, 0.7, 1],
                duration: 0.8 
              }}
              className="fixed inset-0 z-60 flex items-center justify-center pointer-events-none"
            >
              <div className="text-center">
                <p className="text-white/60 text-sm uppercase tracking-widest mb-2">
                  {direction === "to-systems" ? "Entering" : "Returning to"}
                </p>
                <h2 className="text-white text-3xl md:text-5xl font-bold tracking-tight">
                  {direction === "to-systems" ? "Design System" : "Portfolio"}
                </h2>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
