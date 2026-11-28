import type { Metadata } from "next";
import Link from "next/link";
import { COURSE_BLURB, COURSE_SYLLABUS, COURSE_TITLE, GLOSSARY, LESSONS } from "@/lib/data/lessons";
import { CompletedTag } from "@/components/lesson-complete";

export const metadata: Metadata = {
  title: "Learn AI — AI 101 Course — AI Investment Web",
  description:
    "A beginner's college-style course in how AI actually works: plain language, 30-minute lessons, key terms, and self-checks — each lesson tied to the companies and layers on the AI Investment Web map.",
};

export default function LearnPage() {
  const published = new Set(LESSONS.map((l) => l.number));
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {COURSE_TITLE}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {COURSE_BLURB}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          New lessons are added one at a time — finish one, ask for the next.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Lessons 1–5 are free for everyone. From Lesson 6 on, you&apos;ll
          need a free account to keep going — no paywall, just a sign-in.
        </p>

        <section className="mt-8">
          <h2 className="text-sm font-semibold tracking-wider text-sky-300 uppercase">
            Lessons
          </h2>
          <div className="mt-4 space-y-4">
            {LESSONS.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/learn/${lesson.slug}`}
                className="block rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-sky-400/40 hover:bg-white/[0.05]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    Lesson {lesson.number}
                  </p>
                  <p className="shrink-0 text-xs text-slate-500">
                    ~{lesson.minutes} minutes
                    <CompletedTag lessonNumber={lesson.number} />
                    {lesson.number > 5 && (
                      <span className="ml-2 rounded-full border border-sky-400/30 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                        Sign in required
                      </span>
                    )}
                  </p>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  {lesson.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {lesson.subtitle}
                </p>
                <p className="mt-3 text-sm font-medium text-sky-300">
                  Start the lesson →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
            Course syllabus
          </h2>
          <ul className="mt-4 divide-y divide-white/5 rounded-xl border border-white/10 bg-white/[0.02]">
            {COURSE_SYLLABUS.map((item) => {
              const live = published.has(item.number);
              const lesson = LESSONS.find((l) => l.number === item.number);
              const row = (
                <div className="flex items-center gap-3 px-4 py-3">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      live
                        ? "bg-sky-500/20 text-sky-300"
                        : "bg-white/5 text-slate-500"
                    }`}
                  >
                    {item.number}
                  </span>
                  <span
                    className={`text-sm ${live ? "text-slate-100" : "text-slate-500"}`}
                  >
                    {item.title}
                  </span>
                  <span className="ml-auto shrink-0 text-xs text-slate-500">
                    {live ? "Available" : "Coming"}
                  </span>
                </div>
              );
              return (
                <li key={item.number}>
                  {live && lesson ? (
                    <Link href={`/learn/${lesson.slug}`} className="block transition hover:bg-white/[0.03]">
                      {row}
                    </Link>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase">
            Glossary — key terms so far
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {GLOSSARY.map((g) => (
              <div
                key={g.term}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <p className="text-sm font-semibold text-amber-200">{g.term}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {g.definition}
                </p>
                <p className="mt-2 text-[11px] text-slate-600">
                  Lesson {g.lesson}
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-12 text-xs leading-relaxed text-slate-600">
          Educational only — this course explains how AI works; it is not
          financial advice and nothing here is a recommendation to buy or sell
          any security.
        </p>
      </div>
    </div>
  );
}
