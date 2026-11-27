"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type Company } from "@/lib/data/categories";
import type { UserCompanyInput } from "@/lib/store";

interface AddCompanyFormProps {
  companies: Company[];
  /** Creates the company and resolves with it (including its new id). */
  onAdd: (input: UserCompanyInput) => Promise<Company>;
  onDone: (companyId: string) => void;
  onCancel: () => void;
}

export default function AddCompanyForm({
  companies,
  onAdd,
  onDone,
  onCancel,
}: AddCompanyFormProps) {
  const [name, setName] = useState("");
  const [ticker, setTicker] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [description, setDescription] = useState("");
  const [role, setRole] = useState("");
  const [linkQuery, setLinkQuery] = useState("");
  const [links, setLinks] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const suggestions = useMemo(() => {
    const q = linkQuery.trim().toLowerCase();
    if (!q) return [];
    return companies
      .filter(
        (c) =>
          !links.includes(c.id) &&
          (c.name.toLowerCase().includes(q) ||
            c.ticker.toLowerCase().includes(q)),
      )
      .slice(0, 6);
  }, [linkQuery, companies, links]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Give the company a name.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const created = await onAdd({
        name: name.trim(),
        ticker: isPrivate ? "Private" : ticker.trim().toUpperCase() || "Private",
        category,
        description: description.trim(),
        role: role.trim(),
        links,
      });
      onDone(created.id);
    } catch {
      setError("Something went wrong saving the company. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "w-full rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky-500/60 focus:outline-none";
  const labelCls =
    "mb-1 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase";

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <div>
        <label className={labelCls} htmlFor="ac-name">
          Company name *
        </label>
        <input
          id="ac-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Anduril Industries"
          className={inputCls}
          required
        />
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className={labelCls} htmlFor="ac-ticker">
            Ticker
          </label>
          <input
            id="ac-ticker"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            placeholder="e.g. NVDA"
            disabled={isPrivate}
            className={`${inputCls} disabled:opacity-40`}
          />
        </div>
        <label className="flex items-end gap-2 pb-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={isPrivate}
            onChange={(e) => setIsPrivate(e.target.checked)}
            className="h-4 w-4 accent-sky-500"
          />
          Private company
        </label>
      </div>

      <div>
        <label className={labelCls} htmlFor="ac-category">
          Layer of the stack
        </label>
        <select
          id="ac-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputCls}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls} htmlFor="ac-desc">
          What it does
        </label>
        <textarea
          id="ac-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          placeholder="One or two sentences on what the company does…"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls} htmlFor="ac-role">
          Its role in the AI stack
        </label>
        <input
          id="ac-role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. Supplies cooling systems to GPU data centers"
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls} htmlFor="ac-links">
          Connected companies
        </label>
        <input
          id="ac-links"
          value={linkQuery}
          onChange={(e) => setLinkQuery(e.target.value)}
          placeholder="Search the web to link suppliers, customers, rivals…"
          className={inputCls}
        />
        {suggestions.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {suggestions.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setLinks((prev) => [...prev, c.id]);
                  setLinkQuery("");
                }}
                className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs text-sky-200 transition hover:bg-sky-500/20"
              >
                + {c.name}
              </button>
            ))}
          </div>
        )}
        {links.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {links.map((id) => {
              const c = companies.find((x) => x.id === id);
              if (!c) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                >
                  {c.name}
                  <button
                    type="button"
                    onClick={() =>
                      setLinks((prev) => prev.filter((x) => x !== id))
                    }
                    className="text-slate-400 hover:text-white"
                    aria-label={`Remove link to ${c.name}`}
                  >
                    ✕
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-50"
        >
          {saving ? "Adding…" : "Add to my web"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5"
        >
          Cancel
        </button>
      </div>
      <p className="text-[11px] leading-relaxed text-slate-600">
        Your companies appear only on your own web, marked with a white dot.
      </p>
    </form>
  );
}
