"use client";

import { useState } from "react";
import { LANG_NAMES } from "@/i18n";
import { draftText, type DraftKind } from "@/lib/draft";
import { count } from "@/lib/stats";
import { useStore } from "@/lib/store";
import type { Application, EventKind, Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { Sheet } from "./Sheet";

const DONE: Record<DraftKind, EventKind> = { interview: "confirmed", travel: "travelAsked", follow: "followedUp" };

export function DraftSheet({ kind, app, onClose }: { kind: DraftKind; app: Application; onClose: () => void }) {
  const { t, lang, name, notify, addEvent } = useStore();
  const [draftLang, setDraftLang] = useState<Lang>(app.textLang);
  const text = draftText(kind, app, name, draftLang);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      notify("toast.copied");
      count("copy-message", { kind });
    } catch {
      // The clipboard is blocked over plain http on a phone.
      notify("toast.copyFailed");
    }
  };
  const translated = lang !== draftLang;
  return (
    <Sheet title={t("draft.title", { company: app.company })} onClose={onClose} large>
      <p className="never">
        <Icon name="pen" />
        <span>{t("draft.never")}</span>
      </p>
      <label>
        <span className="message-label">{t("draft.language")}</span>
        <span className="select">
          <select value={draftLang} onChange={(e) => setDraftLang(e.target.value as Lang)}>
            {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
              <option key={l} value={l}>
                {l === app.textLang ? t("draft.ofPosting", { language: LANG_NAMES[l] }) : LANG_NAMES[l]}
              </option>
            ))}
          </select>
          <Icon name="down" />
        </span>
      </label>
      <div className={translated ? "pair" : undefined}>
        <div>
          <h3 className="message-label">{t("draft.toSend")}</h3>
          <p className="letter" lang={draftLang}>
            {text}
          </p>
        </div>
        {translated && (
          <div>
            <h3 className="message-label">{t("source.translation")}</h3>
            <p className="letter soft">{draftText(kind, app, name, lang)}</p>
          </div>
        )}
      </div>
      <div className="acts stick">
        <button className="btn pri" onClick={copy}>
          <Icon name="copy" />
          {t("draft.copy")}
        </button>
        <button
          className="btn qt"
          onClick={() => {
            addEvent(app.id, DONE[kind]);
            onClose();
          }}
        >
          {t("draft.sent")}
        </button>
      </div>
    </Sheet>
  );
}
