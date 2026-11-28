"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, type Company } from "@/lib/data/categories";
import { RESOURCES } from "@/lib/data/resources";
import { CENTER_ID, type GraphNode } from "@/lib/graph";

interface DetailPanelProps {
  node: GraphNode | null;
  companies: Company[];
  notes: Record<string, string>;
  onSaveNote: (nodeKey: string, note: string) => void;
  onJump: (graphNodeId: string) => void;
  onClose: () => void;
  onDeleteCompany: (companyId: string) => void;
  /** Whether the visitor may add notes/companies (signed in, or local demo mode). */
  canContribute: boolean;
  authConfigured: boolean;
}

/** The key notes are stored under for a graph node. */
export function noteKeyFor(node: GraphNode): string {
  if (node.kind === "company") return node.company!.id;
  if (node.kind === "category") return `category:${node.categoryId}`;
  if (node.kind === "resource") return `resource:${node.resource!.id}`;
  return "center";
}

export default function DetailPanel({
  node,
  companies,
  notes,
  onSaveNote,
  onJump,
  onClose,
  onDeleteCompany,
  canContribute,
  authConfigured,
}: DetailPanelProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!node) {
    return (
      <aside className="hidden w-[340px] shrink-0 flex-col border-l border-white/10 bg-slate-950/80 p-5 lg:flex">
        <h2 className="text-sm font-semibold tracking-wide text-slate-300 uppercase">
          Explore the web
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          Every point on the web is a company, a layer of the AI stack, or
          one of the natural resources (the gold diamonds) the stack is
          built from. Click any point to see what it does, where it sits,
          who it is connected to — and why investors watch it.
        </p>
        <div className="mt-5 space-y-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => onJump(`cat:${c.id}`)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm text-slate-300 transition hover:bg-white/5"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: c.color }}
              />
              {c.name}
              <span className="ml-auto text-xs text-slate-500">
                {companies.filter((x) => x.category === c.id).length}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-auto pt-6 text-[11px] leading-relaxed text-slate-600">
          Educational reference only — not financial advice. See the{" "}
          <Link href="/strategies" className="text-slate-400 underline">
            investment strategies
          </Link>{" "}
          view for how the web groups into themes.
        </p>
      </aside>
    );
  }

  const noteKey = noteKeyFor(node);
  const savedNote = notes[noteKey] ?? "";
  const noteValue = draft ?? savedNote;

  const connections: { id: string; label: string; color: string }[] = [];
  if (node.kind === "company") {
    const company = node.company!;
    const cat = CATEGORIES.find((c) => c.id === company.category);
    if (cat) {
      connections.push({
        id: `cat:${cat.id}`,
        label: `${cat.name} (its layer)`,
        color: cat.color,
      });
    }
    for (const linkId of company.links) {
      const target = companies.find((c) => c.id === linkId);
      if (target) {
        const tc = CATEGORIES.find((c) => c.id === target.category);
        connections.push({
          id: `co:${target.id}`,
          label: `${target.name} · ${target.ticker}`,
          color: tc?.color ?? "#94a3b8",
        });
      }
    }
    // Reverse links: companies that point at this one.
    for (const other of companies) {
      if (other.id !== company.id && other.links.includes(company.id)) {
        if (!connections.some((c) => c.id === `co:${other.id}`)) {
          const oc = CATEGORIES.find((c) => c.id === other.category);
          connections.push({
            id: `co:${other.id}`,
            label: `${other.name} · ${other.ticker}`,
            color: oc?.color ?? "#94a3b8",
          });
        }
      }
    }
  } else if (node.kind === "category") {
    connections.push({ id: CENTER_ID, label: "Artificial Intelligence", color: "#f8fafc" });
    for (const c of companies.filter((x) => x.category === node.categoryId)) {
      connections.push({
        id: `co:${c.id}`,
        label: `${c.name} · ${c.ticker}`,
        color: node.color,
      });
    }
  } else if (node.kind === "resource") {
    for (const linkId of node.resource!.links) {
      const target = companies.find((c) => c.id === linkId);
      if (target) {
        const tc = CATEGORIES.find((c) => c.id === target.category);
        connections.push({
          id: `co:${target.id}`,
          label: `${target.name} · ${target.ticker}`,
          color: tc?.color ?? "#94a3b8",
        });
      }
    }
  } else {
    for (const cat of CATEGORIES) {
      connections.push({
        id: `cat:${cat.id}`,
        label: cat.name,
        color: cat.color,
      });
    }
    for (const r of RESOURCES) {
      connections.push({
        id: `res:${r.id}`,
        label: `${r.name} (${r.symbol})`,
        color: "#f5d67b",
      });
    }
  }

  return (
    <aside className="absolute inset-y-0 right-0 z-20 flex w-full max-w-[360px] flex-col overflow-y-auto border-l border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur sm:relative sm:w-[360px] sm:shrink-0">
      <div className="flex items-start justify-between gap-3 p-5 pb-0">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ background: node.color }}
            />
            <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {node.kind === "center"
                ? "The whole stack"
                : node.kind === "category"
                  ? "Layer of the stack"
                  : node.kind === "resource"
                    ? "Resource — the physical foundation"
                    : node.userAdded
                      ? "Your company"
                      : "Company"}
            </span>
          </div>
          <h2 className="mt-2 text-xl leading-tight font-bold text-slate-50">
            {node.kind === "center" ? "Artificial Intelligence" : node.label}
          </h2>
          {node.kind === "resource" && (
            <p className="mt-1 text-sm font-medium text-slate-400">
              Symbol: {node.resource!.symbol} · Natural resource
            </p>
          )}
          {node.kind === "company" && (
            <p className="mt-1 text-sm font-medium text-slate-400">
              {node.company!.status ??
                (node.company!.ticker === "Private"
                  ? "Privately held"
                  : `Ticker: ${node.company!.ticker}`)}
              {" · "}
              {CATEGORIES.find((c) => c.id === node.company!.category)?.name}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="rounded-lg border border-white/10 px-2.5 py-1 text-sm text-slate-300 transition hover:bg-white/5"
          aria-label="Close details"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4 p-5 text-sm leading-relaxed">
        {node.kind === "center" && (
          <>
            <p className="text-slate-300">
              Artificial intelligence is not one company or one product — it
              is a stack of interlocking industries that starts in the
              ground: minerals and the miners who dig them, the refiners,
              the contractors who build the data centers, then chips,
              power, data, models and the software built on top. The gold
              diamonds ringing the center are the natural resources the
              whole stack draws on. This web maps the whole thing, so you
              can see who supplies whom, who competes with whom, and where
              the bottlenecks sit.
            </p>
            <Section title="How to use this web">
              Follow the spokes from the center to each layer, then follow
              the threads between companies. Group the layers into themes on
              the Strategies page to see the investment logic investors
              commonly use — picks and shovels, the power bottleneck, data
              moats, and more.
            </Section>
          </>
        )}

        {node.kind === "category" && node.category && (
          <>
            <p className="text-slate-300">{node.category.description}</p>
            <Section title="Why investors watch this layer">
              {node.category.investmentAngle}
            </Section>
          </>
        )}

        {node.kind === "resource" && node.resource && (
          <>
            <p className="text-slate-300">{node.resource.description}</p>
            <Section title="Why it matters for AI">{node.resource.role}</Section>
            <Section title="Investment angle">
              {node.resource.investmentAngle}
            </Section>
            <p className="text-xs text-slate-500">
              The connections below are the companies that extract, refine, or
              critically depend on this resource — follow them to trace the
              supply chain in both directions.
            </p>
          </>
        )}

        {node.kind === "company" && node.company && (
          <>
            <p className="text-slate-300">{node.company.description}</p>
            <Section title="Role in the AI stack">{node.company.role}</Section>
            <Section title="Investment angle">
              {node.company.investmentAngle}
            </Section>
            {(() => {
              const deps = RESOURCES.filter((r) =>
                r.links.includes(node.company!.id),
              );
              if (deps.length === 0) return null;
              return (
                <div>
                  <h3 className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Resources it depends on
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {deps.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => onJump(`res:${r.id}`)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#f5d67b]/25 bg-[#f5d67b]/5 px-2.5 py-1 text-xs text-amber-100/90 transition hover:border-[#f5d67b]/50 hover:bg-[#f5d67b]/10"
                      >
                        <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#f5d67b]" />
                        {r.name} ({r.symbol})
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
            {node.userAdded && (
              <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                You added this company to your web. It is only visible to
                you.
                {confirmDelete ? (
                  <span className="mt-2 flex gap-2">
                    <button
                      onClick={() => onDeleteCompany(node.company!.id)}
                      className="rounded-md bg-red-500/20 px-2.5 py-1 font-semibold text-red-300 transition hover:bg-red-500/30"
                    >
                      Confirm remove
                    </button>
                    <button
                      onClick={() => setConfirmDelete(false)}
                      className="rounded-md border border-white/15 px-2.5 py-1 transition hover:bg-white/5"
                    >
                      Keep it
                    </button>
                  </span>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(true)}
                    className="mt-2 block font-semibold text-red-300/90 underline"
                  >
                    Remove from my web
                  </button>
                )}
              </div>
            )}
          </>
        )}

        <div>
          <h3 className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Connections ({connections.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {connections.map((c) => (
              <button
                key={c.id}
                onClick={() => onJump(c.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200 transition hover:border-white/30 hover:bg-white/10"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: c.color }}
                />
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Your notes
          </h3>
          {canContribute ? (
            <>
              <textarea
                value={noteValue}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                placeholder="Add your own note on this point of the web…"
                className="w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/60 focus:outline-none"
              />
              {draft !== null && draft !== savedNote && (
                <button
                  onClick={() => {
                    onSaveNote(noteKey, draft);
                    setDraft(null);
                  }}
                  className="mt-2 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-500"
                >
                  Save note
                </button>
              )}
              {savedNote && draft === null && (
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Saved — only you can see your notes.
                </p>
              )}
            </>
          ) : (
            <p className="text-xs text-slate-500">
              <Link href="/login" className="text-sky-400 underline">
                Sign in
              </Link>{" "}
              to add your own notes and companies to the web.
            </p>
          )}
          {!authConfigured && canContribute && (
            <p className="mt-1.5 text-[11px] text-slate-600">
              Accounts are not configured on this deployment yet, so notes
              are saved in this browser only.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
        {title}
      </h3>
      <p className="text-slate-400">{children}</p>
    </div>
  );
}
