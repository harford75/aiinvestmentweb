"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";
import { LESSONS } from "@/lib/data/lessons";
import { useCompletedLessons } from "@/components/lesson-complete";

/** How many AI 101 lessons anyone can read without an account. */
export const FREE_LESSONS = 5;

/**
 * Course gate for lessons past the free ones:
 *  - Signed in → read on.
 *  - Signed out, but Lesson 5 completed on this device → the
 *    "Sign in to keep learning" wall.
 *  - Signed out and Lesson 5 not finished → no sign-in ask yet; the
 *    visitor is pointed back to finish Lesson 5 first.
 */
export default function LessonGate({
  lessonNumber,
  children,
}: {
  lessonNumber: number;
  children: ReactNode;
}) {
  const { ready, user } = useAuth();
  const { completed } = useCompletedLessons();

  if (lessonNumber <= FREE_LESSONS) return <>{children}</>;
  if (user) return <>{children}</>;

  if (!ready || completed === null) {
    return (
      <p className="mt-10 text-sm text-slate-500">Checking your sign-in…</p>
    );
  }

  const gateLesson = LESSONS.find((l) => l.number === FREE_LESSONS);
  const lesson5Done = completed.includes(FREE_LESSONS);

  if (!lesson5Done) {
    return (
      <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
          Lesson {lessonNumber} · In order
        </p>
        <h2 className="mt-2 text-xl font-bold text-white">
          Finish Lesson {FREE_LESSONS} first
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
          AI 101 builds one lesson at a time. Finish Lesson {FREE_LESSONS}
          {gateLesson ? <> — “{gateLesson.title}”</> : null} and mark it
          complete; after that, continuing from here just takes a free
          sign-in.
        </p>
        <div className="mt-5">
          <Link
            href={gateLesson ? `/learn/${gateLesson.slug}` : "/learn"}
            className="inline-block rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            Go to Lesson {FREE_LESSONS}
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          <Link href="/learn" className="underline decoration-slate-600 underline-offset-2 transition hover:text-slate-300">
            Back to the course home
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-xl border border-sky-400/25 bg-sky-400/[0.06] p-6 text-center sm:p-8">
      <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
        Lesson {lessonNumber} · Members
      </p>
      <h2 className="mt-2 text-xl font-bold text-white">
        Sign in to keep learning
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
        You finished the free lessons — nice work. From here on, you just
        need a free account to continue. No paywall, no card.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          href="/login"
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500"
        >
          Sign in
        </Link>
        <Link
          href="/signup"
          className="rounded-lg border border-sky-500/40 px-4 py-2 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/10"
        >
          Create a free account
        </Link>
      </div>
      <p className="mt-4 text-xs text-slate-500">
        <Link href="/learn" className="underline decoration-slate-600 underline-offset-2 transition hover:text-slate-300">
          Back to the course home
        </Link>
      </p>
    </div>
  );
}
