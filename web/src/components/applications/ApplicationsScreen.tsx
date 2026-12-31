"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Fragment, useState } from "react";
import { LOCALES } from "@/i18n";
import { count } from "@/lib/stats";
import { useStore } from "@/lib/store";
import { groupOf, sentAt, type Group } from "@/lib/today";
import { type Application } from "@/lib/types";
import { useWide } from "@/lib/useWide";
import { Icon } from "../Icon";
import { SpilledPlant } from "../drawings/Plant";
import { Card } from "./Card";
import { Detail } from "./Detail";
import { arrived, MailArrived, MailDemo } from "./ForwardedMail";
import { ReportSheet } from "./ReportSheet";

const monthOf = (iso: string) => {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

export function ApplicationsScreen() {
  const { t, lang, world } = useStore();
  const id = useSearchParams().get("app");
  const [month, setMonth] = useState("all");
  const [report, setReport] = useState(false);
  const wide = useWide();
  const [now] = useState(() => Date.now());
  const mail = arrived(world);

  if (id) {
    const app = world.apps.find((a) => a.id === id);
    if (app) return <Detail app={app} />;
    return (
      <div className="page problem">
        <SpilledPlant />
        <h1>{t("detail.notFound")}</h1>
        <Link className="btn pri" href="/applications">
          {t("app.back")}
        </Link>
      </div>
    );
  }
  // An application belongs to the month it was sent, or saved if it was not sent yet.
  const key = (a: Application) => monthOf(sentAt(a) ?? a.events[0].at);
  const months = [...new Set(world.apps.map(key))].sort().reverse();
  const shown = world.apps.filter((a) => month === "all" || key(a) === month);
  const label = (m: string) =>
    new Intl.DateTimeFormat(LOCALES[lang], { month: "long", year: "numeric" }).format(new Date(`${m}-15T12:00:00`));
  return (
    <div className="page">
      <div className="apps-top">
        <h1 className="title">{t("apps.title")}</h1>
        <div className="tools">
          <label className="select">
            <span className="sr">{t("apps.month")}</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)}>
              <option value="all">{t("apps.allMonths")}</option>
              {months.map((m) => (
                <option key={m} value={m}>
                  {label(m)}
                </option>
              ))}
            </select>
            <Icon name="down" />
          </label>
          <button
            className="btn qt"
            aria-label={t("apps.nachweis")}
            onClick={() => {
              setReport(true);
              count("report");
            }}
          >
            <Icon name="file" />
            {t(wide ? "apps.nachweis" : "nachweis.short")}
          </button>
        </div>
      </div>
      <div className="groups">
        {mail && <MailArrived key={mail.id} app={mail} />}
        {wide && <MailDemo />}
        {(["turn", "waiting", "closed"] as Group[]).map((g) => {
          const apps = shown.filter((a) => groupOf(a) === g);
          return (
            <Fragment key={g}>
              <section>
                <h2 className="section">
                  {t(`apps.group.${g}`)}
                  <span className="count">{apps.length}</span>
                </h2>
                {apps.length ? (
                  apps.map((a) => <Card key={a.id} app={a} now={now} />)
                ) : (
                  <p className="none">{t("apps.none")}</p>
                )}
              </section>
              {g === "turn" && !wide && <MailDemo />}
            </Fragment>
          );
        })}
      </div>
      <p className="small touch-only" style={{ margin: "22px 4px 0" }}>
        {t("apps.swipe")}
      </p>
      {report && <ReportSheet apps={shown} onClose={() => setReport(false)} />}
    </div>
  );
}
