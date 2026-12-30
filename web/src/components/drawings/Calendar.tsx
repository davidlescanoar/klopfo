import { useId } from "react";
import { LOCALES } from "@/i18n";
import type { Lang } from "@/lib/types";
import { shadowGradient } from "./Plant";

/** The day of an interview or a deadline. The date is always written next to it as text. */
export function Calendar({ iso, lang }: { iso: string; lang: Lang }) {
  const id = useId();
  const date = new Date(iso);
  const month = new Intl.DateTimeFormat(LOCALES[lang], { month: "short" }).format(date).replace(".", "");
  return (
    <svg className="calendar" viewBox="0 0 92 98" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}page`} x2="0" y2="1">
          <stop offset="0" stopColor="var(--d-c1)" />
          <stop offset="1" stopColor="var(--d-c2)" />
        </linearGradient>
        <linearGradient id={`${id}top`} x2="0" y2="1">
          <stop offset="0" stopColor="#f3a385" />
          <stop offset="1" stopColor="#e58564" />
        </linearGradient>
        {shadowGradient(id)}
      </defs>
      <ellipse cx="47" cy="91" rx="42" ry="7" fill={`url(#${id}shadow)`} />
      <rect x="11" y="14" width="74" height="74" rx="13" fill="var(--d-s2)" />
      <rect x="8" y="11" width="74" height="75" rx="13" fill={`url(#${id}page)`} />
      <path d="M8 35V24a13 13 0 0 1 13-13h48a13 13 0 0 1 13 13v11z" fill={`url(#${id}top)`} />
      <path d="M26 6v11M64 6v11" stroke="var(--d-s1)" strokeWidth={5} strokeLinecap="round" />
      <text x="45" y="30" className="calendar-month">
        {month}
      </text>
      <text x="45" y="72" className="calendar-day">
        {date.getDate()}
      </text>
    </svg>
  );
}
