"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PERSONAS } from "@/data/personas";
import { POSTINGS } from "@/data/postings";
import { type MessageKey } from "@/i18n";
import { answerTo } from "@/lib/evaluate";
import { useStore } from "@/lib/store";
import { type Level } from "@/lib/types";
import { useWide } from "@/lib/useWide";
import { Icon } from "../Icon";
import { ProfileForm } from "../ProfileForm";
import { Door } from "../drawings/Door";
import { ProfileSheet } from "./ProfileSheet";

export function Start() {
  const { t, lang, world, name, persona } = useStore();
  const router = useRouter();
  const wide = useWide();
  const [text, setText] = useState("");
  const [error, setError] = useState<MessageKey | null>(null);
  const [profile, setProfile] = useState(false);
  const { german, english } = world.profile;
  const level = (l: Level) => (l === "none" ? t("level.none") : l);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError(text.trim() ? "check.cannot" : "check.empty");
  };
  return (
    <div className="page two start">
      <div>
        <div className="hero">
          <div>
            <h1>{t("check.title")}</h1>
            <p className="lead">{t("check.intro")}</p>
          </div>
          <Door state="maybe" />
        </div>
        <form className="paste" onSubmit={submit}>
          <label className="field" htmlFor="posting">
            {t("check.input")}
          </label>
          <textarea
            id="posting"
            rows={3}
            value={text}
            aria-invalid={error ? true : undefined}
            aria-describedby="paste-error"
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
          />
          <div id="paste-error" role="alert">
            {error && (
              <p className="error">
                <Icon name="warning" />
                <span>{t(error)}</span>
              </p>
            )}
          </div>
          <div className="acts">
            <button type="submit" className={text.trim() ? "btn pri" : "btn qt"}>
              {t("check.submit")}
            </button>
            <button
              type="button"
              className={text.trim() ? "btn qt" : "btn pri"}
              onClick={() => router.push(`/check?job=${POSTINGS[0].id}`)}
            >
              {t("check.try")}
            </button>
          </div>
        </form>
        {!wide && (
          <button className="card who-card" aria-haspopup="dialog" onClick={() => setProfile(true)}>
            <span className={`avatar ${persona}`} aria-hidden="true">
              {PERSONAS[persona].first[0]}
            </span>
            <span className="text">
              <b>{name}</b>
              <span className="small">
                {t("profile.german")} {level(german)} · {t("profile.english")} {level(english)}
              </span>
            </span>
            <span className="edit">{t("check.changeProfile")}</span>
          </button>
        )}
        <h2 className="section">{t("check.examples")}</h2>
        <ul className="card list">
          {POSTINGS.map((p) => {
            const saved = world.apps.some((a) => a.id === p.id);
            const answer = answerTo(p, world.profile);
            const discarded = !saved && world.discarded.includes(p.id);
            return (
              <li key={p.id}>
                <Link className={discarded ? "row off" : "row"} href={`/check?job=${p.id}`}>
                  <Door state={answer} mini />
                  <span className="text">
                    <span className="name">{p.titleTr[lang]}</span>
                    <span className="why">
                      {p.company}, {p.city}
                    </span>
                    <span className={`short ${answer}`}>{t(`answer.${answer}`)}</span>
                  </span>
                  {saved && (
                    <span className="tagp">
                      <Icon name="done" />
                      {t("check.saved")}
                    </span>
                  )}
                  {discarded && (
                    <span className="tagp">
                      <Icon name="archive" />
                      {t("check.discarded")}
                    </span>
                  )}
                  <span className="go">
                    <Icon name="right" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      {wide && (
        <section aria-labelledby="profile-title">
          <h2 id="profile-title" className="section">
            {t("profile.title")}
          </h2>
          <div className="card profile">
            <ProfileForm />
          </div>
        </section>
      )}
      {!wide && profile && <ProfileSheet onClose={() => setProfile(false)} />}
    </div>
  );
}
