import { CATEGORIES, type Category, type Company } from "./data/categories";
import { COMPANIES } from "./data/companies";
import { RESOURCES, type Resource } from "./data/resources";

export type NodeKind = "center" | "category" | "company" | "resource";

export interface GraphNode {
  id: string;
  kind: NodeKind;
  label: string;
  sublabel?: string;
  color: string;
  /** Layout position in world coordinates (set by layoutGraph). */
  x: number;
  y: number;
  radius: number;
  categoryId?: string;
  company?: Company;
  category?: Category;
  resource?: Resource;
  /** True for companies the signed-in user added themselves. */
  userAdded?: boolean;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  kind: "spoke" | "membership" | "link" | "resource";
}

export const CENTER_ID = "ai-core";

export function categoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function companyById(
  id: string,
  extra: Company[] = [],
): Company | undefined {
  return extra.find((c) => c.id === id) ?? COMPANIES.find((c) => c.id === id);
}

/** Build the node/edge set for the given company list (seed + user-added). */
export function buildGraph(companies: Company[]): {
  nodes: GraphNode[];
  edges: GraphEdge[];
} {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const byId = new Map<string, GraphNode>();

  const center: GraphNode = {
    id: CENTER_ID,
    kind: "center",
    label: "Artificial Intelligence",
    sublabel: "The whole stack",
    color: "#f8fafc",
    x: 0,
    y: 0,
    radius: 34,
  };
  nodes.push(center);
  byId.set(center.id, center);

  for (const cat of CATEGORIES) {
    const node: GraphNode = {
      id: `cat:${cat.id}`,
      kind: "category",
      label: cat.name,
      sublabel: cat.icon,
      color: cat.color,
      x: 0,
      y: 0,
      radius: 20,
      categoryId: cat.id,
      category: cat,
    };
    nodes.push(node);
    byId.set(node.id, node);
    edges.push({
      id: `spoke:${cat.id}`,
      source: CENTER_ID,
      target: node.id,
      kind: "spoke",
    });
  }

  const seedIds = new Set(COMPANIES.map((c) => c.id));
  for (const company of companies) {
    const cat = categoryById(company.category);
    const node: GraphNode = {
      id: `co:${company.id}`,
      kind: "company",
      label: company.name,
      sublabel: company.ticker,
      color: cat?.color ?? "#94a3b8",
      x: 0,
      y: 0,
      radius: company.ticker === "Private" ? 7 : 8.5,
      categoryId: company.category,
      company,
      userAdded: !seedIds.has(company.id),
    };
    nodes.push(node);
    byId.set(node.id, node);
    edges.push({
      id: `mem:${company.id}`,
      source: `cat:${company.category}`,
      target: node.id,
      kind: "membership",
    });
  }

  // Cross-links between companies (deduplicated, undirected).
  const seen = new Set<string>();
  for (const company of companies) {
    for (const targetId of company.links) {
      if (targetId === company.id) continue;
      const a = `co:${company.id}`;
      const b = `co:${targetId}`;
      if (!byId.has(b)) continue;
      const key = [a, b].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ id: `link:${key}`, source: a, target: b, kind: "link" });
    }
  }

  // Resources: the physical foundation, ringing the center. Each links to
  // the companies that extract, refine, or critically depend on it.
  for (const resource of RESOURCES) {
    const node: GraphNode = {
      id: `res:${resource.id}`,
      kind: "resource",
      label: resource.name,
      sublabel: resource.symbol,
      color: "#f5d67b",
      x: 0,
      y: 0,
      radius: 13,
      resource,
    };
    nodes.push(node);
    byId.set(node.id, node);
    for (const companyId of resource.links) {
      const target = `co:${companyId}`;
      if (!byId.has(target)) continue;
      edges.push({
        id: `reslink:${resource.id}:${companyId}`,
        source: node.id,
        target,
        kind: "resource",
      });
    }
  }

  layoutGraph(nodes);
  return { nodes, edges };
}

