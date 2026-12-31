import Link from "next/link";
import { PERSONAS } from "@/data/personas";
import { POSTINGS } from "@/data/postings";
import { translate, type MessageKey, type Params } from "@/i18n";
import { answerTo, evaluate } from "@/lib/evaluate";
import type { Lang } from "@/lib/types";
import { Icon } from "../Icon";
import { LanguageMenu } from "../LanguageMenu";
import { Logo } from "../Logo";
import { Door } from "../drawings/Door";
import { Sample } from "./Sample";

const REPO = "https://github.com/davidlescanoar/klopfo";
const RULES = ["evidence", "facts", "send"] as const;
const STAGES = ["now", "next", "later"] as const;
const PERSON = PERSONAS.lucia;

/** The answers come from the same rules and invented postings as the demo, so the page cannot promise something else. */
function look(id: string) {
  const posting = POSTINGS.find((p) => p.id === id)!;
  const result = evaluate(posting, PERSON.profile);
  return { posting, answer: answerTo(posting, PERSON.profile), result };
}
const OTHERS = ["kranichfeld", "morgentau", "flinkfeder"].map(look);

export function Landing({ lang }: { lang: Lang }) {
  const t = (key: MessageKey, params?: Params) => translate(lang, key, params);
  const reason = ({ result }: (typeof OTHERS)[number]) =>
    t(`reason.${result.reason.key}` as MessageKey, result.reason.params);

  return (
    <div className="site">
      <header className="site-top">
        <p className="brand">
          <Logo />
          {t("app.name")}
        </p>
        <LanguageMenu lang={lang} label={t("app.language")} />
      </header>
      <main>
        <div className="intro">
          <div className="pitch">
            <h1>{t("landing.title")}</h1>
            <p className="lead">{t("landing.lead")}</p>
            <Link className="btn pri" href={`/check?lang=${lang}`}>
              {t("landing.cta")}
            </Link>
            <p className="small">{t("landing.demo")}</p>
          </div>
          <Sample lang={lang} />
        </div>

        <section aria-labelledby="answers">
          <h2 id="answers">{t("landing.answers.title")}</h2>
          <p className="lead">{t("landing.answers.text")}</p>
          <ul className="card list">
            {OTHERS.map((other) => (
              <li key={other.posting.id}>
                <Link className="row" href={`/check?job=${other.posting.id}&lang=${lang}`}>
                  <Door state={other.answer} mini />
                  <span className="text">
                    <span className="small">
                      {other.posting.titleTr[lang]}, {other.posting.company}
                    </span>
                    <span className={`short ${other.answer}`}>{t(`answer.${other.answer}`)}</span>
                    <span className="why">{reason(other)}</span>
                  </span>
                  <span className="go">
                    <Icon name="right" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="rules">
          <h2 id="rules">{t("landing.rules.title")}</h2>
          <ul className="three">
            {RULES.map((rule) => (
              <li key={rule}>
                <h3>{t(`landing.rule.${rule}.title`)}</h3>
                <p>{t(`landing.rule.${rule}.text`)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="status">
          <h2 id="status">{t("landing.status.title")}</h2>
          <ol className="three stages">
            {STAGES.map((stage) => (
              <li key={stage}>
                <h3>{t(`landing.status.${stage}`)}</h3>
                <p>{t(`landing.status.${stage}.text`)}</p>
              </li>
            ))}
          </ol>
          <p className="open">
            {t("landing.open")} <a href={REPO}>{t("landing.github")}</a>
          </p>
        </section>

        <section className="card last-call" aria-labelledby="last-call">
          <h2 id="last-call">{t("landing.end")}</h2>
          <Link className="btn pri" href={`/check?lang=${lang}`}>
            {t("landing.cta")}
          </Link>
        </section>
      </main>
      <footer className="site-foot small">{t("landing.by")}</footer>
    </div>
  );
}
