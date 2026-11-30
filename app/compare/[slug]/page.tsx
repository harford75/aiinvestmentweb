import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARISON_BY_SLUG, COMPARISONS } from "@/lib/data/comparisons";
import { TOOL_BY_SLUG } from "@/lib/data/tools";

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comparison = COMPARISON_BY_SLUG[slug];
  if (!comparison) return { title: "Comparison — AI Investment Web" };
  return {
    title: `${comparison.title} — AI Investment Web`,
    description: comparison.question,
  };
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = COMPARISON_BY_SLUG[slug];
  if (!comparison) notFound();

  const tools = comparison.contenders
    .map((s) => TOOL_BY_SLUG[s])
    .filter(Boolean);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href="/what-ai-can-do-for-you"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← What AI Can Do For You
        </Link>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {comparison.title}
        </h1>
        <p className="mt-1.5 text-base text-emerald-200">
          {comparison.question}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          {comparison.intro}
        </p>

        <div className="mt-8 space-y-3">
          {comparison.rows.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                {row.label}
              </p>
              <div
                className={`mt-2 grid gap-3 ${
                  tools.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                }`}
              >
                {tools.map((tool, i) => (
                  <div key={tool.slug}>
                    <p className="text-sm font-semibold text-white">
                      {tool.name}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                      {row.values[i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">
            The verdict — pick…
          </h2>
          <div className="mt-3 space-y-2">
            {comparison.picks.map((pick) => {
              const tool = TOOL_BY_SLUG[pick.slug];
              if (!tool) return null;
              return (
                <p
                  key={pick.slug}
                  className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-4 text-sm leading-relaxed text-slate-300"
                >
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="font-semibold text-white underline decoration-emerald-400/40 underline-offset-2 transition hover:text-emerald-200"
                  >
                    {tool.name}
                  </Link>{" "}
                  if {pick.when}
                </p>
              );
            })}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {comparison.bottomLine}
          </p>
        </section>

        <p className="mt-10 text-xs leading-relaxed text-slate-600">
          Prices as of November 2026 and always moving — check each
          tool&apos;s own page for the current offer.
        </p>
      </div>
    </div>
  );
}
