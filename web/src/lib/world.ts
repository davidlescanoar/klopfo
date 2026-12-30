import { PERSONAS, seedApplications } from "../data/personas.ts";
import type { Application, EventKind, Lang, PersonaId, Posting, Profile, Status } from "./types.ts";

/**
 * Every change to the demo data, as pure functions: they receive the time, never read it,
 * and return a new value. The React store only wires them to the screen and to storage.
 */

/** Each example person has their own profile and applications. */
export interface World {
  profile: Profile;
  apps: Application[];
  discarded: string[];
  /** Task id to the date it should come back. */
  postponed: Record<string, string>;
  mail: { appId: string; confirmed: boolean } | null;
}

export interface State {
  lang: Lang;
  visited: boolean;
  persona: PersonaId;
  worlds: Record<PersonaId, World>;
}

const EVENT_FOR: Record<Status, EventKind> = {
  saved: "saved",
  sent: "sent",
  interview: "invited",
  offer: "offer",
  rejected: "rejected",
  withdrawn: "withdrawn",
};
const OPEN_STATUS: Partial<Record<EventKind, Status>> = {
  saved: "saved",
  sent: "sent",
  invited: "interview",
  offer: "offer",
};

export const newWorld = (persona: PersonaId, now: number): World => ({
  profile: PERSONAS[persona].profile,
  apps: seedApplications(persona, now),
  discarded: [],
  postponed: {},
  mail: null,
});

export const newState = (lang: Lang, now: number): State => ({
  lang,
  visited: false,
  persona: "lucia",
  worlds: { lucia: newWorld("lucia", now), arjun: newWorld("arjun", now) },
});

const updateApp = (world: World, id: string, change: (app: Application) => Application): World => ({
  ...world,
  apps: world.apps.map((app) => (app.id === id ? change(app) : app)),
});

export function savePosting(world: World, posting: Posting, at: string): World {
  if (world.apps.some((app) => app.id === posting.id)) return world;
  const { id, company, title, titleTr, textLang, city } = posting;
  return {
    ...world,
    discarded: world.discarded.filter((other) => other !== id),
    apps: [
      { id, company, title, titleTr, textLang, city, status: "saved", events: [{ kind: "saved", at }] },
      ...world.apps,
    ],
  };
}

export const discardPosting = (world: World, id: string): World =>
  world.discarded.includes(id) ? world : { ...world, discarded: [...world.discarded, id] };

export const addEvent = (world: World, id: string, kind: EventKind, at: string): World =>
  updateApp(world, id, (app) => ({ ...app, events: [...app.events, { kind, at }] }));

export const setStatus = (world: World, id: string, status: Status, at: string): World =>
  updateApp(addEvent(world, id, EVENT_FOR[status], at), id, (app) => ({ ...app, status }));

/** Removes the closing step instead of adding a new one, so the date it was sent stays true. */
export const reopen = (world: World, id: string): World =>
  updateApp(world, id, (app) => {
    const events = app.events.filter((e) => e.kind !== "withdrawn" && e.kind !== "rejected");
    const last = events.findLast((e) => OPEN_STATUS[e.kind]);
    return { ...app, events, status: (last && OPEN_STATUS[last.kind]) ?? "saved" };
  });

export const postpone = (world: World, taskId: string, until: string): World => ({
  ...world,
  postponed: { ...world.postponed, [taskId]: until },
});

export function receiveMail(world: World, id: string, at: string): World {
  const sent = addEvent(setStatus(world, id, "sent", at), id, "confirmation", at);
  return {
    ...updateApp(sent, id, (app) => ({ ...app, proof: `Eingangsbestaetigung_${app.company.split(" ")[0]}.pdf` })),
    mail: { appId: id, confirmed: false },
  };
}

export const confirmMail = (world: World): World =>
  world.mail ? { ...world, mail: { ...world.mail, confirmed: true } } : world;

export function rejectMail(world: World): World {
  if (!world.mail) return world;
  const restored = updateApp(world, world.mail.appId, (app) => {
    const next: Application = {
      ...app,
      status: "saved",
      events: app.events.filter((e) => e.kind !== "sent" && e.kind !== "confirmation"),
    };
    delete next.proof;
    return next;
  });
  return { ...restored, mail: null };
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isWorld = (value: unknown): value is World =>
  isObject(value) &&
  isObject(value.profile) &&
  Array.isArray(value.apps) &&
  Array.isArray(value.discarded) &&
  isObject(value.postponed);

/** Reads saved data. Anything unexpected returns null, and the demo starts again. */
export function parseState(raw: string | null): State | null {
  let value: unknown;
  try {
    value = JSON.parse(raw ?? "null");
  } catch {
    return null;
  }
  if (!isObject(value) || !isObject(value.worlds)) return null;
  const valid =
    ["es", "en", "de"].includes(value.lang as string) &&
    typeof value.visited === "boolean" &&
    Object.hasOwn(PERSONAS, value.persona as string) &&
    isWorld(value.worlds.lucia) &&
    isWorld(value.worlds.arjun);
  return valid ? (value as unknown as State) : null;
}
