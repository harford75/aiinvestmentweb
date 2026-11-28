"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { buildAdjacency, CENTER_ID, type GraphEdge, type GraphNode } from "@/lib/graph";

interface WebGraphProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** Increment to re-fit the whole web in view. */
  fitNonce: number;
  /** Node id to pan/zoom to; changes when the user jumps to a node. */
  focus: { id: string; nonce: number } | null;
  /** Theme highlight: when set, nodes outside the set are dimmed. */
  highlightIds: Set<string> | null;
}

interface View {
  x: number;
  y: number;
  k: number;
}

function splitLabel(label: string): string[] {
  if (label.length <= 16) return [label];
  const words = label.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > 16 && current) {
      lines.push(current.trim());
      current = w;
    } else {
      current = current + " " + w;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines.slice(0, 3);
}

export default function WebGraph({
  nodes,
  edges,
  selectedId,
  onSelect,
  fitNonce,
  focus,
  highlightIds,
}: WebGraphProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gRef = useRef<SVGGElement | null>(null);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 0.6 });
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);
  const [smooth, setSmooth] = useState(false);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  /** All fingers/cursors currently down, by pointerId, in SVG-local coords. */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  /** Snapshot of the gesture in progress, taken when fingers land or lift. */
  const gesture = useRef<
    | { mode: "pan"; startX: number; startY: number; view: View }
    | { mode: "pinch"; d0: number; midX: number; midY: number; view: View }
    | null
  >(null);
  /** Whether the current gesture started on empty background (for deselect). */
  const downOnBackground = useRef(false);
  /** Node the current gesture started on, if any — selection happens on
   *  pointer-up because capturing the pointer to the SVG (needed for
   *  reliable dragging) retargets the click event away from the node. */
  const downNodeId = useRef<string | null>(null);
  /** Distance of the most recent drag, kept after pointer-up so the click
   *  handler that follows can tell a drag from a genuine click. */
  const lastDragDist = useRef(0);

  const nodeById = useMemo(() => {
    const m = new Map<string, GraphNode>();
    for (const n of nodes) m.set(n.id, n);
    return m;
  }, [nodes]);

  const visibleEdges = useMemo(
    () => edges.filter((e) => nodeById.has(e.source) && nodeById.has(e.target)),
    [edges, nodeById],
  );

  const adjacency = useMemo(() => buildAdjacency(visibleEdges), [visibleEdges]);

  const fitView = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || nodes.length === 0) return;
    const w = svg.clientWidth || 900;
    const h = svg.clientHeight || 600;
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const n of nodes) {
      minX = Math.min(minX, n.x - n.radius - 46);
      maxX = Math.max(maxX, n.x + n.radius + 46);
      minY = Math.min(minY, n.y - n.radius - 30);
      maxY = Math.max(maxY, n.y + n.radius + 46);
    }
    const bw = Math.max(maxX - minX, 1);
    const bh = Math.max(maxY - minY, 1);
    const k = Math.min(w / bw, h / bh, 1.15);
    setSmooth(true);
    setView({
      k,
      x: w / 2 - ((minX + maxX) / 2) * k,
      y: h / 2 - ((minY + maxY) / 2) * k,
    });
  }, [nodes]);

  // Fit on mount and whenever the parent asks (filter changes).
  useEffect(() => {
    fitView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitNonce]);

  // Pan/zoom to a focused node.
  useEffect(() => {
    if (!focus) return;
    const node = nodeById.get(focus.id);
    const svg = svgRef.current;
    if (!node || !svg) return;
    const w = svg.clientWidth || 900;
    const h = svg.clientHeight || 600;
    const k = Math.max(view.k, 1.05);
    setSmooth(true);
    setView({ k, x: w / 2 - node.x * k, y: h / 2 - node.y * k });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  // ------------------------------------------------------------ interactions
  const onWheel = (e: React.WheelEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    setSmooth(false);
    setView((v) => {
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      const k = Math.min(3.2, Math.max(0.12, v.k * factor));
      const worldX = (mx - v.x) / v.k;
      const worldY = (my - v.y) / v.k;
      return { k, x: mx - worldX * k, y: my - worldY * k };
    });
  };

  const localPoint = (e: React.PointerEvent) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  /** The transform actually on screen right now. Mid-animation this differs
   *  from state, so grabbing the web freezes from here instead of snapping
   *  to the animation's destination. */
  const freezeView = useCallback((): View => {
    const g = gRef.current;
    if (g) {
      const t = getComputedStyle(g).transform;
      if (t && t !== "none") {
        const m = new DOMMatrixReadOnly(t);
        if (m.a > 0) return { x: m.e, y: m.f, k: m.a };
      }
    }
    return viewRef.current;
  }, []);

  /** (Re)start the gesture from the fingers currently down, anchored to the
   *  view as it is at this instant — so adding or lifting a finger mid-move
   *  never makes the web jump. */
  const snapshotGesture = useCallback(() => {
    const pts = [...pointers.current.values()];
    const base = freezeView();
    if (pts.length === 1) {
      gesture.current = {
        mode: "pan",
        startX: pts[0].x,
        startY: pts[0].y,
        view: base,
      };
    } else if (pts.length >= 2) {
      const [a, b] = pts;
      gesture.current = {
        mode: "pinch",
        d0: Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1),
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2,
        view: base,
      };
    } else {
      gesture.current = null;
    }
  }, [freezeView]);

  const onPointerDown = (e: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.setPointerCapture?.(e.pointerId);
    const isFirst = pointers.current.size === 0;
    pointers.current.set(e.pointerId, localPoint(e));
    if (isFirst) {
      downOnBackground.current = e.target === svg;
      lastDragDist.current = 0;
    }
    setSmooth(false);
    setDragging(true);
    snapshotGesture();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, localPoint(e));
    const g = gesture.current;
    if (!g) return;
    if (g.mode === "pan" && pointers.current.size === 1) {
      const p = pointers.current.get(e.pointerId)!;
      const dx = p.x - g.startX;
      const dy = p.y - g.startY;
      lastDragDist.current = Math.max(
        lastDragDist.current,
        Math.hypot(dx, dy),
      );
      setView({ k: g.view.k, x: g.view.x + dx, y: g.view.y + dy });
    } else if (g.mode === "pinch" && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      const v0 = g.view;
      const k = Math.min(3.2, Math.max(0.12, v0.k * (d / g.d0)));
      const wx = (g.midX - v0.x) / v0.k;
      const wy = (g.midY - v0.y) / v0.k;
      lastDragDist.current = 999; // a pinch is never a click
      setView({ k, x: midX - wx * k, y: midY - wy * k });
    }
  };

  const endPointer = (e: React.PointerEvent) => {
    if (!pointers.current.delete(e.pointerId)) return;
    if (pointers.current.size === 0) {
      setDragging(false);
      gesture.current = null;
      if (lastDragDist.current < 5) {
        // A tap, not a drag: select the node it started on, or clear the
        // selection when it started on empty background.
        if (downNodeId.current) onSelect(downNodeId.current);
        else if (downOnBackground.current) onSelect(null);
      }
      downNodeId.current = null;
      downOnBackground.current = false;
    } else {
      // A finger remains: re-anchor so the pan continues without a jump.
      snapshotGesture();
    }
  };

  const zoomBy = (factor: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const w = svg.clientWidth || 900;
    const h = svg.clientHeight || 600;
    setSmooth(true);
    setView((v) => {
      const k = Math.min(3.2, Math.max(0.12, v.k * factor));
      const worldX = (w / 2 - v.x) / v.k;
      const worldY = (h / 2 - v.y) / v.k;
      return { k, x: w / 2 - worldX * k, y: h / 2 - worldY * k };
    });
  };

  // ------------------------------------------------------------ highlight sets
  const activeId = hoverId ?? selectedId;
  const activeSet = useMemo(() => {
    if (!activeId) return null;
    const set = new Set<string>([activeId]);
    for (const n of adjacency.get(activeId) ?? []) set.add(n);
    const node = nodeById.get(activeId);
    if (node?.kind === "company" && node.categoryId) {
      set.add(`cat:${node.categoryId}`);
      set.add(CENTER_ID);
    }
    return set;
  }, [activeId, adjacency, nodeById]);

  const showCompanyLabels = view.k >= 0.62;

  // Stable handlers passed to the memoized scene.
  const handleNodeDown = useCallback((id: string) => {
    downNodeId.current = id;
  }, []);
  const handleHover = useCallback((id: string | null) => {
    // No hover churn mid-drag: it makes nodes flicker/dim under the
    // finger while panning.
    if (id && pointers.current.size > 0) return;
    setHoverId(id);
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#05070d]">
      {/* backdrop glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(56,89,199,0.20), transparent 65%), radial-gradient(ellipse 45% 35% at 78% 80%, rgba(139,92,246,0.10), transparent 70%)",
        }}
      />
      <svg
        ref={svgRef}
        className="h-full w-full touch-none select-none"
        style={{ cursor: dragging ? "grabbing" : "grab" }}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onPointerLeave={() => setHoverId(null)}
      >
        <defs>
          <radialGradient id="aiw-center-glow">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g
          ref={gRef}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
            transformOrigin: "0 0",
            transformBox: "view-box",
            transition: smooth ? "transform 550ms ease" : undefined,
          }}
        >
          <Scene
            nodes={nodes}
            visibleEdges={visibleEdges}
            nodeById={nodeById}
            activeId={activeId}
            activeSet={activeSet}
            highlightIds={highlightIds}
            showCompanyLabels={showCompanyLabels}
            onNodeDown={handleNodeDown}
            onHover={handleHover}
          />
        </g>
      </svg>

      {/* zoom controls */}
      <div className="absolute right-3 bottom-3 flex flex-col gap-1.5">
        <button
          onClick={() => zoomBy(1.3)}
          className="h-9 w-9 rounded-lg border border-white/15 bg-slate-900/85 text-lg text-slate-200 backdrop-blur transition hover:bg-slate-800"
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          onClick={() => zoomBy(1 / 1.3)}
          className="h-9 w-9 rounded-lg border border-white/15 bg-slate-900/85 text-lg text-slate-200 backdrop-blur transition hover:bg-slate-800"
          aria-label="Zoom out"
        >
          −
        </button>
        <button
          onClick={fitView}
          className="h-9 w-9 rounded-lg border border-white/15 bg-slate-900/85 text-[11px] font-semibold text-slate-200 backdrop-blur transition hover:bg-slate-800"
          aria-label="Fit whole web"
        >
          FIT
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 hidden text-[11px] text-slate-500 sm:block">
        Drag to pan · Scroll to zoom · Click any point on the web to explore
      </div>
    </div>
  );
}

