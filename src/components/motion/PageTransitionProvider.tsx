"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface PageTransitionContextValue {
  isTransitioning: boolean;
  startTransition: (href: string, direction: "forward" | "backward") => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue | null>(
  null,
);

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx)
    throw new Error(
      "usePageTransition must be used within PageTransitionProvider",
    );
  return ctx;
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [targetHref, setTargetHref] = useState<string | null>(null);
  const [animState, setAnimState] = useState<
    "entering" | "covering" | "exiting" | null
  >(null);
  const mountTimeRef = useRef<number>(0);

  const pageBg: Record<string, string> = {
    "/": "#f9f8f6",
    "/systems": "#0b1220",
  };
  const pageLabel: Record<string, string> = {
    "/": "Portfolio",
    "/systems": "Systems",
  };

  const startTransition = useCallback(
    (href: string, dir: "forward" | "backward") => {
      if (isTransitioning) return;

      mountTimeRef.current = Date.now();
      setTargetHref(href);
      setDirection(dir);
      setIsTransitioning(true);
      setAnimState("entering");

      // Start covering almost immediately
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimState("covering");
        });
      });
    },
    [isTransitioning],
  );

  // When pathname changes during transition, start exit
  useEffect(() => {
    if (
      isTransitioning &&
      animState === "covering" &&
      pathname === targetHref
    ) {
      // Page loaded, start exit animation
      window.setTimeout(() => {
        setAnimState("exiting");
      }, 200);
    }
  }, [pathname, isTransitioning, animState, targetHref]);

  // Cleanup after exit animation
  useEffect(() => {
    if (animState === "exiting") {
      const t = window.setTimeout(() => {
        setIsTransitioning(false);
        setTargetHref(null);
        setAnimState(null);
      }, 600);
      return () => clearTimeout(t);
    }
  }, [animState]);

  // Determine transform based on animation state
  const getTransform = () => {
    if (!animState)
      return direction === "forward" ? "translateX(100%)" : "translateX(-100%)";

    if (animState === "entering") {
      // Start off-screen
      return direction === "forward" ? "translateX(100%)" : "translateX(-100%)";
    }
    if (animState === "covering") {
      // Fully cover screen
      return "translateX(0%)";
    }
    // exiting - slide off to opposite side
    return direction === "forward" ? "translateX(-100%)" : "translateX(100%)";
  };

  const showOverlay = isTransitioning && targetHref;
  const isDark = targetHref === "/systems";
  const showText = animState === "covering";

  return (
    <PageTransitionContext.Provider
      value={{ isTransitioning, startTransition }}
    >
      {children}

      {/* Full screen overlay that slides */}
      {showOverlay && (
        <div
          className="fixed inset-0 z-9999 pointer-events-none"
          style={{
            transform: getTransform(),
            transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            willChange: "transform",
            backgroundColor: pageBg[targetHref],
          }}
        >
          {/* Wave edge - using a simple curved div */}
          <div
            style={{
              position: "absolute",
              top: 0,
              width: "60px",
              height: "100%",
              left: direction === "forward" ? "auto" : "100%",
              right: direction === "forward" ? "100%" : "auto",
              backgroundColor: pageBg[targetHref],
              borderRadius:
                direction === "forward"
                  ? "50% 0 0 50% / 50% 0 0 50%"
                  : "0 50% 50% 0 / 0 50% 50% 0",
              transform:
                direction === "forward"
                  ? "translateX(50%)"
                  : "translateX(-50%)",
            }}
          />

          {/* Center text */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{
              opacity: showText ? 1 : 0,
              transition: "opacity 0.25s ease",
            }}
          >
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{
                color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
              }}
            >
              {direction === "forward" ? "Entering" : "Returning to"}
            </p>
            <h2
              className="text-4xl md:text-6xl font-semibold tracking-tight"
              style={{
                color: isDark ? "#fff" : "#111",
                fontFamily: "var(--font-instrument), Georgia, serif",
              }}
            >
              {pageLabel[targetHref]}
            </h2>
          </div>
        </div>
      )}
    </PageTransitionContext.Provider>
  );
}
