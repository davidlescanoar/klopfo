import type { Application } from "./types";

const DAY = 86_400_000;
export const FOLLOW_UP_DAYS = 10;

export type TaskKind = "interview" | "travel" | "deadline" | "follow" | "ready";
export interface Task {
  id: string;
  kind: TaskKind;
  app: Application;
  days: number;
}

const last = (app: Application, kind: string) => app.events.findLast((e) => e.kind === kind)?.at;
export const has = (app: Application, kind: string) => app.events.some((e) => e.kind === kind);
export const sentAt = (app: Application) => last(app, "sent");

/** What needs the person, most urgent first. Derived from the applications, never stored. */
export function tasksFor(apps: Application[], postponed: Record<string, string>, now: number): Task[] {
  const tasks: Task[] = [];
  const add = (kind: TaskKind, app: Application, days = 0) => tasks.push({ id: `${kind}:${app.id}`, kind, app, days });

  for (const app of apps) {
    if (app.status === "interview") {
      if (!has(app, "confirmed")) add("interview", app);
      if (app.interviewAt && !has(app, "travelAsked")) add("travel", app);
    }
    if (app.status === "saved") add(app.deadline ? "deadline" : "ready", app);
    if (app.status === "sent" && !has(app, "followedUp")) {
      const days = Math.floor((now - Date.parse(sentAt(app) ?? app.events[0].at)) / DAY);
      if (days >= FOLLOW_UP_DAYS) add("follow", app, days);
    }
  }
  const order: TaskKind[] = ["interview", "deadline", "travel", "follow", "ready"];
  return tasks
    .filter((t) => !postponed[t.id] || Date.parse(postponed[t.id]) <= now)
    .sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
}

export type Group = "turn" | "waiting" | "closed";
export function groupOf(app: Application): Group {
  if (app.status === "rejected" || app.status === "withdrawn") return "closed";
  if (app.status === "sent" || (app.status === "interview" && has(app, "confirmed"))) return "waiting";
  return "turn";
}
