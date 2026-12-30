"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/i18n";
import { useStore } from "@/lib/store";
import { useFocusOnOpen } from "@/lib/useFocusOnOpen";
import { groupOf, has, sentAt } from "@/lib/today";
import { type Application, type Status } from "@/lib/types";
import { CompanyMark } from "../CompanyMark";
import { DraftSheet } from "../DraftSheet";
import { Icon, type IconName } from "../Icon";
import { StatusTag } from "./StatusTag";

export function Detail({ app }: { app: Application }) {
  const { t, lang, setStatus, reopen } = useStore();
  const [draft, setDraft] = useState(false);
  const heading = useFocusOnOpen(app.id);
  const closed = groupOf(app) === "closed";
  const next = closed
    ? "closed"
    : app.status === "interview" && has(app, "confirmed")
      ? "confirmed"
      : (app.status as "saved" | "sent" | "interview" | "offer");
  const options: Status[] =
    app.status === "saved" ? [] : (["interview", "offer", "rejected"] as Status[]).filter((s) => s !== app.status);
  const documents: [IconName, string, string][] = [
    ["file", t(sentAt(app) ? "detail.cvSent" : "detail.cv"), app.cv ?? t("detail.noCv")],
    ["mail", t("detail.proof"), app.proof ?? t("detail.noProof")],
  ];
  return (
    <div className="page detail">
      <Link className="rnd back" href="/applications">
        <Icon name="back" />
        <span>{t("apps.title")}</span>
      </Link>
      <header className="detail-head">
        <CompanyMark company={app.company} />
        <h1 ref={heading} tabIndex={-1}>
          {app.company}
        </h1>
        <p>
          {app.titleTr[lang]}, {app.city}
        </p>
        <p className="small" lang={app.textLang}>
          {app.title}
        </p>
        <StatusTag app={app} />
      </header>
      <div className="two">
        <div>
          <section className="card step">
            <h2>{t("detail.nextStep")}</h2>
            <p>
              {t(`detail.next.${next}`, {
                date: app.interviewAt ? formatDate(lang, app.interviewAt, "time") : t("today.noDate"),
              })}
            </p>
            {app.status === "saved" && (
              <button className="btn pri wide" onClick={() => setStatus(app.id, "sent")}>
                {t("action.markSent")}
              </button>
            )}
            {next === "interview" && (
              <button className="btn pri wide" onClick={() => setDraft(true)}>
                {t("today.interview.action")}
              </button>
            )}
            {closed && (
              <button className="btn qt wide" onClick={() => reopen(app.id)}>
                {t("action.reopen")}
              </button>
            )}
          </section>
          <section>
            <h2 className="section">{t("detail.documents")}</h2>
            <ul className="card list docs">
              {documents.map(([icon, label, value]) => (
                <li className="row" key={icon}>
                  <span className="chip">
                    <Icon name={icon} />
                  </span>
                  <span className="text">
                    <b>{label}</b>
                    <span className="why">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div>
          <section>
            <h2 className="section">{t("detail.timeline")}</h2>
            <ol className="timeline">
              {app.events.map((e, i) => (
                <li key={i}>
                  <time dateTime={e.at}>{formatDate(lang, e.at)}</time>
                  {t(`event.${e.kind}`)}
                </li>
              ))}
            </ol>
          </section>
          {!closed && (
            <section>
              <h2 className="section">{t("detail.change")}</h2>
              <div className="change">
                {options.map((s) => (
                  <button key={s} className="btn qt" onClick={() => setStatus(app.id, s)}>
                    {t(`apps.status.${s}`)}
                  </button>
                ))}
                <button className="btn qt" onClick={() => setStatus(app.id, "withdrawn")}>
                  {t("action.withdraw")}
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
      {draft && <DraftSheet kind="interview" app={app} onClose={() => setDraft(false)} />}
    </div>
  );
}
