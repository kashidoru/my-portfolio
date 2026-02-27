"use client";

import { motion } from "framer-motion";
import { 
  Accessibility, 
  WifiOff, 
  Shield,
  Keyboard,
  Printer,
  Eye,
  CheckCircle
} from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function AccessibilityStatement() {
  const features = [
    { icon: <Eye className="w-4 h-4" />, label: "WCAG 2.1 AA Compliant" },
    { icon: <Keyboard className="w-4 h-4" />, label: "Full Keyboard Navigation" },
    { icon: <WifiOff className="w-4 h-4" />, label: "Tested on Low Bandwidth" },
    { icon: <Shield className="w-4 h-4" />, label: "Supabase Secure Storage" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-lg border text-sm"
      style={{ 
        borderColor: "var(--color-text-muted)",
        backgroundColor: "var(--color-surface)",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <Accessibility className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
        <span className="font-medium">Accessibility & Trust</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {features.map((feature) => (
          <div key={feature.label} className="flex items-center gap-2 opacity-70">
            {feature.icon}
            <span className="text-xs">{feature.label}</span>
          </div>
        ))}
      </div>
      <p className="text-xs opacity-50 mt-3 pt-3 border-t" style={{ borderColor: "var(--color-text-muted)" }}>
        Supabase used for secure data storage with row-level security
      </p>
    </motion.div>
  );
}

export function ReadingModeToggle() {
  const { readingMode, setReadingMode } = useMode();

  return (
    <div className="flex items-center gap-3">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setReadingMode(!readingMode)}
        className="flex items-center gap-2 px-4 py-2 rounded-md border text-sm transition-all"
        style={{
          borderColor: readingMode ? "var(--color-primary)" : "var(--color-text-muted)",
          backgroundColor: readingMode ? "var(--color-primary)" : "transparent",
          color: readingMode ? "var(--color-bg)" : "var(--color-text)",
        }}
      >
        <Eye className="w-4 h-4" />
        {readingMode ? "Standard View" : "Reading Mode"}
      </motion.button>
      
      {readingMode && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs opacity-50"
        >
          Press <kbd className="px-1.5 py-0.5 rounded bg-neutral-200">R</kbd> to toggle
        </motion.span>
      )}
    </div>
  );
}

export function KeyboardShortcutsHelp() {
  const shortcuts = [
    { key: "R", action: "Toggle reading mode" },
    { key: "P", action: "Print portfolio" },
    { key: "1-4", action: "Switch mode (Brand/Adv/Corp/Public)" },
    { key: "?", action: "Show this help" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed bottom-4 left-4 z-50"
    >
      <div 
        className="p-3 rounded-lg border shadow-lg text-xs"
        style={{ 
          backgroundColor: "var(--color-bg)",
          borderColor: "var(--color-text-muted)",
        }}
      >
        <div className="flex items-center gap-2 mb-2 opacity-60">
          <Keyboard className="w-3 h-3" />
          <span>Keyboard Shortcuts</span>
        </div>
        <div className="space-y-1">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.key} className="flex items-center gap-2">
              <kbd className="px-1.5 py-0.5 rounded border font-mono text-xs min-w-[20px] text-center"
                style={{ borderColor: "var(--color-text-muted)" }}
              >
                {shortcut.key}
              </kbd>
              <span className="opacity-70">{shortcut.action}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Print-friendly styles component
export function PrintStyles() {
  return (
    <style jsx global>{`
      @media print {
        /* Hide interactive elements */
        nav, 
        .mode-switcher,
        button,
        .keyboard-shortcuts,
        .fixed {
          display: none !important;
        }
        
        /* Reset background colors */
        body {
          background: white !important;
          color: black !important;
        }
        
        /* Ensure links show URLs */
        a[href]::after {
          content: " (" attr(href) ")";
          font-size: 0.8em;
          opacity: 0.7;
        }
        
        /* Page breaks */
        section {
          page-break-inside: avoid;
        }
        
        /* Remove shadows and borders */
        * {
          box-shadow: none !important;
          border-color: #ddd !important;
        }
      }
    `}</style>
  );
}