// ------------------------------------------------------------ scene
// The edges and nodes live in this memoized component so panning and
// zooming — which change only the wrapper group's transform — never
// re-render the ~1,400 SVG elements. Rebuilding them on every pointer
// move, on top of an SVG blur filter, is what made mobile Safari kill
// the page ("A problem repeatedly occurred"). There are deliberately
// NO SVG filters in this scene: glows are plain translucent shapes.
interface SceneProps {
  nodes: GraphNode[];
  visibleEdges: GraphEdge[];
  nodeById: Map<string, GraphNode>;
  activeId: string | null;
  activeSet: Set<string> | null;
  highlightIds: Set<string> | null;
  showCompanyLabels: boolean;
  onNodeDown: (id: string) => void;
  onHover: (id: string | null) => void;
}

const Scene = memo(function Scene({
  nodes,
  visibleEdges,
  nodeById,
  activeId,
  activeSet,
  highlightIds,
  showCompanyLabels,
  onNodeDown,
  onHover,
}: SceneProps) {
  const dimmed = (id: string): boolean => {
    if (activeSet) return !activeSet.has(id);
    if (highlightIds) return !highlightIds.has(id);
    return false;
  };

  const edgeOpacity = (e: GraphEdge): number => {
    const base =
      e.kind === "spoke"
        ? 0.45
        : e.kind === "membership"
          ? 0.32
          : e.kind === "resource"
            ? 0.3
            : 0.1;
    if (activeSet) {
      const touches = e.source === activeId || e.target === activeId;
      const inside = activeSet.has(e.source) && activeSet.has(e.target);
      if (touches) return 0.95;
      return inside ? base : base * 0.12;
    }
    if (highlightIds) {
      const inside = highlightIds.has(e.source) && highlightIds.has(e.target);
      return inside ? Math.min(1, base + 0.25) : base * 0.25;
    }
    return base;
  };

  const edgeStroke = (e: GraphEdge): string => {
    if (activeSet && (e.source === activeId || e.target === activeId)) {
      return "#f8fafc";
    }
    if (e.kind === "spoke") return "#7d8aa5";
    if (e.kind === "resource") return "#f5d67b";
    if (e.kind === "membership") {
      return nodeById.get(e.target)?.color ?? "#64748b";
    }
    return "#aebbd4";
  };

  return (
    <>
      {/* edges */}
      {visibleEdges.map((e) => {
        const a = nodeById.get(e.source)!;
        const b = nodeById.get(e.target)!;
        return (
          <line
            key={e.id}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={edgeStroke(e)}
            strokeWidth={
              e.kind === "spoke" ? 1.4 : e.kind === "resource" ? 1.1 : 1
            }
            opacity={edgeOpacity(e)}
          />
        );
      })}

      {/* nodes */}
      {nodes.map((n) => {
        const isDim = dimmed(n.id);
        const isActive = activeId === n.id;
        const labelLines = n.kind === "company" ? [n.label] : splitLabel(n.label);
        const showLabel =
          n.kind !== "company" ||
          showCompanyLabels ||
          isActive ||
          activeSet?.has(n.id) ||
          (highlightIds?.has(n.id) ?? false);
        return (
          <g
            key={n.id}
            transform={`translate(${n.x},${n.y})`}
            opacity={isDim ? 0.14 : 1}
            style={{ cursor: "pointer", transition: "opacity 180ms ease" }}
            onPointerDown={() => onNodeDown(n.id)}
            onMouseEnter={() => onHover(n.id)}
            onMouseLeave={() => onHover(null)}
          >
            {n.kind === "center" && (
              <circle r={120} fill="url(#aiw-center-glow)" />
            )}
            {(n.kind === "category" || n.kind === "center") && (
              <circle
                r={n.radius + 9}
                fill={n.color}
                opacity={0.14}
                className={n.kind === "center" ? "aiw-pulse" : undefined}
              />
            )}
            {n.kind === "resource" ? (
              <>
                <polygon
                  points={`0,${-(n.radius + 6)} ${n.radius + 6},0 0,${n.radius + 6} ${-(n.radius + 6)},0`}
                  fill={n.color}
                  opacity={0.13}
                />
                <polygon
                  points={`0,${-n.radius} ${n.radius},0 0,${n.radius} ${-n.radius},0`}
                  fill="#171106"
                  stroke={isActive ? "#ffffff" : n.color}
                  strokeWidth={isActive ? 2.2 : 1.4}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={n.sublabel && n.sublabel.length > 2 ? 8 : 10.5}
                  fontWeight={800}
                  fill={n.color}
                >
                  {n.sublabel}
                </text>
              </>
            ) : (
              <>
                {isActive && n.kind === "company" && (
                  <circle r={n.radius + 7} fill={n.color} opacity={0.22} />
                )}
                <circle
                  r={n.radius}
                  fill={n.kind === "company" ? n.color : "#0b1220"}
                  stroke={n.color}
                  strokeWidth={n.kind === "company" ? 1 : 2.4}
                  style={
                    isActive ? { stroke: "#ffffff", strokeWidth: 2 } : undefined
                  }
                />
              </>
            )}
            {n.kind === "center" && (
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={19}
                fontWeight={800}
                fill="#f8fafc"
              >
                AI
              </text>
            )}
            {n.kind === "category" && (
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={13}
                fontWeight={800}
                fill={n.color}
              >
                {n.sublabel ??
                  n.label
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
              </text>
            )}
            {showLabel && (
              <text
                textAnchor="middle"
                y={n.radius + (n.kind === "company" ? 12 : 15)}
                fontSize={n.kind === "center" ? 17 : n.kind === "category" ? 13 : 10}
                fontWeight={n.kind === "company" ? 500 : 700}
                fill={
                  n.kind === "company"
                    ? isActive
                      ? "#ffffff"
                      : "#c3cede"
                    : n.color === "#f8fafc"
                      ? "#f8fafc"
                      : n.color
                }
                style={{
                  paintOrder: "stroke",
                  stroke: "#05070d",
                  strokeWidth: 3.5,
                }}
              >
                {labelLines.map((line, i) => (
                  <tspan key={i} x={0} dy={i === 0 ? 0 : 12}>
                    {line}
                  </tspan>
                ))}
              </text>
            )}
            {n.userAdded && (
              <circle
                cx={n.radius * 0.75}
                cy={-n.radius * 0.75}
                r={3}
                fill="#ffffff"
                stroke="#05070d"
                strokeWidth={1}
              />
            )}
          </g>
        );
      })}
    </>
  );
});
