import { formatDate, LOCALES, translate } from "../i18n/index.ts";
import { sentAt } from "./today.ts";
import type { Application, Lang } from "./types.ts";

/** Calendar days, so something from 23:50 is "yesterday" at 00:10. Noon avoids clock changes. */
function daysBetween(iso: string, now: number): number {
  const noon = (time: number) => new Date(time).setHours(12, 0, 0, 0);
  return Math.round((noon(Date.parse(iso)) - noon(now)) / 86_400_000);
}

const relative = (iso: string, lang: Lang, now: number) =>
  new Intl.RelativeTimeFormat(LOCALES[lang], { numeric: "auto" }).format(daysBetween(iso, now), "day");

/** The one date worth showing on a card: what is coming, or how long it has been. */
export function cardWhen(app: Application, lang: Lang, now: number): string {
  if (app.status === "interview" && app.interviewAt) return formatDate(lang, app.interviewAt, "compact");
  if (app.status === "saved" && app.deadline)
    return translate(lang, "apps.deadline", { date: formatDate(lang, app.deadline) });
  if (app.status === "saved") return relative(app.events[0].at, lang, now);
  if (app.status === "sent") return relative(sentAt(app) ?? app.events[0].at, lang, now);
  return formatDate(lang, app.events[app.events.length - 1].at);
}
