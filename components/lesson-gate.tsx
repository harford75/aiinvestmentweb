"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth-context";

/** How many AI 101 lessons anyone can read without an account. */
export const FREE_LESSONS = 5;

/**
 * Course gate: Lessons 1–FREE_LESSONS are open to everyone. From the next
 * lesson on, the visitor must be signed in (a free account) to read on.
 */
export default function LessonGate({
  lessonNumber,
  children,
}: {
  lessonNumber: number;
  children: ReactNode;
}) {
  const { ready, user } = useAuth();

  if (lessonNumber <= FREE_LESSONS) return <>{children}</>;

  if (!ready) {
    return (
      <p className="mt-10 text-sm text-slate-500">Checking your sign-in…</p>
    );
  }

  if (user) return <>{children}</>;

  return (
    <div className="mt-8 rounded-xl border border-sky-400/25 bg-sky-400/[0.06] p-6 text-center sm:p-8">
      <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
        Lesson {lessonNumber} · Members
      </p>
      <h2 className="mt-2 text-xl font-bold text-white">
        Sign in to keep learning
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
        The first {FREE_LESSONS} lessons of AI 101 are free for everyone.
        From Lesson {FREE_LESSONS + 1} on, you just need a free account to
        continue — no paywall, no card.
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
