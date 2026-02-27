"use client";

export function KeyboardShortcutsHelp() {
  const shortcuts = [
    { key: "R", action: "Toggle reading mode (disabled when typing)" },
    { key: "P", action: "Print this page" },
    { key: "?", action: "Show / hide this help panel" },
    { key: "1-4", action: "Switch design modes (disabled in input focus)" },
  ];

  return (
    <div className="mt-12 p-6 border border-[#e5e5e5] bg-[#fafafa]">
      <h3 
        className="text-xs font-bold uppercase tracking-wide mb-4"
        style={{ color: "#111", fontFamily: "var(--font-atkinson)" }}
      >
        Keyboard Shortcuts
      </h3>
      <div className="space-y-3">
        {shortcuts.map((shortcut) => (
          <div key={shortcut.key} className="flex items-center gap-4">
            <kbd 
              className="px-2 py-1 text-xs font-mono border rounded"
              style={{ 
                borderColor: "#ddd", 
                backgroundColor: "#fff",
                color: "#444",
                fontFamily: "var(--font-atkinson)"
              }}
            >
              {shortcut.key}
            </kbd>
            <span 
              className="text-xs"
              style={{ color: "#444", fontFamily: "var(--font-atkinson)" }}
            >
              {shortcut.action}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
