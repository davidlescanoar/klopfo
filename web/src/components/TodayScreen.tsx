"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatDate, LOCALES, type MessageKey } from "@/i18n";
import type { DraftKind } from "@/lib/draft";
import { useStore } from "@/lib/store";
import { sentAt, tasksFor, type Task, type TaskKind } from "@/lib/today";
import { DraftSheet } from "./DraftSheet";
import { Calendar } from "./drawings/Calendar";
import { Plant } from "./drawings/Plant";
import { Icon, type IconName } from "./Icon";

const DAY = 86_400_000;
const ICONS: Record<TaskKind, IconName> = {
  interview: "today",
  travel: "train",
  deadline: "send",
  follow: "chat",
  ready: "send",
};

export function TodayScreen() {
  const { t, lang, world, name, visited, postpone } = useStore();
  const router = useRouter();
  const [now] = useState(() => Date.now());
  const [draft, setDraft] = useState<Task | null>(null);

  useEffect(() => {
    if (!visited) router.replace("/check");
  }, [visited, router]);
  if (!visited) return null;

  const [main, ...rest] = tasksFor(world.apps, world.postponed, now);
  const moving = world.apps.filter((a) => a.status === "sent" && now - Date.parse(sentAt(a) ?? "") < DAY);

  const title = (task: Task) => t(`today.${task.kind}.title` as MessageKey, { company: task.app.company });
  const why = (task: Task) => {
    const iso = task.kind === "deadline" ? task.app.deadline : task.app.events[0].at;
    return t(`today.${task.kind}.why` as MessageKey, {
      company: task.app.company,
      city: task.app.city,
      days: task.days,
      date: iso ? formatDate(lang, iso, "long") : "",
    });
  };
  const action = (task: Task, className: string) => {
    const label = t(`today.${task.kind}.action` as MessageKey);
    return task.kind === "deadline" || task.kind === "ready" ? (
      <Link className={className} href={`/applications?app=${task.app.id}`}>
        {label}
      </Link>
    ) : (
      <button className={className} onClick={() => setDraft(task)}>
        {label}
      </button>
    );
  };
  const later = (task: Task, className: string) =>
    task.kind !== "interview" &&
    task.kind !== "deadline" && (
      <button className={className} onClick={() => postpone(task.id)}>
        {t("today.later")}
      </button>
    );
  const day =
    main?.kind === "interview" ? main.app.interviewAt : main?.kind === "deadline" ? main.app.deadline : undefined;

  return (
    <div className="page today">
      <p className="today-date">{formatDate(lang, new Date(now).toISOString(), "long")}</p>
      <h1 className="title">{t("today.hello", { name: name.split(" ")[0] })}</h1>
      <div className="two">
        <div>
          {main ? (
            <section className="card main-task" key={main.id} aria-labelledby="main-task">
              <div className="main-head">
                <div>
                  <p className="label">{t("today.main")}</p>
                  <h2 id="main-task">{title(main)}</h2>
                </div>
                {day ? (
                  <Calendar iso={day} lang={lang} />
                ) : (
                  <span className="chip">
                    <Icon name={ICONS[main.kind]} />
                  </span>
                )}
              </div>
              {main.kind === "interview" && day && <p className="main-date">{formatDate(lang, day, "time")}</p>}
              <p className="main-why">{why(main)}</p>
              {action(main, "btn pri wide")}
              {later(main, "btn txt soft")}
            </section>
          ) : (
            <section className="card empty">
              <Plant />
              <h2>{t("today.empty")}</h2>
              <p>{t("today.emptyHint")}</p>
              <Link className="btn pri" href="/check">
                {t("today.emptyAction")}
              </Link>
            </section>
          )}
        </div>
        <div>
          {rest.length > 0 && (
            <section>
              <h2 className="section">{t("today.next")}</h2>
              <ul className="card list">
                {rest.slice(0, 3).map((task) => (
                  <li className="row task" key={task.id}>
                    {task.kind === "deadline" && task.app.deadline ? (
                      <span className="chip date" aria-hidden="true">
                        <b>{new Date(task.app.deadline).getDate()}</b>
                        {new Intl.DateTimeFormat(LOCALES[lang], { month: "short" })
                          .format(new Date(task.app.deadline))
                          .replace(".", "")
                          .slice(0, 3)}
                      </span>
                    ) : (
                      <span className="chip">
                        <Icon name={ICONS[task.kind]} />
                      </span>
                    )}
                    <div className="text">
                      <h3 className="name">{title(task)}</h3>
                      <p className="why">{why(task)}</p>
                      <div className="actions">
                        {action(task, "btn txt")}
                        {later(task, "btn txt soft")}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {moving.length > 0 && (
            <section>
              <h2 className="section">{t("today.moving")}</h2>
              <ul className="card list">
                {moving.map((a) => (
                  <li key={a.id}>
                    <Link className="row" href={`/applications?app=${a.id}`}>
                      <span className="chip ok">
                        <Icon name="done" />
                      </span>
                      <span className="text">
                        <span className="name">{a.company}</span>
                        <span className="why">{t("today.sentOn", { date: formatDate(lang, sentAt(a)!) })}</span>
                      </span>
                      <span className="go">
                        <Icon name="right" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      {draft && <DraftSheet kind={draft.kind as DraftKind} app={draft.app} onClose={() => setDraft(null)} />}
    </div>
  );
}
