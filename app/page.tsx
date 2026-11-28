"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AddCompanyForm from "@/components/add-company-form";
import DetailPanel from "@/components/detail-panel";
import WebGraph from "@/components/web-graph";
import { useAuth } from "@/lib/auth-context";
import { CATEGORIES, type Company } from "@/lib/data/categories";
import { COMPANIES } from "@/lib/data/companies";
import { RESOURCES } from "@/lib/data/resources";
import { buildGraph, CENTER_ID } from "@/lib/graph";
import {
  addUserCompany,
  deleteUserCompany,
  loadNotes,
  loadUserCompanies,
  saveNote,
  type UserCompanyInput,
} from "@/lib/store";

/** The supply chain, stage by stage — used by the strip above the web to
 *  highlight one stretch of the chain at a time. */
const STAGES: {
  id: string;
  label: string;
  cats: string[];
  resources?: boolean;
}[] = [
  { id: "minerals", label: "Minerals", cats: ["mining"], resources: true },
  { id: "refining", label: "Refining", cats: ["materials", "manufacturing"] },
  { id: "chips", label: "Chips", cats: ["chips", "memory", "networking"] },
  { id: "build", label: "Data Centers", cats: ["construction", "cloud"] },
  { id: "power", label: "Power", cats: ["energy"] },
  { id: "models", label: "Models & Data", cats: ["models", "data"] },
  {
    id: "apps",
    label: "Apps & People",
    cats: [
      "devtools",
      "enterprise",
      "consumer",
      "training",
      "robotics",
      "healthcare",
      "cybersecurity",
    ],
  },
  { id: "frontier", label: "What's Next", cats: ["frontier"] },
];

