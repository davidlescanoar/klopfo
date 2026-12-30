import { formatDate, translate } from "../i18n/index.ts";
import { sentAt, type TaskKind } from "./today.ts";
import type { Application, Lang } from "./types.ts";

export type DraftKind = Extract<TaskKind, "interview" | "travel" | "follow">;

/** A message for a company: in the language of the posting, unless the person chooses another. */
export function draftText(kind: DraftKind, app: Application, name: string, lang: Lang = app.textLang): string {
  const iso = kind === "follow" ? sentAt(app) : app.interviewAt;
  const date = iso ? formatDate(lang, iso, kind === "interview" ? "time" : "long") : translate(lang, "today.noDate");
  return translate(lang, `draft.${kind}`, { name, date, title: app.title });
}
