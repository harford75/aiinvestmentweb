import type { Metadata } from "next";
import { NEWS_EDITIONS } from "@/lib/data/news";

export const metadata: Metadata = {
  title: "Daily AI News — AI Investment Web",
  description:
    "The day's AI news ranked by importance, with a one-line note on how each story maps to the companies, layers and resources in the AI Investment Web. Educational only — not financial advice.",
};

export default function NewsPage() {
  const [latest, ...archive] = NEWS_EDITIONS;
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Daily AI News
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          The day&apos;s AI news, ranked by importance — and how each story
          maps to the companies, layers and resources in the web. Updated
          daily by 6 PM ET. Educational only, not financial advice.
        </p>

        {latest && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold tracking-wider text-sky-300 uppercase">
              Latest — {latest.label}
            </h2>
            <ul className="mt-4 space-y-4">
              {latest.items.map((item, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-[15px] leading-relaxed font-medium text-slate-100">
                    <span className="mr-2 font-bold text-sky-400">
                      {i + 1}.
                    </span>
                    {item.headline}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    <span className="font-semibold text-amber-300/90">
                      → Web:{" "}
                    </span>
                    {item.web}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Source:{" "}
                    <a
                      href={item.source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-slate-600 underline-offset-2 transition hover:text-slate-300"
                    >
                      {item.source.name}
                    </a>{" "}
                    · {item.date}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {archive.length > 0 && (
          <section className="mt-12">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
              Earlier editions
            </h2>
            {archive.map((edition) => (
              <div key={edition.date} className="mt-8">
                <h3 className="text-base font-semibold text-white">
                  {edition.label}
                </h3>
                <ul className="mt-3 space-y-3">
                  {edition.items.map((item, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-white/5 bg-white/[0.02] p-4"
                    >
                      <p className="text-sm leading-relaxed font-medium text-slate-200">
                        <span className="mr-2 font-bold text-sky-400/80">
                          {i + 1}.
                        </span>
                        {item.headline}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                        <span className="font-semibold text-amber-300/70">
                          → Web:{" "}
                        </span>
                        {item.web}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        Source:{" "}
                        <a
                          href={item.source.url}
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-slate-700 underline-offset-2 transition hover:text-slate-400"
                        >
                          {item.source.name}
                        </a>{" "}
                        · {item.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
