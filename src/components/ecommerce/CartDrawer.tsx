"use client";

import { ReactNode } from "react";

export type CartItem = {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  qty: number;
};

interface CartDrawerProps {
  open: boolean;
  title?: string;
  items: CartItem[];
  onClose: () => void;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  footer?: ReactNode;
}

function DrawerShell({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100">
      <button
        aria-label="Close cart"
        onClick={onClose}
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.55)" }}
      />

      <div
        className="absolute right-0 top-0 h-full w-[min(420px,calc(100vw-32px))] border-l"
        style={{
          borderColor: "rgba(231,239,233,0.12)",
          background: "#0b0f0d",
          boxShadow: "-24px 0 80px rgba(0,0,0,0.45)",
        }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: "rgba(231,239,233,0.12)" }}
        >
          <div>
            <div
              className="text-xs uppercase tracking-[0.22em] font-semibold"
              style={{ color: "rgba(167,243,208,0.92)" }}
            >
              {title}
            </div>
            <div className="text-xs mt-1" style={{ color: "rgba(231,239,233,0.55)" }}>
              Review items, edit quantities, or checkout
            </div>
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

        <div className="p-5 overflow-auto" style={{ height: "calc(100vh - 160px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({
  open,
  title = "Cart",
  items,
  onClose,
  onInc,
  onDec,
  onRemove,
  footer,
}: CartDrawerProps) {
  const empty = items.length === 0;

  return (
    <DrawerShell open={open} title={title} onClose={onClose}>
      {empty ? (
        <div
          className="rounded-lg border p-4"
          style={{
            borderColor: "rgba(231,239,233,0.12)",
            background: "rgba(231,239,233,0.03)",
            color: "rgba(231,239,233,0.70)",
            fontSize: "13px",
            lineHeight: 1.6,
          }}
        >
          Your cart is empty.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border p-4"
              style={{
                borderColor: "rgba(231,239,233,0.12)",
                background: "rgba(231,239,233,0.02)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "rgba(231,239,233,0.92)" }}
                  >
                    {item.title}
                  </div>
                  <div className="text-xs mt-1" style={{ color: "rgba(231,239,233,0.60)" }}>
                    {item.subtitle}
                  </div>
                  <div className="text-xs mt-2" style={{ color: "rgba(231,239,233,0.70)" }}>
                    {item.priceLabel}
                  </div>
                </div>

                <button
                  onClick={() => onRemove(item.id)}
                  className="h-9 px-3 rounded-md border text-xs font-semibold"
                  style={{
                    borderColor: "rgba(231,239,233,0.18)",
                    background: "rgba(231,239,233,0.04)",
                    color: "rgba(231,239,233,0.78)",
                  }}
                >
                  Remove
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div
                  className="inline-flex items-center rounded-md border overflow-hidden"
                  style={{ borderColor: "rgba(231,239,233,0.14)" }}
                >
                  <button
                    onClick={() => onDec(item.id)}
                    className="h-9 w-10 text-sm font-black"
                    style={{
                      background: "rgba(231,239,233,0.04)",
                      color: "rgba(231,239,233,0.85)",
                    }}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <div
                    className="h-9 w-12 flex items-center justify-center text-sm"
                    style={{ color: "rgba(231,239,233,0.85)" }}
                  >
                    {item.qty}
                  </div>
                  <button
                    onClick={() => onInc(item.id)}
                    className="h-9 w-10 text-sm font-black"
                    style={{
                      background: "rgba(231,239,233,0.04)",
                      color: "rgba(231,239,233,0.85)",
                    }}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="text-xs" style={{ color: "rgba(231,239,233,0.60)" }}>
                  Qty updates instantly
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4">{footer}</div>
    </DrawerShell>
  );
}
