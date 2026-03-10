"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { Mode, LayoutVariant, ModeConfig } from "@/types";
import { modeConfigs } from "@/data/modeConfig";

type BridgeType =
  | "horizontal_slash"
  | "vertical_curtain"
  | "horizontal_wipe"
  | "radial_bloom";

interface ModeTransitionProfile {
  ghost: {
    exitDurationMs: number;
    exitTimingFunction: string;
    exitTransform: string;
    staggerMs: number;
  };
  content: {
    fadeOutDurationMs: number;
    fadeOutToBg: string;
    fadeOutTimingFunction: string;
  };
  bridge: {
    type: BridgeType;
    color: string;
    durationMs: number;
    timingFunction: string;
  };
  entry: {
    transformFrom: string;
    durationMs: number;
    timingFunction: string;
    opacityOnly?: boolean;
  };
  totalBudgetMs: number;
}

function getModeTransitionProfile(
  fromMode: Mode,
  toMode: Mode,
): ModeTransitionProfile | null {
  if (!fromMode || !toMode) return null;

  if (fromMode === "advertising") {
    return {
      ghost: {
        exitDurationMs: 160,
        exitTimingFunction: "cubic-bezier(0.4,0,1,1)",
        exitTransform: "translateY(-40px)",
        staggerMs: 15,
      },
      content: {
        fadeOutDurationMs: 120,
        fadeOutToBg: "#080807",
        fadeOutTimingFunction: "linear",
      },
      bridge: {
        type: "horizontal_slash",
        color: "#e8450a",
        durationMs: 120,
        timingFunction: "linear",
      },
      entry: {
        transformFrom: "translateY(16px)",
        durationMs: 160,
        timingFunction: "cubic-bezier(0.2,0,0,1)",
      },
      totalBudgetMs: 380,
    };
  }

  if (fromMode === "brand") {
    return {
      ghost: {
        exitDurationMs: 300,
        exitTimingFunction: "cubic-bezier(0.4,0,0.2,1)",
        exitTransform: "translateX(-60px)",
        staggerMs: 28,
      },
      content: {
        fadeOutDurationMs: 220,
        fadeOutToBg: "#f9f8f6",
        fadeOutTimingFunction: "ease",
      },
      bridge: {
        type: "vertical_curtain",
        color: "#b85c2a",
        durationMs: 240,
        timingFunction: "ease",
      },
      entry: {
        transformFrom: "translateY(8px)",
        durationMs: 280,
        timingFunction: "ease",
      },
      totalBudgetMs: 700,
    };
  }

  if (fromMode === "corporate") {
    return {
      ghost: {
        exitDurationMs: 200,
        exitTimingFunction: "linear",
        exitTransform: "translateX(-50px)",
        staggerMs: 20,
      },
      content: {
        fadeOutDurationMs: 180,
        fadeOutToBg: "#ffffff",
        fadeOutTimingFunction: "linear",
      },
      bridge: {
        type: "horizontal_wipe",
        color: "#2563eb",
        durationMs: 180,
        timingFunction: "linear",
      },
      entry: {
        transformFrom: "none",
        durationMs: 160,
        timingFunction: "linear",
        opacityOnly: true,
      },
      totalBudgetMs: 500,
    };
  }

  if (fromMode === "ecommerce") {
    return {
      ghost: {
        exitDurationMs: 200,
        exitTimingFunction: "ease-out",
        exitTransform: "scale(0.95)",
        staggerMs: 22,
      },
      content: {
        fadeOutDurationMs: 200,
        fadeOutToBg: "#ffffff",
        fadeOutTimingFunction: "ease",
      },
      bridge: {
        type: "radial_bloom",
        color: "#f8fafc",
        durationMs: 200,
        timingFunction: "ease",
      },
      entry: {
        transformFrom: "scale(0.98)",
        durationMs: 240,
        timingFunction: "ease",
      },
      totalBudgetMs: 560,
    };
  }

  return null;
}

