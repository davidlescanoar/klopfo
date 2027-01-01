"use client";

import { translate, type MessageKey } from "@/i18n";
import { choose, type Choice } from "@/lib/stats";
import type { Lang } from "@/lib/types";
import { useChoice } from "../useChoice";

const CHOICES: Record<Choice, MessageKey> = {
  none: "stats.choice.none",
  basic: "stats.choice.basic",
  all: "stats.choice.all",
};

/** Lets a visitor change the answer at any time. Without an answer, visits are counted without cookies. */
export function StatsChoice({ lang }: { lang: Lang }) {
  const choice = useChoice() ?? "basic";
  return (
    <fieldset className="stats-choice">
      <legend>{translate(lang, "stats.choice")}</legend>
      {(Object.keys(CHOICES) as Choice[]).map((value) => (
        <label key={value}>
          <input type="radio" name="stats" checked={choice === value} onChange={() => choose(value)} />
          {translate(lang, CHOICES[value])}
        </label>
      ))}
    </fieldset>
  );
}
