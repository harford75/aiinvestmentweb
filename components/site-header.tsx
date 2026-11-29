"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function SiteHeader() {
  const { ready, configured, user, username, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`flex-1 rounded-lg px-2 py-1.5 text-center text-[13px] whitespace-nowrap transition sm:flex-none sm:px-3 sm:text-sm ${
        pathname === href
          ? "bg-white/10 font-semibold text-white"
          : "text-slate-300 hover:bg-white/5 hover:text-white"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="relative z-30 flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-white/10 bg-slate-950/90 px-3 py-2.5 backdrop-blur sm:flex-nowrap sm:gap-3 sm:px-5">
      <Link href="/" className="flex shrink-0 items-center gap-2.5">
        <span className="relative flex h-8 w-8 items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-sky-500/25 blur-[6px]" />
          <svg viewBox="0 0 32 32" className="relative h-8 w-8" aria-hidden>
            <circle cx="16" cy="16" r="3.2" fill="#f8fafc" />
            <g stroke="#7dd3fc" strokeWidth="1.1" opacity="0.85">
              <line x1="16" y1="16" x2="16" y2="4" />
              <line x1="16" y1="16" x2="26" y2="10" />
              <line x1="16" y1="16" x2="27" y2="21" />
              <line x1="16" y1="16" x2="19" y2="28" />
              <line x1="16" y1="16" x2="8" y2="26" />
              <line x1="16" y1="16" x2="5" y2="17" />
              <line x1="16" y1="16" x2="8" y2="6" />
              <line x1="16" y1="4" x2="26" y2="10" />
              <line x1="27" y1="21" x2="19" y2="28" />
              <line x1="5" y1="17" x2="8" y2="26" />
            </g>
            <g fill="#e0f2fe">
              <circle cx="16" cy="4" r="1.8" />
              <circle cx="26" cy="10" r="1.8" />
              <circle cx="27" cy="21" r="1.8" />
              <circle cx="19" cy="28" r="1.8" />
              <circle cx="8" cy="26" r="1.8" />
              <circle cx="5" cy="17" r="1.8" />
              <circle cx="8" cy="6" r="1.8" />
            </g>
          </svg>
        </span>
        <span className="leading-tight">
          <span className="block text-[13px] font-bold tracking-tight whitespace-nowrap text-white sm:text-[15px]">
            AI Investment Web
          </span>
          <span className="hidden text-[10.5px] text-slate-500 sm:block">
            aiinvestmentweb.com
          </span>
        </span>
      </Link>

      <nav className="order-3 flex w-full items-center gap-1 sm:order-none sm:ml-4 sm:w-auto">
        {navLink("/", "The Web")}
        {navLink("/strategies", "Strategies")}
        {navLink("/news", "News")}
        {navLink("/learn", "Learn AI")}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {!ready ? null : !configured ? (
          <span
            className="hidden rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400 md:block"
            title="This deployment has no Supabase project connected yet"
          >
            Demo mode — data saves in this browser
          </span>
        ) : user ? (
          <>
            <span className="hidden text-sm text-slate-300 sm:block">
              <span className="text-slate-500">Signed in as </span>
              <span className="font-semibold text-white">
                {username ?? user.email}
              </span>
            </span>
            <button
              onClick={async () => {
                await signOut();
                router.refresh();
              }}
              className="rounded-lg border border-white/15 px-2.5 py-1.5 text-[13px] whitespace-nowrap text-slate-200 transition hover:bg-white/5 sm:px-3 sm:text-sm"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-lg px-2 py-1.5 text-[13px] whitespace-nowrap text-slate-200 transition hover:bg-white/5 sm:px-3 sm:text-sm"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-sky-600 px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-white transition hover:bg-sky-500 sm:px-3 sm:text-sm"
            >
              Create account
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