interface ModeContextType {
  mode: Mode;
  setMode: (m: Mode) => void;
  setModeWithTransition: (m: Mode) => void;
  layout: LayoutVariant;
  config: ModeConfig;
  previousMode: Mode | null;
  showMetrics: boolean;
  setShowMetrics: (show: boolean) => void;
  readingMode: boolean;
  setReadingMode: (enabled: boolean) => void;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio-mode";
const DEFAULT_MODE: Mode = "brand";

const MODE_OVERLAY_ID = "mode-switch-overlay";

function getModeSwitchOverlay(): HTMLDivElement {
  let el = document.getElementById(MODE_OVERLAY_ID) as HTMLDivElement | null;
  if (!el) {
    el = document.createElement("div");
    el.id = MODE_OVERLAY_ID;
    el.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      background: #ffffff;
      transition: opacity 220ms ease;
    `;
    document.body.appendChild(el);
  }
  return el;
}

function getModeBg(mode: Mode): string {
  if (mode === "corporate") return "#f1f5f9";
  if (mode === "advertising") return "#080807";
  if (mode === "ecommerce") return "#ffffff";
  return "#f9f8f6";
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function computeTotalMs(profile: ModeTransitionProfile): number {
  const ghostMs = profile.ghost.exitDurationMs + profile.ghost.staggerMs * 3; // approx; capped by UI count
  return Math.max(
    ghostMs +
      profile.content.fadeOutDurationMs +
      profile.bridge.durationMs +
      profile.entry.durationMs,
    profile.totalBudgetMs,
  );
}

function applyBridgeOverlayStart(
  overlay: HTMLDivElement,
  profile: ModeTransitionProfile,
) {
  overlay.style.background = profile.bridge.color;
  overlay.style.opacity = "1";
  overlay.style.transition = "none";
  overlay.style.transform = "none";
  overlay.style.transformOrigin = "center";
  overlay.style.clipPath = "none";

  if (profile.bridge.type === "horizontal_slash") {
    overlay.style.transform = "scaleX(0)";
    overlay.style.transformOrigin = "left center";
    return;
  }

  if (profile.bridge.type === "horizontal_wipe") {
    overlay.style.transform = "scaleX(0)";
    overlay.style.transformOrigin = "left center";
    return;
  }

  if (profile.bridge.type === "vertical_curtain") {
    overlay.style.transform = "scaleY(0)";
    overlay.style.transformOrigin = "center top";
    return;
  }

  if (profile.bridge.type === "radial_bloom") {
    overlay.style.background = profile.bridge.color;
    overlay.style.clipPath = "circle(0% at 50% 50%)";
    return;
  }
}

function animateBridgeOverlayIn(
  overlay: HTMLDivElement,
  profile: ModeTransitionProfile,
) {
  void overlay.offsetHeight;
  if (profile.bridge.type === "radial_bloom") {
    overlay.style.transition = `clip-path ${profile.bridge.durationMs}ms ${profile.bridge.timingFunction}`;
    overlay.style.clipPath = "circle(140% at 50% 50%)";
    return;
  }

  overlay.style.transition = `transform ${profile.bridge.durationMs}ms ${profile.bridge.timingFunction}`;
  overlay.style.transform =
    profile.bridge.type === "vertical_curtain" ? "scaleY(1)" : "scaleX(1)";
}

function animateBridgeOverlayOut(
  overlay: HTMLDivElement,
  profile: ModeTransitionProfile,
) {
  if (profile.bridge.type === "radial_bloom") {
    overlay.style.transition = `clip-path 160ms ${profile.bridge.timingFunction}`;
    overlay.style.clipPath = "circle(0% at 50% 50%)";
    return;
  }

  overlay.style.transformOrigin =
    profile.bridge.type === "vertical_curtain"
      ? "center bottom"
      : "right center";
  overlay.style.transition = `transform 160ms ${profile.bridge.timingFunction}`;
  overlay.style.transform =
    profile.bridge.type === "vertical_curtain" ? "scaleY(0)" : "scaleX(0)";
}

async function runCrossfadeFallback(
  fromMode: Mode,
  toMode: Mode,
  applyMode: () => Promise<void>,
) {
  const overlay = getModeSwitchOverlay();
  overlay.style.background = getModeBg(fromMode);
  overlay.style.opacity = "0";
  overlay.style.transition = "opacity 120ms ease";
  const mainContent = document.getElementById("main-content");
  if (mainContent) {
    mainContent.style.transition = "opacity 160ms ease";
    mainContent.style.opacity = "0";
  }
  await wait(170);
  await applyMode();
  if (mainContent) {
    mainContent.style.opacity = "1";
  }
  await wait(180);
  overlay.style.transition = "none";
  overlay.style.opacity = "0";
  if (mainContent) {
    mainContent.style.transition = "";
    mainContent.style.opacity = "";
    mainContent.style.transform = "";
  }
}

function waitForPathname(targetPath: string, timeoutMs: number) {
  return new Promise<void>((resolve) => {
    const start = Date.now();
    const tick = () => {
      if (window.location.pathname === targetPath) {
        resolve();
        return;
      }
      if (Date.now() - start >= timeoutMs) {
        resolve();
        return;
      }
      window.requestAnimationFrame(tick);
    };
    tick();
  });
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [mode, setModeState] = useState<Mode>(DEFAULT_MODE);
  const [previousMode, setPreviousMode] = useState<Mode | null>(null);
  const [showMetrics, setShowMetrics] = useState(false);

  // Read reading mode from URL ?readingMode=true instead of localStorage
  const [readingMode, setReadingModeState] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("readingMode") === "true";
    }
    return false;
  });

  const setMode = useCallback(
    (newMode: Mode) => {
      setPreviousMode(mode);
      setModeState(newMode);
      // Reset toggles on mode change
      setShowMetrics(false);
      // Don't reset readingMode - it persists via URL
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, newMode);
        document.documentElement.setAttribute("data-mode", newMode);

        const params = new URLSearchParams(window.location.search);
        const readingModeParam = params.get("readingMode");

        const nextPath =
          newMode === "corporate" ? "/systems/corporate" : "/systems";
        const nextUrl = readingModeParam
          ? `${nextPath}?readingMode=${encodeURIComponent(readingModeParam)}`
          : nextPath;

        if (window.location.pathname !== nextPath) {
          router.replace(nextUrl, { scroll: false });
        }
      }
    },
    [mode, router],
  );

  const setModeWithTransition = useCallback(
    async (newMode: Mode) => {
      if (typeof window === "undefined") {
        setMode(newMode);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const readingModeParam = params.get("readingMode");

      const currentPath =
        mode === "corporate" ? "/systems/corporate" : "/systems";
      const nextPath =
        newMode === "corporate" ? "/systems/corporate" : "/systems";
      const nextUrl = readingModeParam
        ? `${nextPath}?readingMode=${encodeURIComponent(readingModeParam)}`
        : nextPath;

      const isSamePath = currentPath === nextPath;

      // If same mode, do nothing
      if (mode === newMode) return;

      // If same path (e.g., Brand -> Advertising both use /systems),
      // we still want to run the transition animation
      if (isSamePath && window.location.pathname === nextPath) {
        // Run transition animation even though path doesn't change
        // This handles Brand <-> Advertising <-> E-commerce switches
      } else if (window.location.pathname === nextPath) {
        // Different paths but URL already matches destination
        setMode(newMode);
        return;
      }

      // Get or create transition overlay and ghost container
      let overlay = document.getElementById(
        "tx-overlay",
      ) as HTMLDivElement | null;
      let ghostContainer = document.getElementById(
        "tx-ghost",
      ) as HTMLDivElement | null;

      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "tx-overlay";
        overlay.style.cssText = `
          position: fixed; inset: 0; z-index: 9000;
          pointer-events: none; opacity: 0; transform: scaleX(0);
          transform-origin: left center; transition: none;
        `;
        document.body.appendChild(overlay);
      }

      if (!ghostContainer) {
        ghostContainer = document.createElement("div");
        ghostContainer.id = "tx-ghost";
        ghostContainer.style.cssText = `
          position: fixed; inset: 0; z-index: 8500;
          pointer-events: none; overflow: hidden;
        `;
        document.body.appendChild(ghostContainer);
      }

      const fromMode = mode;
      const toMode = newMode;
      const profile = getModeTransitionProfile(fromMode, toMode);
      if (!profile) {
        await runCrossfadeFallback(fromMode, toMode, async () => {
          setPreviousMode(mode);
          setModeState(newMode);
          setShowMetrics(false);
          localStorage.setItem(STORAGE_KEY, newMode);
          document.documentElement.setAttribute("data-mode", newMode);
          if (!isSamePath) {
            router.replace(nextUrl, { scroll: false });
            await waitForPathname(nextPath, 800);
          } else {
            await wait(50);
          }
        });
        return;
      }

      // Capture all mode button positions before anything changes
      const allModeBtns = document.querySelectorAll("[data-mode-btn]");
      const btnRects: { rect: DOMRect; text: string; el: Element }[] = [];
      allModeBtns.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          btnRects.push({
            rect,
            text: (btn as HTMLElement).textContent?.trim() || "",
            el: btn,
          });
        }
      });

      // STEP 1: Create ghost items at captured positions
      ghostContainer.innerHTML = "";
      const ghosts: HTMLDivElement[] = [];
      btnRects.forEach(({ rect, text }, i) => {
        const ghost = document.createElement("div");
        ghost.className = "ghost-item";
        ghost.textContent = text;
        ghost.style.cssText = `
          position: absolute;
          left: ${rect.left}px;
          top: ${rect.top}px;
          width: ${rect.width}px;
          height: ${rect.height}px;
          color: ${profile.bridge.color};
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(4px);
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          white-space: nowrap;
          opacity: 1;
          transition: transform ${profile.ghost.exitDurationMs}ms ${profile.ghost.exitTimingFunction},
                      opacity ${Math.min(profile.ghost.exitDurationMs, 200)}ms ${profile.ghost.exitTimingFunction};
          transition-delay: ${i * profile.ghost.staggerMs}ms;
        `;
        ghostContainer?.appendChild(ghost);
        ghosts.push(ghost);
      });

      // Force reflow
      void ghostContainer?.offsetHeight;

      // STEP 2: Animate ghosts exiting
      ghosts.forEach((g) => {
        g.style.transform = profile.ghost.exitTransform;
        g.style.opacity = "0";
      });

      // Fade current content
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        mainContent.style.transition = `opacity ${profile.content.fadeOutDurationMs}ms ${profile.content.fadeOutTimingFunction}`;
        mainContent.style.opacity = "0";
      }

      // Set fade-to background to match mode identity
      overlay.style.background = profile.content.fadeOutToBg;
      overlay.style.opacity = "1";
      overlay.style.transition = `opacity ${profile.content.fadeOutDurationMs}ms ${profile.content.fadeOutTimingFunction}`;
      overlay.style.transform = "none";
      overlay.style.clipPath = "none";

      await wait(
        Math.max(
          profile.content.fadeOutDurationMs,
          profile.ghost.exitDurationMs,
        ) +
          profile.ghost.staggerMs * 2,
      );

      // STEP 3: Bridge animation
      applyBridgeOverlayStart(overlay, profile);
      animateBridgeOverlayIn(overlay, profile);

      await wait(profile.bridge.durationMs + 10); // Wait for bridge to cover

      // STEP 4: Update state and navigate while covered
      setPreviousMode(mode);
      setModeState(newMode);
      setShowMetrics(false);
      localStorage.setItem(STORAGE_KEY, newMode);
      document.documentElement.setAttribute("data-mode", newMode);

      // Only navigate if path is different
      if (!isSamePath) {
        router.replace(nextUrl, { scroll: false });
        await waitForPathname(nextPath, 800);
      } else {
        await wait(50);
      }

      // STEP 5: Wipe exits to right
      animateBridgeOverlayOut(overlay, profile);

      // Fade new content in
      if (mainContent) {
        mainContent.style.transition = `opacity ${profile.entry.durationMs}ms ${profile.entry.timingFunction}, transform ${profile.entry.durationMs}ms ${profile.entry.timingFunction}`;
        mainContent.style.transform = profile.entry.opacityOnly
          ? "none"
          : profile.entry.transformFrom;
        mainContent.style.opacity = "0";
        void mainContent.offsetHeight;
        mainContent.style.opacity = "1";
        mainContent.style.transform = "none";
      }

      await wait(Math.max(profile.entry.durationMs, 180));

      // STEP 6: Clear ghosts
      ghostContainer.innerHTML = "";

      // Cleanup
      overlay.style.transition = "none";
      overlay.style.opacity = "0";
      overlay.style.transform = "scaleX(0)";
      overlay.style.clipPath = "none";
      if (mainContent) {
        mainContent.style.transition = "";
        mainContent.style.opacity = "";
        mainContent.style.transform = "";
      }

      await wait(Math.min(300, Math.max(0, computeTotalMs(profile) - 200)));
    },
    [mode, router, setModeState, setPreviousMode, setShowMetrics, setMode],
  );

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Mode | null;
    if (
      stored &&
      ["public", "brand", "advertising", "corporate", "ecommerce"].includes(
        stored,
      )
    ) {
      setModeState(stored);
      document.documentElement.setAttribute("data-mode", stored);
    } else {
      document.documentElement.setAttribute("data-mode", DEFAULT_MODE);
    }
  }, []);

  // Update reading mode via URL param
  const setReadingMode = useCallback(
    (enabled: boolean) => {
      setReadingModeState(enabled);

      // Update URL without reload
      const params = new URLSearchParams(window.location.search);
      if (enabled) {
        params.set("readingMode", "true");
      } else {
        params.delete("readingMode");
      }

      const newUrl = params.toString()
        ? `${window.location.pathname}?${params.toString()}`
        : window.location.pathname;

      router.replace(newUrl, { scroll: false });
    },
    [router],
  );

  // Keyboard shortcut guard - disable shortcuts when typing in inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Guard: disable shortcuts when input/textarea has focus
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === "INPUT" ||
        activeElement?.tagName === "TEXTAREA" ||
        activeElement?.getAttribute("contenteditable") === "true";

      if (isInputFocused) return;

      // Mode switching shortcuts (1-4)
      if (e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        const modes: Mode[] = [
          "brand",
          "advertising",
          "corporate",
          "ecommerce",
        ];
        setModeWithTransition(modes[parseInt(e.key) - 1]);
      }

      // Reading mode toggle (R)
      if ((e.key === "r" || e.key === "R") && mode === "ecommerce") {
        e.preventDefault();
        setReadingMode(!readingMode);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, readingMode, setMode, setReadingMode]);

  const config = modeConfigs[mode];

  // Always provide context, even during SSR
  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        setModeWithTransition,
        layout: config.layout,
        config,
        previousMode,
        showMetrics,
        setShowMetrics,
        readingMode,
        setReadingMode,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (context === undefined) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
