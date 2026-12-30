"use client";

import { useStore } from "@/lib/store";
import { type L10n, type Posting } from "@/lib/types";

/** The sentence from the posting, highlighted, and its translation when the interface uses another language. */
export function Quote({ posting, sentence, translation }: { posting: Posting; sentence: number; translation?: L10n }) {
  const { t, lang } = useStore();
  return (
    <>
      <p className="label">{t("source.original")}</p>
      <p className="quote" lang={posting.textLang}>
        <mark>{posting.sentences[sentence]}</mark>
      </p>
      {translation && lang !== posting.textLang && (
        <div className="translation">
          <p className="label">{t("source.translation")}</p>
          <p>{translation[lang]}</p>
        </div>
      )}
    </>
  );
}
