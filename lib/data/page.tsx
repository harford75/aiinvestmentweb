import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AI_USES } from "@/lib/data/uses";
import { slugForTool, TOOL_BY_SLUG, TOOL_PROFILES } from "@/lib/data/tools";
import { COMPARISONS } from "@/lib/data/comparisons";

export function generateStaticParams() {
  return TOOL_PROFILES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOL_BY_SLUG[slug];
  if (!tool) return { title: "Tool — AI Investment Web" };
  return {
    title: `${tool.name} — What AI Can Do For You — AI Investment Web`,
    description: tool.tagline,
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOL_BY_SLUG[slug];
  if (!tool) notFound();

  // Which directory jobs feature this tool, and which map node is its maker.
  const jobs = AI_USES.filter((cat) =>
    cat.tools.some((t) => slugForTool(t.name) === slug),
  );
  const directoryEntry = AI_USES.flatMap((c) => c.tools).find(
    (t) => slugForTool(t.name) === slug && t.node,
  );
  // Alternatives: other tools sharing this tool's first job.
  const alternatives = jobs.length
    ? jobs[0].tools
        .filter((t) => slugForTool(t.name) !== slug)
        .map((t) => TOOL_BY_SLUG[slugForTool(t.name)])
        .filter(Boolean)
    : [];
  const comparisons = COMPARISONS.filter((c) => c.contenders.includes(slug));

  const fact = (label: string, value: string) => (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-300">{value}</p>
    </div>
  );

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href="/what-ai-can-do-for-you"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← What AI Can Do For You
        </Link>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {tool.name}
          </h1>
          <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
            {tool.difficulty} to learn
          </span>
        </div>
        <p className="mt-1.5 text-base leading-relaxed text-emerald-200">
          {tool.tagline}
        </p>

        <div className="mt-5">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Visit {tool.name} ↗
          </a>
          {directoryEntry?.node && (
            <Link
              href={`/?node=${directoryEntry.node}`}
              className="ml-4 text-sm font-medium text-sky-300 transition hover:text-sky-200"
            >
              See {directoryEntry.nodeLabel} on the map →
            </Link>
          )}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-slate-300">
          {tool.about}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {fact("Pricing", tool.pricing)}
          {fact("The free tier, honestly", tool.freeTier)}
          {fact("Best for", tool.bestFor)}
          {fact("Skip it if", tool.skipIf)}
        </div>

        <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-4">
          <p className="text-sm font-semibold text-emerald-200">
            Try this first
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {tool.starter}
          </p>
        </div>

        {jobs.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
              Jobs it does
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {jobs.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/what-ai-can-do-for-you#${cat.id}`}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200 transition hover:border-emerald-300/40"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </section>
        )}

        {alternatives.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
              Also consider
            </h2>
            <div className="mt-3 space-y-2">
              {alternatives.map((alt) => (
                <Link
                  key={alt.slug}
                  href={`/tools/${alt.slug}`}
                  className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-300/30"
                >
                  <span className="text-sm font-semibold text-white">
                    {alt.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-400">
                    {alt.tagline}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {comparisons.length > 0 && (
          <section className="mt-10">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
              Compared head-to-head
            </h2>
            <div className="mt-3 space-y-2">
              {comparisons.map((c) => (
                <Link
                  key={c.slug}
                  href={`/compare/${c.slug}`}
                  className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-300/30"
                >
                  <span className="text-sm font-semibold text-white">
                    {c.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-400">
                    {c.question}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
