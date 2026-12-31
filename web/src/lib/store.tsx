"use client";

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { PERSONAS } from "@/data/personas";
import { isLang, translate, type MessageKey, type Params } from "@/i18n";
import { count } from "./stats";
import type { EventKind, Lang, PersonaId, Posting, Profile, Status } from "./types";
import * as w from "./world";

const KEY = "klopfo-demo-v2";
const WEEK = 7 * 86_400_000;

// Module-level store: the data lives in this browser only.
let state: w.State | null = null;
const listeners = new Set<() => void>();

/** On a first visit: the language chosen on the landing page, or else the browser's. */
function firstLang(): Lang {
  const chosen = new URLSearchParams(location.search).get("lang");
  const browser = navigator.language.slice(0, 2);
  return isLang(chosen) ? chosen : isLang(browser) ? browser : "en";
}
function load(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function read(): w.State {
  state ??= w.parseState(load()) ?? w.newState(firstLang(), Date.now());
  return state;
}
function write(next: w.State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or full: the demo still works until the page is closed.
  }
  listeners.forEach((listener) => listener());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

interface Toast {
  id: number;
  key: MessageKey;
  undo?: w.State;
}

function useStoreValue(s: w.State) {
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), toast.undo ? 8000 : 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return useMemo(() => {
    const world = s.worlds[s.persona];
    const now = () => new Date().toISOString();
    const notify = (key: MessageKey, undo?: w.State) => setToast({ id: Date.now(), key, undo });
    /** A change without a message drops the pending undo, which would otherwise revert it too. */
    const change = (next: w.World, message?: MessageKey) => {
      write({ ...s, worlds: { ...s.worlds, [s.persona]: next } });
      if (message) notify(message, s);
      else setToast(null);
    };

    return {
      lang: s.lang,
      visited: s.visited,
      persona: s.persona,
      name: PERSONAS[s.persona].name,
      world,
      toast,
      t: (key: MessageKey, params?: Params) => translate(s.lang, key, params),
      notify,
      undo: () => {
        if (!toast?.undo) return;
        // Language is a setting, not a step to undo.
        write({ ...toast.undo, lang: s.lang });
        notify("toast.undone");
      },
      setLang: (lang: Lang) => {
        count("language", { lang });
        write({ ...s, lang });
      },
      setPersona: (persona: PersonaId) => {
        write({ ...s, persona });
        setToast(null);
      },
      markVisited: () => {
        if (!s.visited) write({ ...s, visited: true });
      },
      reset: () => {
        write({ ...w.newState(s.lang, Date.now()), visited: true });
        setToast(null);
      },
      setProfile: (patch: Partial<Profile>) => {
        // Which question, never the answer.
        count("profile", { field: Object.keys(patch).join() });
        change({ ...world, profile: { ...world.profile, ...patch } });
      },
      savePosting: (posting: Posting) => {
        count("save", { job: posting.id });
        change(w.savePosting(world, posting, now()), "toast.saved");
      },
      discardPosting: (id: string) => {
        count("discard", { job: id });
        change(w.discardPosting(world, id), "toast.discarded");
      },
      setStatus: (id: string, status: Status) => {
        count("status", { status });
        change(
          w.setStatus(world, id, status, now()),
          status === "sent" ? "toast.sent" : status === "withdrawn" ? "toast.closed" : "toast.updated",
        );
      },
      reopen: (id: string) => change(w.reopen(world, id), "toast.updated"),
      addEvent: (id: string, kind: EventKind) => change(w.addEvent(world, id, kind, now()), "toast.done"),
      postpone: (taskId: string) =>
        change(w.postpone(world, taskId, new Date(Date.now() + WEEK).toISOString()), "toast.moved"),
      receiveMail: (id: string) => change(w.receiveMail(world, id, now())),
      confirmMail: () => change(w.confirmMail(world)),
      rejectMail: () => {
        change(w.rejectMail(world));
        notify("toast.undone");
      },
    };
  }, [s, toast]);
}

type Store = ReturnType<typeof useStoreValue>;
const StoreContext = createContext<Store | null>(null);

function Ready({ state: s, children }: { state: w.State; children: ReactNode }) {
  const value = useStoreValue(s);
  useEffect(() => {
    document.documentElement.lang = s.lang;
  }, [s.lang]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

/** Saved data exists only in the browser, so the server renders the fallback. */
export function StoreProvider({ fallback, children }: { fallback: ReactNode; children: ReactNode }) {
  const s = useSyncExternalStore(subscribe, read, () => null);
  return s ? <Ready state={s}>{children}</Ready> : fallback;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
