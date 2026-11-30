"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { configured, signIn, signUp } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const isSignup = mode === "signup";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    if (isSignup) {
      if (username.trim().length < 2) {
        setError("Pick a username of at least 2 characters.");
        setBusy(false);
        return;
      }
      const res = await signUp(email.trim(), password, username.trim());
      if (res.error) {
        setError(res.error);
      } else if (res.needsConfirmation) {
        setNotice(
          "Account created — check your email for a confirmation link, then sign in.",
        );
      } else {
        router.push("/");
        router.refresh();
      }
    } else {
      const res = await signIn(email.trim(), password);
      if (res.error) {
        setError(res.error);
      } else {
        router.push("/");
        router.refresh();
      }
    }
    setBusy(false);
  };

  // text-base (16px) on mobile: iOS Safari auto-zooms into any input under
  // 16px on focus and stays zoomed, which made the page look cut off.
  const inputCls =
    "w-full rounded-lg border border-white/10 bg-slate-900 px-3.5 py-2.5 text-base text-slate-100 placeholder:text-slate-600 focus:border-sky-500/60 focus:outline-none sm:text-sm";
  const labelCls =
    "mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-500 uppercase";

  return (
    <div className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
      <h1 className="text-2xl font-bold text-slate-50">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {isSignup
          ? "An account lets you continue the AI 101 course past Lesson 5 — the first five lessons are free for everyone, and an account unlocks the rest as new lessons arrive."
          : "Sign in to continue AI 101 past Lesson 5 and pick up right where you left off."}
      </p>

      {!configured && (
        <p className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200/80">
          Accounts are not switched on for this deployment yet (no Supabase
          project is connected). The web and the first five AI 101 lessons
          work without an account.
        </p>
      )}

      <form onSubmit={submit} className="mt-6 space-y-4">
        {isSignup && (
          <div>
            <label className={labelCls} htmlFor="auth-username">
              Username
            </label>
            <input
              id="auth-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="How you'll appear on the site"
              autoComplete="username"
              className={inputCls}
              required
            />
          </div>
        )}
        <div>
          <label className={labelCls} htmlFor="auth-email">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="auth-password">
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={isSignup ? "At least 6 characters" : "Your password"}
            autoComplete={isSignup ? "new-password" : "current-password"}
            className={inputCls}
            required
            minLength={6}
          />
        </div>

        {error && (
          <p className="rounded-lg border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-300">
            {error}
          </p>
        )}
        {notice && (
          <p className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-emerald-300">
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || !configured}
          className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy
            ? "Please wait…"
            : isSignup
              ? "Create account"
              : "Sign in"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        {isSignup ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-sky-400 underline">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New here?{" "}
            <Link href="/signup" className="text-sky-400 underline">
              Create an account
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
