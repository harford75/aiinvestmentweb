"use client";

import { useEffect, useState } from "react";

/**
 * Lesson completion is remembered on this device (localStorage) — it works
 * signed-out, which matters because the sign-in gate after Lesson 5 keys
 * off Lesson 5 being completed here.
 */

const KEY = "aiw:completed-lessons:v1";

export function readCompletedLessons(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === "number")
      : [];
  } catch {
    return [];
  }
}

export function useCompletedLessons() {
  const [completed, setCompleted] = useState<number[] | null>(null);

  useEffect(() => {
    setCompleted(readCompletedLessons());
  }, []);

  const toggle = (lessonNumber: number) => {
    setCompleted((prev) => {
      const cur = prev ?? readCompletedLessons();
      const next = cur.includes(lessonNumber)
        ? cur.filter((n) => n !== lessonNumber)
        : [...cur, lessonNumber];
      try {
        window.localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // Storage blocked — in-memory state still updates for this visit.
      }
      return next;
    });
  };

  return { completed, toggle };
}

/** The "Mark complete" button shown at the foot of every lesson. */
export default function LessonCompleteButton({
  lessonNumber,
}: {
  lessonNumber: number;
}) {
  const { completed, toggle } = useCompletedLessons();
  if (completed === null) return null;
  const done = completed.includes(lessonNumber);

  return (
    <div className="mt-10 text-center">
      <button
        onClick={() => toggle(lessonNumber)}
        className={
          done
            ? "rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/15"
            : "rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500"
        }
      >
        {done
          ? `✓ Lesson ${lessonNumber} completed`
          : `Mark Lesson ${lessonNumber} complete`}
      </button>
      <p className="mt-2 text-[11px] text-slate-600">
        {done
          ? "Tap again to undo. Completion is remembered on this device."
          : "When you've read the lesson and tried the quiz, mark it complete."}
      </p>
    </div>
  );
}

/** Small "✓ Completed" tag for the course-home lesson cards. */
export function CompletedTag({ lessonNumber }: { lessonNumber: number }) {
  const { completed } = useCompletedLessons();
  if (!completed?.includes(lessonNumber)) return null;
  return (
    <span className="ml-2 rounded-full border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
      ✓ Completed
    </span>
  );
}
