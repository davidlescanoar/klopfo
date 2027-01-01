"use client";

import Link from "next/link";
import { translate, type MessageKey } from "@/i18n";
import { choose } from "@/lib/stats";
import type { Lang } from "@/lib/types";
import { useChoice } from "./useChoice";

/** Asks once for the statistics that need cookies. Both answers look the same, and the page works without one. */
export function StatsQuestion({ lang }: { lang: Lang }) {
  const t = (key: MessageKey) => translate(lang, key);
  if (useChoice() !== undefined) return null;
  return (
    <section className="ask card" aria-labelledby="ask-title">
      <h2 id="ask-title">{t("stats.title")}</h2>
      <p>
        {t("stats.text")} <Link href={`/${lang}/privacy`}>{t("stats.more")}</Link>
      </p>
      <div>
        <button className="btn qt" onClick={() => choose("basic")}>
          {t("stats.no")}
        </button>
        <button className="btn qt" onClick={() => choose("all")}>
          {t("stats.yes")}
        </button>
      </div>
    </section>
  );
}
