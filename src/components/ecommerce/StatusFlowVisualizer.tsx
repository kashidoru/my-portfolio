"use client";

import { useMemo, useState } from "react";

type BorrowStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "READY_FOR_PICKUP"
  | "PICKED_UP"
  | "BORROWED"
  | "DUE_SOON"
  | "DUE"
  | "OVERDUE"
  | "RETURN_REQUESTED"
  | "RETURNED"
  | "INSPECTING"
  | "DAMAGED"
  | "LOST"
  | "FINE_ASSESSED"
  | "FINE_PAID"
  | "CLOSED";

type Node = {
  id: BorrowStatus;
  label: string;
  x: number;
  y: number;
};

type Edge = {
  from: BorrowStatus;
  to: BorrowStatus;
};

class StatusFlowModel {
  public getNodes(): Node[] {
    return [
      { id: "DRAFT", label: "Draft", x: 20, y: 80 },
      { id: "SUBMITTED", label: "Submitted", x: 180, y: 80 },
      { id: "PENDING_APPROVAL", label: "Pending\nApproval", x: 360, y: 80 },
      { id: "APPROVED", label: "Approved", x: 540, y: 60 },
      { id: "REJECTED", label: "Rejected", x: 540, y: 135 },

      { id: "READY_FOR_PICKUP", label: "Ready for\nPickup", x: 720, y: 80 },
      { id: "PICKED_UP", label: "Picked Up", x: 900, y: 80 },
      { id: "BORROWED", label: "Borrowed", x: 1080, y: 80 },

      { id: "DUE_SOON", label: "Due Soon", x: 1080, y: 200 },
      { id: "DUE", label: "Due", x: 900, y: 200 },
      { id: "OVERDUE", label: "Overdue", x: 720, y: 200 },

      { id: "RETURN_REQUESTED", label: "Return\nRequested", x: 540, y: 240 },
      { id: "RETURNED", label: "Returned", x: 360, y: 240 },
      { id: "INSPECTING", label: "Inspecting", x: 180, y: 240 },

      { id: "DAMAGED", label: "Damaged", x: 20, y: 210 },
      { id: "LOST", label: "Lost", x: 20, y: 280 },
      { id: "FINE_ASSESSED", label: "Fine\nAssessed", x: 180, y: 320 },
      { id: "FINE_PAID", label: "Fine Paid", x: 360, y: 320 },
      { id: "CLOSED", label: "Closed", x: 540, y: 320 },
    ];
  }

  public getEdges(): Edge[] {
    return [
      { from: "DRAFT", to: "SUBMITTED" },
      { from: "SUBMITTED", to: "PENDING_APPROVAL" },
      { from: "PENDING_APPROVAL", to: "APPROVED" },
      { from: "PENDING_APPROVAL", to: "REJECTED" },
      { from: "REJECTED", to: "DRAFT" },

      { from: "APPROVED", to: "READY_FOR_PICKUP" },
      { from: "READY_FOR_PICKUP", to: "PICKED_UP" },
      { from: "PICKED_UP", to: "BORROWED" },

      { from: "BORROWED", to: "DUE_SOON" },
      { from: "DUE_SOON", to: "DUE" },
      { from: "DUE", to: "OVERDUE" },

      { from: "BORROWED", to: "RETURN_REQUESTED" },
      { from: "OVERDUE", to: "RETURN_REQUESTED" },
      { from: "RETURN_REQUESTED", to: "RETURNED" },
      { from: "RETURNED", to: "INSPECTING" },

      { from: "INSPECTING", to: "CLOSED" },
      { from: "INSPECTING", to: "DAMAGED" },
      { from: "INSPECTING", to: "LOST" },

      { from: "DAMAGED", to: "FINE_ASSESSED" },
      { from: "LOST", to: "FINE_ASSESSED" },
      { from: "FINE_ASSESSED", to: "FINE_PAID" },
      { from: "FINE_PAID", to: "CLOSED" },
    ];
  }

  public getAllowedNext(from: BorrowStatus): BorrowStatus[] {
    return this.getEdges()
      .filter((e) => e.from === from)
      .map((e) => e.to);
  }
}

function edgeKey(e: Edge) {
  return `${e.from}__${e.to}`;
}