/**
 * Deterministic radial layout:
 *  - category hubs on a ring around the center,
 *  - companies fanned around their hub on two arcs,
 *  - then a few relaxation passes push overlapping companies apart.
 * Deterministic so server and client render identically and the web is
 * stable between visits.
 */
function layoutGraph(nodes: GraphNode[]): void {
  const hubs = nodes.filter((n) => n.kind === "category");
  const hubRing = 360;
  const hubPos = new Map<string, { x: number; y: number }>();

  hubs.forEach((hub, i) => {
    const angle = (i / hubs.length) * Math.PI * 2 - Math.PI / 2;
    hub.x = Math.cos(angle) * hubRing;
    hub.y = Math.sin(angle) * hubRing;
    hubPos.set(hub.id, { x: hub.x, y: hub.y });
  });

  // Resources ring the center — the physical foundation everything draws on.
  const resources = nodes.filter((n) => n.kind === "resource");
  resources.forEach((res, i) => {
    const angle = (i / resources.length) * Math.PI * 2 - Math.PI / 2 + 0.26;
    res.x = Math.cos(angle) * 208;
    res.y = Math.sin(angle) * 208;
  });

  // Group companies by category, preserving dataset order.
  const byCat = new Map<string, GraphNode[]>();
  for (const n of nodes) {
    if (n.kind !== "company" || !n.categoryId) continue;
    const list = byCat.get(n.categoryId) ?? [];
    list.push(n);
    byCat.set(n.categoryId, list);
  }

  for (const hub of hubs) {
    const members = byCat.get(hub.categoryId!) ?? [];
    if (members.length === 0) continue;
    const hx = hub.x;
    const hy = hub.y;
    const outAngle = Math.atan2(hy, hx); // direction away from center
    // Two arcs: inner (facing sideways) and outer (facing away).
    const inner = members.filter((_, i) => i % 2 === 0);
    const outer = members.filter((_, i) => i % 2 === 1);
    placeArc(inner, hx, hy, outAngle, 105, Math.PI * 1.25);
    placeArc(outer, hx, hy, outAngle, 185, Math.PI * 1.5);
  }

  // Relaxation: separate overlapping company and resource nodes
  // (hubs/center stay fixed).
  const companies = nodes.filter(
    (n) => n.kind === "company" || n.kind === "resource",
  );
  for (let iter = 0; iter < 60; iter++) {
    let moved = false;
    for (let i = 0; i < companies.length; i++) {
      for (let j = i + 1; j < companies.length; j++) {
        const a = companies[i];
        const b = companies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const min = a.radius + b.radius + 13;
        if (dist < min) {
          const push = ((min - dist) / 2) * 0.9;
          const ux = dx / dist;
          const uy = dy / dist;
          a.x -= ux * push;
          a.y -= uy * push;
          b.x += ux * push;
          b.y += uy * push;
          moved = true;
        }
      }
    }
    if (!moved) break;
  }
}

function placeArc(
  members: GraphNode[],
  cx: number,
  cy: number,
  centerAngle: number,
  radius: number,
  spread: number,
): void {
  if (members.length === 0) return;
  if (members.length === 1) {
    members[0].x = cx + Math.cos(centerAngle) * radius;
    members[0].y = cy + Math.sin(centerAngle) * radius;
    return;
  }
  members.forEach((node, i) => {
    const t = i / (members.length - 1);
    const angle = centerAngle + (t - 0.5) * spread;
    node.x = cx + Math.cos(angle) * radius;
    node.y = cy + Math.sin(angle) * radius;
  });
}

/** Adjacency map: node id -> set of connected node ids. */
export function buildAdjacency(edges: GraphEdge[]): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>();
  for (const e of edges) {
    if (!adj.has(e.source)) adj.set(e.source, new Set());
    if (!adj.has(e.target)) adj.set(e.target, new Set());
    adj.get(e.source)!.add(e.target);
    adj.get(e.target)!.add(e.source);
  }
  return adj;
}
