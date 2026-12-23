import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../api";
import type { AdultUser, Settings } from "./types";

export type Session = { user: AdultUser; update: (patch: Partial<Settings>) => void; signOut: () => void };
export const SessionCtx = createContext<Session | null>(null);

export function useSession(): Session {
  const s = useContext(SessionCtx);
  if (!s) throw new Error("useSession must be used inside the adult portal");
  return s;
}

/** Loads JSON from the adult API. `reload` fetches again without clearing what is on screen. */
export function useLoad<T>(path: string) {
  const [state, setState] = useState<{ path: string; data?: T; error?: Error }>({ path });
  const load = useCallback(async () => {
    try {
      const data = await api<T>(`/api/adult${path}`);
      setState({ path, data });
    } catch (e) {
      setState({ path, error: e instanceof Error ? e : new Error("Could not load this page.") });
    }
  }, [path]);
  useEffect(() => { void load(); }, [load]);
  // Never show the previous page's data under a new address.
  return state.path === path ? { data: state.data, error: state.error, reload: load } : { data: undefined, error: undefined, reload: load };
}

const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/** Single-key shortcuts. They are ignored while typing and when a modifier is held. */
export function useKeys(map: Record<string, (e: KeyboardEvent) => void>, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const on = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || document.querySelector(".sx-dialog")) return;
      const f = map[e.key];
      if (f) { e.preventDefault(); f(e); }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });
}
