"use client";

import { POSTINGS } from "@/data/postings";
import { alternatives } from "@/lib/evaluate";
import { useStore } from "@/lib/store";
import type { Posting } from "@/lib/types";
import { PostingRow } from "../PostingRow";

/** A "not now" is not the end: these are worth opening next. */
export function Alternatives({ posting }: { posting: Posting }) {
  const { t, lang, world } = useStore();
  const found = alternatives(POSTINGS, world.profile, posting.id, world.discarded);
  if (!found) return null;
  return (
    <section className="others" aria-labelledby="others">
      <h2 id="others" className="section">
        {t(`others.${found.answer}`)}
      </h2>
      <ul className="card list">
        {found.postings.map((p) => (
          <li key={p.id}>
            <PostingRow posting={p} answer={found.answer} lang={lang} />
          </li>
        ))}
      </ul>
    </section>
  );
}
