"use client";

import Link from "next/link";
import { CATEGORIES, type Company } from "@/lib/data/categories";
import { THEMES } from "@/lib/data/companies";

/**
 * The Investment Strategies view: the web grouped into investable themes.
 * Educational framing only — groupings, not recommendations.
 */
export default function StrategiesPanel({
  companies,
  onPickCompany,
}: {
  companies: Company[];
  /** When provided (on the strategies page), clicking a company jumps to it on the web. */
  onPickCompany?: (companyId: string) => void;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-50 sm:text-3xl">
        Investment strategies
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
        Nobody invests in &ldquo;AI&rdquo; in the abstract — they invest in a
        layer of the stack, with a logic for why that layer captures value.
        These are the themes investors commonly use to organize the web.
        Each theme below is drawn directly from the companies on the map.
      </p>
      <p className="mt-3 max-w-3xl rounded-lg border border-amber-400/20 bg-amber-400/5 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200/80">
        Educational only — this is not financial advice, and a theme is not a
        recommendation to buy anything. Always do your own research or talk
        to a licensed financial advisor.
      </p>

      <div className="mt-8 space-y-6">
        {THEMES.map((theme) => {
          const members = companies.filter(
            (c) =>
              theme.categoryIds.includes(c.category) ||
              theme.companyIds.includes(c.id),
          );
          const themeColors = new Set(
            theme.categoryIds
              .map((id) => CATEGORIES.find((c) => c.id === id)?.color)
              .filter(Boolean),
          );
          return (
            <section
              key={theme.id}
              className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                {[...themeColors].map((color) => (
                  <span
                    key={color as string}
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: color as string }}
                  />
                ))}
                <h2 className="text-lg font-bold text-slate-50">
                  {theme.name}
                </h2>
                <span className="ml-auto text-xs text-slate-500">
                  {members.length} companies on the web
                </span>
              </div>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-400">
                {theme.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {members.map((c) => {
                  const cat = CATEGORIES.find((x) => x.id === c.category);
                  const chip = (
                    <>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: cat?.color ?? "#94a3b8" }}
                      />
                      {c.name}
                      <span className="text-slate-500">{c.ticker}</span>
                    </>
                  );
                  const cls =
                    "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200 transition hover:border-white/30 hover:bg-white/10";
                  return onPickCompany ? (
                    <button
                      key={c.id}
                      onClick={() => onPickCompany(c.id)}
                      className={cls}
                    >
                      {chip}
                    </button>
                  ) : (
                    <Link key={c.id} href={`/?node=${c.id}`} className={cls}>
                      {chip}
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
