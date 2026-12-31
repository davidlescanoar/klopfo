import Link from "next/link";
import type { ReactNode } from "react";
import { translate } from "@/i18n";
import type { Answer } from "@/lib/evaluate";
import type { Lang, Posting } from "@/lib/types";
import { Icon } from "./Icon";
import { Door } from "./drawings/Door";

interface Props {
  posting: Posting;
  answer: Answer;
  lang: Lang;
  /** Set aside by the person. */
  off?: boolean;
  /** For example, a tag. */
  children?: ReactNode;
}

/** A posting with its answer as a small door. */
export function PostingRow({ posting, answer, lang, off, children }: Props) {
  return (
    <Link className={off ? "row off" : "row"} href={`/check?job=${posting.id}`}>
      <Door state={answer} mini />
      <span className="text">
        <span className="name">{posting.titleTr[lang]}</span>
        <span className="why">
          {posting.company}, {posting.city}
        </span>
        <span className={`short ${answer}`}>{translate(lang, `answer.${answer}`)}</span>
      </span>
      {children}
      <span className="go">
        <Icon name="right" />
      </span>
    </Link>
  );
}
