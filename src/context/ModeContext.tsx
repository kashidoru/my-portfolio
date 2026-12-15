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
import { navigationTransitionService } from "@/services/NavigationTransitionService";

interface ModeContextType {
  mode: Mode;
  setMode: (m: Mode) => void;
  setModeWithTransition: (
    m: Mode,
    options?: { forceNavigate?: boolean },
  ) => Promise<void>;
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

function resolveModePath(targetMode: Mode): string {
  return targetMode === "corporate" ? "/systems/corporate" : "/systems";
}

function buildNextUrl(nextPath: string): string {
  if (typeof window === "undefined") return nextPath;
  const params = new URLSearchParams(window.location.search);
  const readingModeParam = params.get("readingMode");
  return readingModeParam
    ? `${nextPath}?readingMode=${encodeURIComponent(readingModeParam)}`
    : nextPath;
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [mode, setModeState] = useState<Mode>(DEFAULT_MODE);
  const [previousMode, setPreviousMode] = useState<Mode | null>(null);
  const [showMetrics, setShowMetrics] = useState(false);

  const [readingMode, setReadingModeState] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("readingMode") === "true";
    }
    return false;
  });

  const applyModeState = useCallback(
    (newMode: Mode) => {
      setPreviousMode(mode);
      setModeState(newMode);
      setShowMetrics(false);

      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, newMode);
        document.documentElement.setAttribute("data-mode", newMode);
      }
    },
    [mode],
  );

  const setMode = useCallback(
    (newMode: Mode) => {
      applyModeState(newMode);

      if (typeof window !== "undefined") {
        const nextPath = resolveModePath(newMode);
        if (window.location.pathname !== nextPath) {
          router.push(buildNextUrl(nextPath), { scroll: false });
        }
      }
    },
    [applyModeState, router],
  );

  const setModeWithTransition = useCallback(
    async (newMode: Mode, options?: { forceNavigate?: boolean }) => {
      if (typeof window === "undefined") {
        setMode(newMode);
        return;
      }

      const currentPathname = window.location.pathname;
      const nextPath = resolveModePath(newMode);
      const needsNavigation =
        options?.forceNavigate === true || currentPathname !== nextPath;

      if (!needsNavigation && mode === newMode) {
        return;
      }

      const nextUrl = buildNextUrl(nextPath);

      await navigationTransitionService.runTransition({
        targetMode: newMode,
        targetPath: nextPath,
        onApplyState: () => applyModeState(newMode),
        onNavigate: needsNavigation
          ? () => {
              router.push(nextUrl, { scroll: true });
            }
          : undefined,
      });
    },
    [applyModeState, mode, router, setMode],
  );

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Mode | null;
    if (
      stored &&
      ["public", "brand", "advertising", "corporate", "ecommerce"].includes(
        stored,
      )
    ) {
      document.documentElement.setAttribute("data-mode", stored);
      const frame = window.requestAnimationFrame(() => {
        setModeState(stored);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    document.documentElement.setAttribute("data-mode", DEFAULT_MODE);
  }, []);

  const setReadingMode = useCallback(
    (enabled: boolean) => {
      setReadingModeState(enabled);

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (typeof window === "undefined") return;
      if (!window.location.pathname.startsWith("/systems")) return;

      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === "INPUT" ||
        activeElement?.tagName === "TEXTAREA" ||
        activeElement?.getAttribute("contenteditable") === "true";

      if (isInputFocused) return;

      if (e.key >= "1" && e.key <= "4") {
        e.preventDefault();
        const modes: Mode[] = [
          "brand",
          "advertising",
          "corporate",
          "ecommerce",
        ];
        void setModeWithTransition(modes[parseInt(e.key, 10) - 1]);
      }

      if ((e.key === "r" || e.key === "R") && mode === "ecommerce") {
        e.preventDefault();
        setReadingMode(!readingMode);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mode, readingMode, setModeWithTransition, setReadingMode]);

  const config = modeConfigs[mode];
  const layout = config.layout;

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        setModeWithTransition,
        layout,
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
  if (!context) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
