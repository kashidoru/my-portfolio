"use client";

import { ReactNode } from "react";

interface ArtifactModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}

export function ArtifactModal({
  open,
  title,
  subtitle,
  onClose,
  children,
}: ArtifactModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.55)" }}
      />

      <div
        className="relative w-[min(980px,calc(100vw-32px))] max-h-[calc(100vh-32px)] rounded-xl border overflow-hidden"
        style={{
          borderColor: "rgba(231,239,233,0.12)",
          background: "#0b0f0d",
          boxShadow: "0 24px 80px rgba(0,0,0,0.55)",
        }}
      >
        <div
          className="px-5 py-4 border-b flex items-start justify-between gap-4"
          style={{ borderColor: "rgba(231,239,233,0.12)" }}
        >
          <div>
            <div
              className="text-xs uppercase tracking-[0.22em] font-semibold"
              style={{ color: "rgba(167,243,208,0.92)" }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                className="text-xs mt-2"
                style={{ color: "rgba(231,239,233,0.65)", lineHeight: 1.5 }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>

          <button
            onClick={onClose}
            className="h-9 px-3 rounded-md border text-xs font-semibold"
            style={{
              borderColor: "rgba(231,239,233,0.18)",
              background: "rgba(231,239,233,0.04)",
              color: "rgba(231,239,233,0.85)",
            }}
          >
            Close
          </button>
        </div>

        <div className="p-4 overflow-auto max-h-[calc(100vh-120px)]">
          {children}
        </div>
      </div>
    </div>
  );
}
