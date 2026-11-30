"use client";

import type { ReactNode } from "react";

/**
 * The AI 101 course is fully open — every lesson is free for everyone, no
 * account and no sign-in (Tristan's call, Nov 29, 2026: the site exists for
 * views, not monetization, and the Lesson 6 sign-in gate was pure friction).
 * This component is now a pass-through kept so lesson pages don't change
 * shape; it renders its children unconditionally.
 */
export default function LessonGate({
  children,
}: {
  lessonNumber: number;
  children: ReactNode;
}) {
  return <>{children}</>;
}
