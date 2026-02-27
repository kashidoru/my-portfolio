"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Mode, LayoutVariant, ModeConfig } from "@/types";
import { modeConfigs } from "@/data/modeConfig";

interface ModeContextType {
  mode: Mode;
  setMode: (m: Mode) => void;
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

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setModeState] = useState<Mode>(DEFAULT_MODE);
  const [previousMode, setPreviousMode] = useState<Mode | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [showMetrics, setShowMetrics] = useState(false);

  // Read reading mode from URL ?readingMode=true instead of localStorage
  const [readingMode, setReadingModeState] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("readingMode") === "true";
    }
    return false;
  });

  useEffect(() => {
    setIsClient(true);
    const stored = localStorage.getItem(STORAGE_KEY) as Mode | null;
    if (
      stored &&
      ["brand", "advertising", "corporate", "public"].includes(stored)
    ) {
      setModeState(stored);
    }
    // Reset toggles when mode changes
    setShowMetrics(false);
    // Don't reset readingMode - it persists via URL
  }, []);

  // Sync URL param to state when URL changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlReadingMode = params.get("readingMode") === "true";
    if (urlReadingMode !== readingMode) {
      setReadingModeState(urlReadingMode);
    }
  }, [searchParams]);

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
      }
    },
    [mode],
  );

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
        const modes: Mode[] = ["brand", "advertising", "corporate", "public"];
        setMode(modes[parseInt(e.key) - 1]);
      }

      // Reading mode toggle (R) - only in Public mode
      if ((e.key === "r" || e.key === "R") && mode === "public") {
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
