import type { Metadata } from "next";
import Link from "next/link";
import { AI_USES, USES_UPDATED } from "@/lib/data/uses";

export const metadata: Metadata = {
  title: "What AI Can Do For You — AI Investment Web",
  description:
    "The practical guide: the everyday jobs AI can do today — writing, research, images, video, voice, learning, coding, and more — and the actual websites that do each one.",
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
          that do each one. Where a tool&apos;s maker is a company on the
          map, you can jump straight to its place on{" "}
          <Link href="/" className="text-sky-300 underline decoration-sky-500/50 underline-offset-2 transition hover:text-sky-200">the web</Link>.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Every site below was live as of {USES_UPDATED}. This industry
          moves fast, so the list is re-checked regularly.
        </p>

        {AI_USES.map((category) => (
          <section key={category.id} className="mt-10">
            <h2 className="text-sm font-semibold tracking-wider text-emerald-300 uppercase">
              {category.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              {category.blurb}
            </p>
            <div className="mt-4 space-y-3">
              {category.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-300/30"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-white underline decoration-emerald-400/40 underline-offset-4 transition hover:text-emerald-200"
                    >
                      {tool.name} ↗
                    </a>
                    <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-400">
                      {tool.cost}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {tool.best}
                  </p>
                  {tool.node && (
                    <p className="mt-2 text-xs">
                      <Link
                        href={`/?node=${tool.node}`}
                        className="font-medium text-sky-300 transition hover:text-sky-200"
                      >
                        See {tool.nodeLabel} on the map →
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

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
