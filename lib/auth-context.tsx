"use client";

import type { Session, User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getClient, isSupabaseConfigured } from "./supabase/client";

interface AuthState {
  /** False until the initial session check finishes. */
  ready: boolean;
  /** True when NEXT_PUBLIC_SUPABASE_* env vars are set. */
  configured: boolean;
  user: User | null;
  session: Session | null;
  /** Display username from the profiles table / user metadata. */
  username: string | null;
  signUp: (
    email: string,
    password: string,
    username: string,
  ) => Promise<{ error: string | null; needsConfirmation: boolean }>;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

function usernameFrom(user: User | null): string | null {
  if (!user) return null;
  const meta = user.user_metadata as { username?: string } | undefined;
  return meta?.username ?? null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isSupabaseConfigured();
  // With no Supabase project there is no session to wait for: ready at once.
  const [ready, setReady] = useState<boolean>(() => !isSupabaseConfigured());
  const [session, setSession] = useState<Session | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getClient();
    if (!supabase) return;
    let cancelled = false;
    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      setSession(data.session);
      setUsername(usernameFrom(data.session?.user ?? null));
      setReady(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, next) => {
        setSession(next);
        setUsername(usernameFrom(next?.user ?? null));
        setReady(true);
      },
    );
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  // Prefer the profiles-table username when available (source of truth for
  // the display name); fall back to auth metadata.
  useEffect(() => {
    const supabase = getClient();
    const userId = session?.user?.id;
    if (!supabase || !userId) return;
    let cancelled = false;
    supabase
      .from("profiles")
      .select("username")
      .eq("id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled && data?.username) setUsername(data.username as string);
      });
    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  const signUp = useCallback(
    async (email: string, password: string, name: string) => {
      const supabase = getClient();
      if (!supabase) {
        return {
          error:
            "Accounts are not configured on this deployment yet, so sign-up isn't available here. The web and the first five AI 101 lessons are open to everyone.",
          needsConfirmation: false,
        };
      }
      // Friendly pre-check: usernames are unique in profiles. Catching a
      // taken name here beats the raw database error the sign-up would
      // otherwise surface ("Database error saving new user").
      const { data: taken } = await supabase
        .from("profiles")
        .select("id")
        .eq("username", name)
        .maybeSingle();
      if (taken) {
        return {
          error:
            "That username is already taken — please pick a different one.",
          needsConfirmation: false,
        };
      }
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username: name },
          emailRedirectTo:
            typeof window !== "undefined"
              ? `${window.location.origin}/auth/callback`
              : undefined,
        },
      });
      if (error)
        return {
          error: error.message.toLowerCase().includes("database error")
            ? "Something went wrong creating your account — please try again, and if it keeps happening, try a different username."
            : error.message,
          needsConfirmation: false,
        };
      // If a session exists immediately (confirmation disabled), create the
      // profile row now; the DB trigger covers the confirmation flow too.
      if (data.user && data.session) {
        await supabase
          .from("profiles")
          .upsert({ id: data.user.id, username: name });
      }
      return { error: null, needsConfirmation: !data.session };
    },
    [],
  );

  const signIn = useCallback(async (email: string, password: string) => {
    const supabase = getClient();
    if (!supabase) {
      return {
        error:
          "Accounts are not configured on this deployment yet — everything on the web works signed-out.",
      };
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error: error ? error.message : null };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getClient();
    if (supabase) await supabase.auth.signOut();
    setSession(null);
    setUsername(null);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      ready,
      configured,
      user: session?.user ?? null,
      session,
      username,
      signUp,
      signIn,
      signOut,
    }),
    [ready, configured, session, username, signUp, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
