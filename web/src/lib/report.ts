import { formatDate, translate } from "../i18n/index.ts";
import { sentAt } from "./today.ts";
import type { Application, Status } from "./types.ts";

export type ReportStatus = Exclude<Status, "saved">;
export interface ReportRow {
  id: string;
  date: string;
  company: string;
  title: string;
  titleLang: Application["textLang"];
  status: ReportStatus;
  result: string;
}

/** A German office reads this list, so it is always in German, whatever the interface language. */
export function reportRows(apps: Application[]): ReportRow[] {
  return apps
    .flatMap((app) => {
      const sent = sentAt(app);
      return sent && app.status !== "saved" ? [{ app, sent, status: app.status }] : [];
    })
    .sort((a, b) => a.sent.localeCompare(b.sent))
    .map(({ app, sent, status }) => ({
      id: app.id,
      date: formatDate("de", sent, "full"),
      company: app.company,
      title: app.title,
      titleLang: app.textLang,
      status,
      result: translate("de", `report.${status}`),
    }));
}