export function StatusFlowVisualizer() {
  const model = useMemo(() => new StatusFlowModel(), []);
  const nodes = useMemo(() => model.getNodes(), [model]);
  const edges = useMemo(() => model.getEdges(), [model]);

  const [selected, setSelected] = useState<BorrowStatus>("SUBMITTED");

  const allowedNext = useMemo(
    () => new Set(model.getAllowedNext(selected)),
    [model, selected],
  );

  const highlightedEdgeKeys = useMemo(() => {
    const keys = new Set<string>();
    edges.forEach((e) => {
      if (e.from === selected) keys.add(edgeKey(e));
    });
    return keys;
  }, [edges, selected]);

  const bounds = useMemo(() => {
    const maxX = Math.max(...nodes.map((n) => n.x)) + 160;
    const maxY = Math.max(...nodes.map((n) => n.y)) + 120;
    return { w: maxX, h: maxY };
  }, [nodes]);

  const [containerWidth, setContainerWidth] = useState(0);

  const scale = useMemo(() => {
    if (!containerWidth) return 1;
    const padding = 32;
    const available = Math.max(0, containerWidth - padding);
    return Math.min(1, available / bounds.w);
  }, [bounds.w, containerWidth]);

  return (
    <div
      className="rounded-xl border"
      style={{
        borderColor: "rgba(231,239,233,0.12)",
        background: "rgba(231,239,233,0.03)",
      }}
    >
      <div
        className="px-5 py-4 border-b"
        style={{ borderColor: "rgba(231,239,233,0.12)" }}
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <div
              className="text-xs uppercase tracking-[0.22em] font-semibold"
              style={{ color: "rgba(167,243,208,0.92)" }}
            >
              Status Flow Visualizer
            </div>
            <div
              className="text-sm mt-2"
              style={{ color: "rgba(231,239,233,0.88)" }}
            >
              This is how I model order states before writing a single line of
              code.
            </div>
            <div
              className="text-xs mt-2"
              style={{ color: "rgba(231,239,233,0.65)" }}
            >
              Click a node to highlight valid transitions.
            </div>
          </div>

          <div className="text-right">
            <div
              className="text-[11px] uppercase tracking-[0.18em]"
              style={{ color: "rgba(231,239,233,0.6)" }}
            >
              Selected
            </div>
            <div className="text-sm font-semibold" style={{ color: "#a7f3d0" }}>
              {selected}
            </div>
          </div>
        </div>
      </div>

      <div
        className="p-4"
        style={{
          overflowX: "hidden",
          overflowY: "auto",
        }}
      >
        <div
          ref={(el) => {
            if (!el) return;
            const w = el.getBoundingClientRect().width;
            if (Number.isFinite(w) && w > 0) setContainerWidth(w);
          }}
          style={{
            width: "100%",
          }}
        >
          <svg
            width={bounds.w * scale}
            height={bounds.h * scale}
            viewBox={`0 0 ${bounds.w} ${bounds.h}`}
            role="img"
            aria-label="Borrow status flow diagram"
            style={{
              display: "block",
            }}
          >
            <defs>
              <marker
                id="arrow"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L10,3 L0,6 z" fill="rgba(231,239,233,0.35)" />
              </marker>
              <marker
                id="arrowActive"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <path d="M0,0 L10,3 L0,6 z" fill="rgba(16,185,129,0.9)" />
              </marker>
            </defs>

            {edges.map((e) => {
              const from = nodes.find((n) => n.id === e.from);
              const to = nodes.find((n) => n.id === e.to);
              if (!from || !to) return null;

              const x1 = from.x + 120;
              const y1 = from.y + 24;
              const x2 = to.x;
              const y2 = to.y + 24;
              const mx = (x1 + x2) / 2;
              const isActive = highlightedEdgeKeys.has(edgeKey(e));

              return (
                <path
                  key={edgeKey(e)}
                  d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={
                    isActive ? "rgba(16,185,129,0.9)" : "rgba(231,239,233,0.25)"
                  }
                  strokeWidth={isActive ? 2.2 : 1.5}
                  markerEnd={isActive ? "url(#arrowActive)" : "url(#arrow)"}
                />
              );
            })}

            {nodes.map((n) => {
              const isSelected = n.id === selected;
              const isAllowed = allowedNext.has(n.id);

              const fill = isSelected
                ? "rgba(16,185,129,0.22)"
                : isAllowed
                  ? "rgba(16,185,129,0.10)"
                  : "rgba(231,239,233,0.03)";

              const stroke = isSelected
                ? "rgba(16,185,129,0.95)"
                : isAllowed
                  ? "rgba(16,185,129,0.55)"
                  : "rgba(231,239,233,0.18)";

              const labelLines = n.label.split("\n");

              return (
                <g
                  key={n.id}
                  onClick={() => setSelected(n.id)}
                  style={{ cursor: "pointer" }}
                >
                  <rect
                    x={n.x}
                    y={n.y}
                    rx={10}
                    ry={10}
                    width={120}
                    height={52}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? 2 : 1.2}
                  />
                  <text
                    x={n.x + 60}
                    y={n.y + (labelLines.length === 1 ? 32 : 22)}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight={isSelected ? 700 : 600}
                    fill={
                      isSelected
                        ? "rgba(231,239,233,0.96)"
                        : "rgba(231,239,233,0.78)"
                    }
                    style={{ letterSpacing: "0.02em" }}
                  >
                    {labelLines.map((line, idx) => (
                      <tspan key={idx} x={n.x + 60} dy={idx === 0 ? 0 : 12}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