export default function HomePage() {
  const { ready, configured, user } = useAuth();
  const userId = user?.id ?? null;
  // Contributing (notes + own companies) is possible when signed in, or in
  // local demo mode when no Supabase project is configured at all.
  const canContribute = Boolean(user) || !configured;

  const [userCompanies, setUserCompanies] = useState<Company[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState<string | null>(null);
  const [fitNonce, setFitNonce] = useState(0);
  const [focus, setFocus] = useState<{ id: string; nonce: number } | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showLegend, setShowLegend] = useState(false);
  const deepLinkHandled = useRef(false);

  // ------------------------------------------------------------ data loading
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    void (async () => {
      const [companies, loadedNotes] = await Promise.all([
        loadUserCompanies(userId),
        loadNotes(userId),
      ]);
      if (cancelled) return;
      setUserCompanies(companies);
      setNotes(loadedNotes);
    })();
    return () => {
      cancelled = true;
    };
  }, [ready, userId]);

  const allCompanies = useMemo(
    () => [...COMPANIES, ...userCompanies],
    [userCompanies],
  );

  const { nodes, edges } = useMemo(
    () => buildGraph(allCompanies),
    [allCompanies],
  );
  const nodeById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);

  // ------------------------------------------------------------ deep link ?node=
  // One-time sync from the URL (an external system) into selection state,
  // e.g. arriving from a company chip on the Strategies page.
  useEffect(() => {
    if (deepLinkHandled.current || nodes.length === 0) return;
    deepLinkHandled.current = true;
    const param = new URLSearchParams(window.location.search).get("node");
    if (!param) return;
    const graphId = param.startsWith("cat:")
      ? param
      : param === "ai"
        ? CENTER_ID
        : `co:${param}`;
    if (nodeById.has(graphId)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time URL -> state sync, guarded by deepLinkHandled
      setSelectedId(graphId);
      setFocus({ id: graphId, nonce: Date.now() });
    }
  }, [nodes, nodeById]);

  // ------------------------------------------------------------ search & filter
  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return allCompanies
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.ticker.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [search, allCompanies]);

  const resourceMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return RESOURCES.filter(
      (r) =>
        r.name.toLowerCase().includes(q) || r.symbol.toLowerCase() === q,
    ).slice(0, 3);
  }, [search]);

  const jumpTo = useCallback(
    (graphId: string) => {
      setSelectedId(graphId);
      setFocus({ id: graphId, nonce: Date.now() });
    },
    [],
  );

  const jumpToCompany = useCallback(
    (companyId: string) => {
      setCategoryFilter(null);
      jumpTo(`co:${companyId}`);
    },
    [jumpTo],
  );

  // When a category or supply-chain stage filter is active, nodes outside
  // the selection are dimmed.
  const highlightIds = useMemo(() => {
    if (!categoryFilter && !stageFilter) return null;
    const stage = STAGES.find((s) => s.id === stageFilter);
    const cats = new Set<string>();
    if (categoryFilter) cats.add(categoryFilter);
    if (stage) for (const c of stage.cats) cats.add(c);
    const set = new Set<string>([CENTER_ID]);
    for (const c of cats) set.add(`cat:${c}`);
    for (const n of nodes) {
      if (n.kind === "company" && n.categoryId && cats.has(n.categoryId)) {
        set.add(n.id);
      }
      if (n.kind === "resource" && stage?.resources) {
        set.add(n.id);
      }
    }
    return set;
  }, [categoryFilter, stageFilter, nodes]);

  const applyCategoryFilter = (id: string | null) => {
    setCategoryFilter(id);
    setFitNonce((n) => n + 1);
  };

  // ------------------------------------------------------------ mutations
  const handleSaveNote = useCallback(
    (nodeKey: string, note: string) => {
      setNotes((prev) => {
        const next = { ...prev };
        if (note.trim()) next[nodeKey] = note;
        else delete next[nodeKey];
        return next;
      });
      void saveNote(userId, nodeKey, note);
    },
    [userId],
  );

  const handleAddCompany = useCallback(
    async (input: UserCompanyInput): Promise<Company> => {
      const created = await addUserCompany(userId, input);
      setUserCompanies((prev) => [...prev, created]);
      return created;
    },
    [userId],
  );

  const handleDeleteCompany = useCallback(
    async (companyId: string) => {
      await deleteUserCompany(userId, companyId);
      setUserCompanies((prev) => prev.filter((c) => c.id !== companyId));
      setSelectedId(null);
    },
    [userId],
  );

  const selectedNode = selectedId ? (nodeById.get(selectedId) ?? null) : null;
  const publicCount = COMPANIES.filter((c) => c.ticker !== "Private").length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h1 className="sr-only">
        AI Investment Web — the interactive map of the AI industry
      </h1>
      {/* ------------------------------------------------ toolbar */}
      <div className="relative z-20 flex flex-wrap items-center gap-2 border-b border-white/10 bg-slate-950/85 px-3 py-2 sm:px-5">
        <div className="relative w-full max-w-xs">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies or tickers…"
            className="w-full rounded-lg border border-white/10 bg-slate-900 px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
          />
          {(searchMatches.length > 0 || resourceMatches.length > 0) && (
            <div className="absolute inset-x-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl">
              {resourceMatches.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setSearch("");
                    setCategoryFilter(null);
                    setStageFilter(null);
                    jumpTo(`res:${r.id}`);
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm text-slate-200 transition hover:bg-white/5"
                >
                  <span className="inline-block h-2 w-2 shrink-0 rotate-45 bg-[#f5d67b]" />
                  <span className="font-medium">{r.name}</span>
                  <span className="text-xs text-slate-500">{r.symbol}</span>
                  <span className="ml-auto hidden text-xs text-slate-500 sm:block">
                    Resource
                  </span>
                </button>
              ))}
              {searchMatches.map((c) => {
                const cat = CATEGORIES.find((x) => x.id === c.category);
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSearch("");
                      jumpToCompany(c.id);
                    }}
                    className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm text-slate-200 transition hover:bg-white/5"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ background: cat?.color }}
                    />
                    <span className="font-medium">{c.name}</span>
                    <span className="text-xs text-slate-500">{c.ticker}</span>
                    <span className="ml-auto hidden text-xs text-slate-500 sm:block">
                      {cat?.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <select
          value={categoryFilter ?? ""}
          onChange={(e) =>
            applyCategoryFilter(e.target.value ? e.target.value : null)
          }
          className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus:border-sky-500/60 focus:outline-none"
          aria-label="Filter the web by layer"
        >
          <option value="">All layers of the stack</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => setShowLegend((v) => !v)}
          className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 lg:hidden"
        >
          Layers
        </button>

        <span className="ml-auto hidden text-xs text-slate-500 md:block">
          {allCompanies.length} companies · {publicCount} public ·{" "}
          {allCompanies.length - publicCount} private · {RESOURCES.length}{" "}
          resources · {CATEGORIES.length} layers
        </span>

        {canContribute ? (
          <button
            onClick={() => setShowAdd(true)}
            className="rounded-lg bg-sky-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            + Add a company
          </button>
        ) : (
          <a
            href="/login"
            className="rounded-lg border border-sky-500/40 px-3.5 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/10"
          >
            Sign in to add companies
          </a>
        )}
      </div>

      {/* ------------------------------------------------ supply-chain strip */}
      <div className="relative z-10 flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-slate-950/60 px-3 py-1.5 sm:px-5">
        <span className="mr-1 shrink-0 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Supply chain
        </span>
        {STAGES.map((s, i) => (
          <span key={s.id} className="flex shrink-0 items-center gap-1">
            {i > 0 && <span className="text-slate-600">→</span>}
            <button
              onClick={() =>
                setStageFilter(stageFilter === s.id ? null : s.id)
              }
              className={
                stageFilter === s.id
                  ? "rounded-full bg-sky-600 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white"
                  : "rounded-full border border-white/10 px-2.5 py-1 text-xs whitespace-nowrap text-slate-300 transition hover:bg-white/5"
              }
            >
              {s.label}
            </button>
          </span>
        ))}
        {stageFilter && (
          <span className="ml-2 hidden shrink-0 text-[11px] text-slate-500 lg:block">
            Showing one stretch of the chain — tap the stage again to clear
          </span>
        )}
      </div>

      {/* ------------------------------------------------ graph + panel */}
      <div className="relative flex min-h-0 flex-1">
        <div className="relative min-w-0 flex-1">
          <WebGraph
            nodes={nodes}
            edges={edges}
            selectedId={selectedId}
            onSelect={setSelectedId}
            fitNonce={fitNonce}
            focus={focus}
            highlightIds={highlightIds}
          />

          {/* mobile legend */}
          {showLegend && (
            <div className="absolute top-3 left-3 z-20 max-h-[70%] w-60 overflow-y-auto rounded-xl border border-white/10 bg-slate-950/95 p-3 shadow-2xl lg:hidden">
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Layers of the stack
              </p>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setShowLegend(false);
                    jumpTo(`cat:${c.id}`);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm text-slate-300 transition hover:bg-white/5"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: c.color }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <DetailPanel
          key={selectedNode?.id ?? "none"}
          node={selectedNode}
          companies={allCompanies}
          notes={notes}
          onSaveNote={handleSaveNote}
          onJump={jumpTo}
          onClose={() => setSelectedId(null)}
          onDeleteCompany={handleDeleteCompany}
          canContribute={canContribute}
          authConfigured={configured}
        />
      </div>

      {/* ------------------------------------------------ footer strip */}
      <footer className="border-t border-white/10 bg-slate-950 px-4 py-2.5 text-center text-[11px] leading-relaxed text-slate-600">
        AI Investment Web is an educational map of the AI industry. Nothing
        here is financial advice or a recommendation to buy or sell any
        security.
      </footer>

      {/* ------------------------------------------------ add-company modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setShowAdd(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-white/10 bg-slate-950 p-5 shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-slate-50">
              Add a company to your web
            </h2>
            <p className="mt-1 mb-4 text-sm text-slate-400">
              It will appear on the web in its layer, linked to the companies
              you connect it to — visible only to you.
            </p>
            <AddCompanyForm
              companies={allCompanies}
              onAdd={handleAddCompany}
              onDone={(id) => {
                setShowAdd(false);
                if (id) jumpToCompany(id);
              }}
              onCancel={() => setShowAdd(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
