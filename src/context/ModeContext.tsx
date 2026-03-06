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

      // Mode color configs
      const modeColors: Record<Mode, string> = {
        advertising: "#e8450a",
        brand: "#b85c2a",
        corporate: "#2563eb",
        ecommerce: "#111111",
        public: "#f9f8f6",
      };

      // Determine nav positions for ghost animation
      const fromMode = mode;
      const toMode = newMode;
      const fromNavPos = fromMode === "brand" ? "left" : "top";
      const toNavPos = toMode === "brand" ? "left" : "top";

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
          color: ${modeColors[fromMode]};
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
          transition: transform 260ms cubic-bezier(0.4, 0, 0.1, 1),
                      opacity 200ms ease;
          transition-delay: ${i * 22}ms;
        `;
        ghostContainer?.appendChild(ghost);
        ghosts.push(ghost);
      });

      // Force reflow
      ghostContainer?.offsetHeight;

      // STEP 2: Animate ghosts exiting
      const exitVector =
        toNavPos === "left" || toMode === "brand"
          ? "translateX(-80px)"
          : fromNavPos === "left"
            ? "translateY(-40px)"
            : "translateY(-28px)";

      ghosts.forEach((g) => {
        g.style.transform = exitVector;
        g.style.opacity = "0";
      });

      // Fade current content
      const mainContent = document.getElementById("main-content");
      if (mainContent) {
        mainContent.style.transition = "opacity 180ms ease";
        mainContent.style.opacity = "0";
      }

      await wait(210);

      // STEP 3: Directional wipe enters from left
      overlay.style.background = modeColors[toMode];
      overlay.style.transform = "scaleX(0)";
      overlay.style.transformOrigin = "left center";
      overlay.style.opacity = "1";
      overlay.style.transition = "none";
      overlay.offsetHeight; // reflow
      overlay.style.transition = "transform 180ms cubic-bezier(0.4, 0, 0.2, 1)";
      overlay.style.transform = "scaleX(1)";

      await wait(190); // Wait for wipe to cover

      // STEP 4: Update state and navigate while covered
      setPreviousMode(mode);
      setModeState(newMode);
      setShowMetrics(false);
      localStorage.setItem(STORAGE_KEY, newMode);
      document.documentElement.setAttribute("data-mode", newMode);

      // Only navigate if path is different
      if (!isSamePath) {
        router.replace(nextUrl, { scroll: false });
        // Wait for route to change
        await waitForPathname(nextPath, 800);
      } else {
        // Same path - just wait briefly for React to update the UI
        await wait(50);
      }

      // STEP 5: Wipe exits to right
      overlay.style.transformOrigin = "right center";
      overlay.style.transition = "transform 160ms cubic-bezier(0.4, 0, 0.1, 1)";
      overlay.style.transform = "scaleX(0)";

      // Fade new content in
      if (mainContent) {
        mainContent.style.opacity = "1";
        mainContent.style.transform = "none";
      }

      await wait(180);

      // STEP 6: Clear ghosts
      ghostContainer.innerHTML = "";

      // Cleanup
      overlay.style.transition = "none";
      overlay.style.opacity = "0";
      overlay.style.transform = "scaleX(0)";
      if (mainContent) {
        mainContent.style.transition = "";
        mainContent.style.opacity = "";
        mainContent.style.transform = "";
      }

      await wait(300);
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
