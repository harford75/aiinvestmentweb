import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Quiz from "@/components/quiz";
import LessonGate from "@/components/lesson-gate";
import LessonCompleteButton from "@/components/lesson-complete";
import ScrollMemory from "@/components/scroll-memory";
import { LESSONS, type LessonBlock } from "@/lib/data/lessons";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) return { title: "Learn AI — AI Investment Web" };
  return {
    title: `Lesson ${lesson.number}: ${lesson.title} — AI 101 — AI Investment Web`,
    description: lesson.subtitle,
  };
}

// Minimal rich text: **bold** and *italic* inside lesson copy.
function rich(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return (
        <strong key={i} className="font-semibold text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith("*") && part.endsWith("*"))
      return <em key={i}>{part.slice(1, -1)}</em>;
    return <span key={i}>{part}</span>;
  });
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "part":
      return (
        <h2 className="mt-10 flex items-baseline gap-3 text-lg font-semibold text-white first:mt-0">
          <span className="flex-1">{block.title}</span>
          {block.minutes > 0 && (
            <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-400">
              ~{block.minutes} min
            </span>
          )}
        </h2>
      );
    case "p":
      return (
        <p className="mt-3.5 text-[15px] leading-relaxed text-slate-300">
          {rich(block.text)}
        </p>
      );
    case "list":
      return (
        <ul className="mt-3.5 space-y-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-[15px] leading-relaxed text-slate-300"
            >
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/70" />
              <span>{rich(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "term":
      return (
        <div className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-4">
          <p className="text-sm font-semibold text-amber-200">
            Key term — {block.term}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {rich(block.definition)}
          </p>
        </div>
      );
    case "map":
      return (
        <div className="mt-4 rounded-xl border border-sky-400/25 bg-sky-400/[0.06] p-4">
          <p className="text-sm font-semibold text-sky-300">
            On the map{" "}
            <Link href={block.node ? `/?node=${block.node}` : "/"} className="font-normal underline decoration-sky-500/50 underline-offset-2 transition hover:text-sky-200">
              open the web →
            </Link>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            {rich(block.text)}
          </p>
        </div>
      );
    case "quiz":
      return (
        <div className="mt-4">
          <Quiz
            question={block.question}
            options={block.options}
            answer={block.answer}
            explanation={block.explanation}
          />
        </div>
      );
  }
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) notFound();
  const lesson = LESSONS[idx];
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;

  return (
    <div id="lesson-scroll" className="min-h-0 flex-1 overflow-y-auto">
      <ScrollMemory
        id="lesson-scroll"
        storageKey={`aiw:lesson-scroll:${lesson.slug}`}
      />
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Link
          href="/learn"
          className="text-sm text-slate-400 transition hover:text-white"
        >
          ← AI 101 course home
        </Link>

        <LessonGate lessonNumber={lesson.number}>
        <p className="mt-6 text-xs font-semibold tracking-wider text-sky-300 uppercase">
          Lesson {lesson.number} · ~{lesson.minutes} minutes
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-400">
          {lesson.subtitle}
        </p>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
          <p className="text-sm font-semibold text-white">
            By the end of this lesson, you can:
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {lesson.objectives.map((obj, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-300"
              >
                <span className="text-emerald-300">✓</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-2">
          {lesson.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        <LessonCompleteButton lessonNumber={lesson.number} />

        <div className="mt-12 border-t border-white/10 pt-6">
          {next ? (
            <Link
              href={`/learn/${next.slug}`}
              className="block rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-sky-400/40 hover:bg-white/[0.05]"
            >
              <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                Next — Lesson {next.number}
              </p>
              <p className="mt-1 text-base font-semibold text-white">
                {next.title} →
              </p>
            </Link>
          ) : lesson.nextTitle ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-5">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Next — Lesson {lesson.number + 1}
              </p>
              <p className="mt-1 text-base font-semibold text-slate-300">
                {lesson.nextTitle}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                This lesson unlocks when you&apos;re ready — just ask for it.
              </p>
            </div>
          ) : null}

          <div className="mt-4 flex items-center justify-between gap-3">
            {prev ? (
              <Link
                href={`/learn/${prev.slug}`}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                ← Lesson {prev.number}: {prev.title}
              </Link>
            ) : (
              <span />
            )}
            <Link
              href="/learn"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Course home
            </Link>
          </div>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-slate-600">
          Educational only — this course explains how AI works; it is not
          financial advice.
        </p>
        </LessonGate>
      </div>
    </div>
  );
}
