import type { Metadata } from "next";
import Link from "next/link";
import { AI_USES, USES_UPDATED } from "@/lib/data/uses";
import { slugForTool, TOOL_BY_SLUG } from "@/lib/data/tools";
import { COMPARISONS } from "@/lib/data/comparisons";

export const metadata: Metadata = {
  title: "What AI Can Do For You — AI Investment Web",
  description:
    "The practical guide: the everyday jobs AI can do today — writing, research, images, video, voice, learning, coding, and handing whole errands to a personal agent like Muse — and the actual websites that do each one, with full profiles and head-to-head comparisons.",
};

export default function WhatAiCanDoPage() {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          What AI Can Do For You
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          The <Link href="/learn" className="text-sky-300 underline decoration-sky-500/50 underline-offset-2 transition hover:text-sky-200">AI 101 course</Link>{" "}
          teaches how AI works. This page is the other half: what it can do
          for you, today, organized by the job — and the actual websites
          that do each one. Tap any tool for its full profile: honest
          pricing, what the free tier really allows, and who should skip
          it. Where a tool&apos;s maker is a company on the map, you can
          jump straight to its place on{" "}
          <Link href="/" className="text-sky-300 underline decoration-sky-500/50 underline-offset-2 transition hover:text-sky-200">the web</Link>.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Every site below was live as of {USES_UPDATED}. This industry
          moves fast, so the list is re-checked regularly.
        </p>

        {AI_USES.map((category) => (
          <section key={category.id} id={category.id} className="mt-10 scroll-mt-6">
            <h2 className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">
              {category.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {category.blurb}
            </p>
            <div className="mt-4 space-y-3">
              {category.tools.map((tool) => {
                const slug = slugForTool(tool.name);
                const profile = TOOL_BY_SLUG[slug];
                return (
                  <div
                    key={tool.name}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-300/30"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <Link
                        href={`/tools/${slug}`}
                        className="text-base font-semibold text-white underline decoration-emerald-400/40 underline-offset-4 transition hover:text-emerald-200"
                      >
                        {profile ? profile.name : tool.name}
                      </Link>
                      <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                        {tool.cost}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {tool.best}
                    </p>
                    <p className="mt-2 flex flex-wrap gap-x-4 text-xs">
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-emerald-300 transition hover:text-emerald-200"
                      >
                        Visit the website ↗
                      </a>
                      <Link
                        href={`/tools/${slug}`}
                        className="font-medium text-slate-300 transition hover:text-white"
                      >
                        Full profile →
                      </Link>
                      {tool.node && (
                        <Link
                          href={`/?node=${tool.node}`}
                          className="font-medium text-sky-300 transition hover:text-sky-200"
                        >
                          See {tool.nodeLabel} on the map →
                        </Link>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">
            Head-to-head
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            The famous rivalries, with a straight verdict on each.
          </p>
          <div className="mt-4 space-y-3">
            {COMPARISONS.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="block rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-300/30"
              >
                <span className="text-base font-semibold text-white">
                  {c.title}
                </span>
                <span className="mt-0.5 block text-sm text-slate-400">
                  {c.question}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <p className="mt-12 text-xs leading-relaxed text-slate-600">
          Listings are a starting point, not endorsements, and nothing here
          is sponsored. Prices and features change constantly — check each
          site for the current offer. New to all of this? Start with{" "}
          <Link href="/learn" className="underline decoration-slate-500 underline-offset-2 transition hover:text-slate-400">
            Lesson 1 of AI 101
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
