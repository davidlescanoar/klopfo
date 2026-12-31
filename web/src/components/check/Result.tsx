"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PERSONAS } from "@/data/personas";
import { type MessageKey } from "@/i18n";
import { answerTo, evaluate, otherBlockers, type Reason } from "@/lib/evaluate";
import { count } from "@/lib/stats";
import { useStore } from "@/lib/store";
import { useFocusOnOpen } from "@/lib/useFocusOnOpen";
import { type Level, type Posting } from "@/lib/types";
import { useWide } from "@/lib/useWide";
import { Icon } from "../Icon";
import { Door } from "../drawings/Door";
import { Alternatives } from "./Alternatives";
import { ProfileSheet } from "./ProfileSheet";
import { Quote } from "./Quote";
import { LanguageClimb, Requirements } from "./Requirements";

export function Result({ posting }: { posting: Posting }) {
  const { t, lang, world, persona, savePosting, discardPosting } = useStore();
  const { german, english } = world.profile;
  const level = (l: Level) => (l === "none" ? t("level.none") : l);
  const router = useRouter();
  const wide = useWide();
  const heading = useFocusOnOpen(posting.id);
  const [profile, setProfile] = useState(false);
  const result = evaluate(posting, world.profile);
  const saved = world.apps.some((a) => a.id === posting.id);
  const reason = (r: Reason) => t(`reason.${r.key}` as MessageKey, r.params);
  const answer = answerTo(posting, world.profile);
  const title = t(`verdict.${answer}`);
  useEffect(() => count("answer", { job: posting.id, answer }), [posting.id, answer]);
  const others = otherBlockers(result);
  // On a computer the first requirement is already open next to the answer, so the sentence is not repeated.
  const proof = posting.scam ?? (wide ? null : result.decisive?.requirement);

  const next = result.verdict === "no" && <Alternatives posting={posting} />;

  return (
    <article className="page result">
      <Link className="rnd back" href="/check">
        <Icon name="back" />
        <span>{t("check.examples")}</span>
      </Link>
      <div className="two">
        <div>
          <header className="job">
            <h1 ref={heading} tabIndex={-1}>
              {posting.titleTr[lang]}
            </h1>
            <p>
              {posting.company}, {posting.city}
            </p>
            <p lang={posting.textLang}>{posting.title}</p>
          </header>
          {posting.duplicateOf && (
            <div className="note">
              <p>{t("duplicate.text", { company: posting.company })}</p>
              <Link href={`/check?job=${posting.duplicateOf}`}>{t("duplicate.open")}</Link>
            </div>
          )}
          <section className="answer" aria-live="polite">
            <Door state={answer} swings />
            <div>
              <h2 className={title.length > 15 ? "long" : undefined}>{title}</h2>
              <p className="reason">{reason(result.reason)}</p>
              {others !== null && (
                <p className={others ? "rest" : "rest fits"}>
                  {others ? (
                    t("rest.more", { count: others })
                  ) : (
                    <>
                      <Icon name="done" />
                      {t("rest.fits")}
                    </>
                  )}
                </p>
              )}
            </div>
          </section>
          <button className="for" aria-haspopup="dialog" onClick={() => setProfile(true)}>
            <span className={`avatar ${persona}`} aria-hidden="true">
              {PERSONAS[persona].first[0]}
            </span>
            <span>
              {t("check.for", { name: PERSONAS[persona].first, german: level(german), english: level(english) })}
            </span>
            <b>{t("check.edit")}</b>
          </button>
          <p className="small estimate">{t("verdict.note")}</p>
          {proof && proof.sentence !== null && (
            <div className="card evidence">
              <Quote posting={posting} sentence={proof.sentence} translation={proof.translation} />
              {!wide && result.decisive && <LanguageClimb item={result.decisive} />}
            </div>
          )}
          <div className="dock">
            {saved ? (
              <Link className="btn pri" href={`/applications?app=${posting.id}`}>
                {t("action.viewSaved")}
              </Link>
            ) : (
              <>
                <button
                  className={posting.scam ? "btn pri" : "btn qt"}
                  onClick={() => {
                    discardPosting(posting.id);
                    router.push("/check");
                  }}
                >
                  {t("action.discard")}
                </button>
                {!posting.scam && (
                  <button
                    className={`btn ${result.verdict === "no" ? "qt" : "pri"}`}
                    onClick={() => savePosting(posting)}
                  >
                    {t("action.save")}
                  </button>
                )}
              </>
            )}
          </div>
          {wide && next}
        </div>
        <div>
          <h2 className="section">{t("req.title")}</h2>
          <Requirements posting={posting} items={result.items} />
          {!wide && next}
        </div>
      </div>
      {profile && <ProfileSheet onClose={() => setProfile(false)} />}
    </article>
  );
}
