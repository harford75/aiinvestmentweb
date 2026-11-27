import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser (client-component) Supabase client — same pattern as marpo-hosted.
 *
 * Uses the public anon key only; Row Level Security on every table is what
 * protects user data. Never use the service-role key here.
 *
 * Unlike the always-configured Marpo project, this site must work with NO
 * Supabase project at all (e.g. a fresh clone). So this module exports a
 * `getClient()` that returns null when the env vars are absent, and every
 * caller falls back to localStorage in that case.
 */

let cached: SupabaseClient | null | undefined;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getClient(): SupabaseClient | null {
  if (cached !== undefined) return cached;
  if (!isSupabaseConfigured()) {
    cached = null;
    return null;
  }
  cached = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
  return cached;
}
