"use client";

import { useState } from "react";
import { PERSONAS } from "@/data/personas";
import { findPosting } from "@/data/postings";
import { translate, type MessageKey, type Params } from "@/i18n";
import { answerTo, evaluate } from "@/lib/evaluate";
import { count } from "@/lib/stats";
import { LEVELS, type Lang, type Level } from "@/lib/types";
import { Choice } from "../Choice";
import { Climb } from "../drawings/Climb";
import { Door } from "../drawings/Door";

const PERSON = PERSONAS.lucia;
const POSTING = findPosting("auenblick")!;
const NEED: Level = "C1";
const SOURCE = POSTING.requirements.find((r) => r.kind === "language" && r.german === NEED)!;
const OPTIONS = LEVELS.filter((l) => l !== "none").map((l): [Level, string] => [l, l]);

/** The product in one gesture: change the German level and the same rules as in the demo answer again. */
export function Sample({ lang }: { lang: Lang }) {
  const t = (key: MessageKey, params?: Params) => translate(lang, key, params);
  const [german, setGerman] = useState(PERSON.profile.german);
  const profile = { ...PERSON.profile, german };
  const answer = answerTo(POSTING, profile);
  const { reason } = evaluate(POSTING, profile);

  return (
    <section className="card sample" aria-labelledby="sample">
      <p className="label">{t("landing.sample", { name: PERSON.first })}</p>
      <div className="sample-top" aria-live="polite">
        <Door state={answer} swings />
        <div>
          <p className="small">{POSTING.titleTr[lang]}</p>
          <h2 id="sample">{t(`answer.${answer}`)}</h2>
          <p>{t(`reason.${reason.key}` as MessageKey, reason.params)}</p>
        </div>
      </div>
      <Choice
        legend={t("landing.level")}
        name="level"
        value={german}
        options={OPTIONS}
        onChange={(level) => {
          setGerman(level);
          count("level", { level });
        }}
      />
      <Climb lang={lang} have={german} need={NEED} initial={PERSON.first[0]} />
      <p className="label">{t("source.original")}</p>
      <p className="quote" lang={POSTING.textLang}>
        <mark>{POSTING.sentences[SOURCE.sentence!]}</mark>
      </p>
      {lang !== POSTING.textLang && (
        <div className="translation">
          <p className="label">{t("source.translation")}</p>
          <p>{SOURCE.translation![lang]}</p>
        </div>
      )}
      <p className="small sample-note">{t("verdict.note")}</p>
    </section>
  );
}
