"use client";

import { useState } from "react";
import { PERSONAS } from "@/data/personas";
import { type MessageKey } from "@/i18n";
import { byUrgency, type Checked } from "@/lib/evaluate";
import { useStore } from "@/lib/store";
import { type Posting } from "@/lib/types";
import { useWide } from "@/lib/useWide";
import { Icon } from "../Icon";
import { Sheet } from "../Sheet";
import { Climb } from "../drawings/Climb";
import { Quote } from "./Quote";

/** How far the person's level is from the one asked for. Only for a single language. */
export function LanguageClimb({ item: { requirement: r, status } }: { item: Checked }) {
  const { lang, world, persona } = useStore();
  if (r.kind !== "language" || r.either) return null;
  const which = r.german ? "german" : "english";
  const have = world.profile[which];
  // Nothing to climb without a level, or when the posting names none and the person is there already.
  if (have === "none" || (r.vague && status === "met")) return null;
  return (
    <div className={`path-of ${persona}`}>
      <Climb lang={lang} have={have} need={r[which]!} vague={r.vague} initial={PERSONAS[persona].first[0]} />
    </div>
  );
}

function RequirementDetail({ posting, item }: { posting: Posting; item: Checked }) {
  const { t } = useStore();
  const { requirement: r } = item;
  return (
    <>
      <LanguageClimb item={item} />
      {r.sentence === null ? (
        <p>{t("source.silent")}</p>
      ) : (
        <Quote posting={posting} sentence={r.sentence} translation={r.translation} />
      )}
    </>
  );
}

export function Requirements({ posting, items }: { posting: Posting; items: Checked[] }) {
  const { t } = useStore();
  const wide = useWide();
  const sorted = byUrgency(items);
  // undefined: not touched yet. On a computer the first one starts open, to show that they open.
  const [chosen, setChosen] = useState<Checked["requirement"] | null>();
  const open = chosen === undefined && wide ? sorted[0].requirement : chosen;
  const opened = sorted.find((i) => i.requirement === open);

  const name = ({ requirement: r }: Checked) =>
    r.kind !== "language"
      ? t(`req.${r.kind}`)
      : r.either
        ? `${t("profile.german")} / ${t("profile.english")}`
        : t(r.german ? "profile.german" : "profile.english");
  const icon = ({ requirement: r }: Checked) => (r.kind !== "language" ? r.kind : r.german ? "german" : "english");
  const need = ({ requirement: r }: Checked) => t(r.need === "required" ? "req.required" : "req.plus");
  const why = ({ reason }: Checked) => t(`reason.${reason.key}` as MessageKey, reason.params);
  const state = ({ status }: Checked) => (
    <span className={`st ${status}`}>
      <Icon name={status} />
      {t(`status.${status}`)}
    </span>
  );

  return (
    <>
      <ul className="card list reqs">
        {sorted.map((item) => {
          const expanded = wide && item === opened;
          return (
            <li key={posting.requirements.indexOf(item.requirement)}>
              <button
                className="row req"
                aria-expanded={wide ? expanded : undefined}
                aria-haspopup={wide ? undefined : "dialog"}
                onClick={() => setChosen(expanded ? null : item.requirement)}
              >
                <span className="chip">
                  <Icon name={icon(item)} />
                </span>
                <span className="text">
                  <span className="req-top">
                    <b>{name(item)}</b> <span className="need">{need(item)}</span> {state(item)}
                  </span>
                  <span className="why">{why(item)}</span>
                </span>
              </button>
              {expanded && (
                <div className="inline">
                  <RequirementDetail posting={posting} item={item} />
                </div>
              )}
            </li>
          );
        })}
        {!posting.scam && !items.some((i) => i.requirement.kind === "degree") && (
          <li className="row">
            <span className="chip">
              <Icon name="degree" />
            </span>
            <span className="text">
              <b>{t("req.degree")}</b>
              <span className="why">{t("req.silent")}</span>
            </span>
          </li>
        )}
      </ul>
      {!wide && opened && (
        <Sheet title={name(opened)} detail={need(opened)} aside={state(opened)} onClose={() => setChosen(null)}>
          <p className="sheet-lead">{why(opened)}</p>
          <RequirementDetail posting={posting} item={opened} />
        </Sheet>
      )}
    </>
  );
}
