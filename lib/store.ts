import type { Company } from "./data/categories";
import { getClient } from "./supabase/client";

/**
 * User data: companies a user adds to their own web, and personal notes
 * attached to any node.
 *
 * Two backends, same API:
 *  - Supabase (when configured AND the user is signed in): rows in
 *    `user_companies` / `user_notes`, protected by row-level security.
 *  - localStorage (otherwise): keys below. This keeps the features fully
 *    demonstrable before a Supabase project exists.
 */

export interface UserCompanyInput {
  name: string;
  ticker: string;
  category: string;
  description: string;
  role: string;
  links: string[];
}

const LS_COMPANIES = "aiw:user-companies:v1";
const LS_NOTES = "aiw:user-notes:v1";

function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "company"
  );
}

// ---------------------------------------------------------------- localStorage

function readLocalCompanies(): Company[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LS_COMPANIES);
    return raw ? (JSON.parse(raw) as Company[]) : [];
  } catch {
    return [];
  }
}

function writeLocalCompanies(companies: Company[]): void {
  try {
    window.localStorage.setItem(LS_COMPANIES, JSON.stringify(companies));
  } catch {
    // Storage full/blocked — the in-memory state still updates.
  }
}

function readLocalNotes(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LS_NOTES);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function writeLocalNotes(notes: Record<string, string>): void {
  try {
    window.localStorage.setItem(LS_NOTES, JSON.stringify(notes));
  } catch {
    // See above.
  }
}

// ---------------------------------------------------------------- public API

export async function loadUserCompanies(userId: string | null): Promise<Company[]> {
  const supabase = getClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_companies")
      .select("id, name, ticker, category, description, role, links")
      .order("created_at", { ascending: true });
    if (!error && data) {
      return data.map((row) => ({
        id: row.id as string,
        name: row.name as string,
        ticker: row.ticker as string,
        category: row.category as string,
        description: row.description as string,
        role: row.role as string,
        investmentAngle: "Added by you — this is your own entry on your web.",
        links: (row.links as string[]) ?? [],
      }));
    }
  }
  return readLocalCompanies();
}

export async function addUserCompany(
  userId: string | null,
  input: UserCompanyInput,
): Promise<Company> {
  const supabase = getClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_companies")
      .insert({
        user_id: userId,
        name: input.name,
        ticker: input.ticker || "Private",
        category: input.category,
        description: input.description,
        role: input.role,
        links: input.links,
      })
      .select("id")
      .single();
    if (!error && data) {
      return {
        id: data.id as string,
        ...input,
        ticker: input.ticker || "Private",
        investmentAngle: "Added by you — this is your own entry on your web.",
      };
    }
    // Fall through to local storage if the insert failed (e.g. schema not run yet).
  }
  const existing = readLocalCompanies();
  let id = `user-${slugify(input.name)}`;
  let n = 2;
  while (existing.some((c) => c.id === id)) id = `user-${slugify(input.name)}-${n++}`;
  const company: Company = {
    id,
    ...input,
    ticker: input.ticker || "Private",
    investmentAngle: "Added by you — this is your own entry on your web.",
  };
  writeLocalCompanies([...existing, company]);
  return company;
}

export async function deleteUserCompany(
  userId: string | null,
  companyId: string,
): Promise<void> {
  const supabase = getClient();
  if (supabase && userId) {
    await supabase.from("user_companies").delete().eq("id", companyId);
  }
  writeLocalCompanies(readLocalCompanies().filter((c) => c.id !== companyId));
}

export async function loadNotes(
  userId: string | null,
): Promise<Record<string, string>> {
  const supabase = getClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from("user_notes")
      .select("node_id, note");
    if (!error && data) {
      const out: Record<string, string> = {};
      for (const row of data) out[row.node_id as string] = row.note as string;
      return out;
    }
  }
  return readLocalNotes();
}

export async function saveNote(
  userId: string | null,
  nodeId: string,
  note: string,
): Promise<void> {
  const supabase = getClient();
  if (supabase && userId) {
    if (note.trim()) {
      await supabase
        .from("user_notes")
        .upsert(
          { user_id: userId, node_id: nodeId, note },
          { onConflict: "user_id,node_id" },
        );
    } else {
      await supabase
        .from("user_notes")
        .delete()
        .eq("user_id", userId)
        .eq("node_id", nodeId);
    }
  }
  const notes = readLocalNotes();
  if (note.trim()) notes[nodeId] = note;
  else delete notes[nodeId];
  writeLocalNotes(notes);
}
