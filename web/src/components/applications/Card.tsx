"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { groupOf } from "@/lib/today";
import { type Application } from "@/lib/types";
import { cardWhen } from "@/lib/when";
import { CompanyMark } from "../CompanyMark";
import { Icon } from "../Icon";
import { StatusTag } from "./StatusTag";
import { Swipe } from "./Swipe";

export function Card({ app, now }: { app: Application; now: number }) {
  const { t, lang, setStatus } = useStore();
  const closed = groupOf(app) === "closed";
  const canSend = app.status === "saved";
  const send = () => setStatus(app.id, "sent");
  const close = () => setStatus(app.id, "withdrawn");
  return (
    <Swipe
      right={t("action.markSent")}
      left={t("action.withdraw")}
      onRight={canSend ? send : undefined}
      onLeft={closed ? undefined : close}
    >
      <article className="card app-card">
        <Link className="row" href={`/applications?app=${app.id}`}>
          <CompanyMark company={app.company} />
          <span className="text">
            <span className="name">{app.company}</span>
            <span className="why">{app.titleTr[lang]}</span>
          </span>
          <span className="go">
            <Icon name="right" />
          </span>
        </Link>
        <p className="meta">
          <StatusTag app={app} />
          <span>{cardWhen(app, lang, now)}</span>
        </p>
        {canSend && (
          <button className="btn pri wide" onClick={send}>
            {t("action.markSent")}
          </button>
        )}
      </article>
    </Swipe>
  );
}
