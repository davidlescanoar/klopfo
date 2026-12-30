"use client";

import { translate } from "@/i18n";
import { reportRows } from "@/lib/report";
import { useStore } from "@/lib/store";
import { type Application } from "@/lib/types";
import { Sheet } from "../Sheet";

const COLUMNS = ["date", "company", "job", "result"] as const;

export function ReportSheet({ apps, onClose }: { apps: Application[]; onClose: () => void }) {
  const { t, lang, name } = useStore();
  const rows = reportRows(apps);
  const statuses = [...new Map(rows.map((r) => [r.status, r.result]))];
  return (
    <Sheet title={t("nachweis.title")} onClose={onClose} large>
      <p className="sheet-lead" style={{ marginBottom: 6 }}>
        {t("nachweis.about")}
      </p>
      <p className="small">{t("nachweis.sample")}</p>
      {rows.length === 0 ? (
        <p style={{ marginTop: 16 }}>{t("nachweis.empty")}</p>
      ) : (
        <>
          <div className="paper" lang="de">
            <h3>Nachweis der Eigenbemühungen</h3>
            <p className="owner">{name}</p>
            <table>
              <thead>
                <tr>
                  {COLUMNS.map((k) => (
                    <th key={k} scope="col">
                      {translate("de", `nachweis.${k}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>{r.date}</td>
                    <td>{r.company}</td>
                    <td lang={r.titleLang}>{r.title}</td>
                    <td>{r.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {lang !== "de" && (
            <section className="glossary">
              <h3>{t("nachweis.words")}</h3>
              <p className="small">{t("nachweis.german")}</p>
              <dl>
                {COLUMNS.map((k) => (
                  <div key={k} className="column">
                    <dt lang="de">{translate("de", `nachweis.${k}`)}</dt>
                    <dd>{t(`nachweis.${k}`)}</dd>
                  </div>
                ))}
                {statuses.map(([status, german]) => (
                  <div key={status}>
                    <dt lang="de">{german}</dt>
                    <dd>{t(`report.${status}`)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </>
      )}
    </Sheet>
  );
}
