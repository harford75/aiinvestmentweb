"use client";

import { useEffect } from "react";

/**
 * Remembers the scroll position of the element with the given id in
 * sessionStorage (this visit only) and restores it on mount.
 *
 * Lesson pages scroll inside an inner container, and browsers only
 * restore the window's scroll position on back-navigation — so a reader
 * who tapped "open the web", looked at the map, and came back landed at
 * the top of the lesson. With this, they land at the same spot.
 */
export default function ScrollMemory({
  id,
  storageKey,
}: {
  id: string;
  storageKey: string;
}) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;

    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      const top = parseInt(saved, 10);
      if (!Number.isNaN(top) && top > 0) {
        el.scrollTop = top;
      }
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        sessionStorage.setItem(storageKey, String(el.scrollTop));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [id, storageKey]);

  return null;
}
