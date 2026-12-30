import type { ReactNode } from "react";

/** Drawn for this app: 24 px grid, 1.7 px line, round ends. Always next to a word, except back and close. */
const ICONS = {
  today: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </>
  ),
  door: (
    <>
      <path d="M6.5 20.5v-15A1.5 1.5 0 0 1 8 4h8a1.5 1.5 0 0 1 1.5 1.5v15M4 20.5h16M14 12.5v.01" />
    </>
  ),
  list: (
    <>
      <rect x="4" y="4.5" width="16" height="6" rx="2" />
      <rect x="4" y="13.5" width="16" height="6" rx="2" />
    </>
  ),
  german: (
    <>
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M8 9.5h8M8 12.7h5" />
    </>
  ),
  english: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17" />
    </>
  ),
  degree: (
    <>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.7V16c2.5 2.3 8.5 2.3 11 0v-4.3" />
    </>
  ),
  permit: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <circle cx="9" cy="11" r="1.8" />
      <path d="M6.3 15.5c.6-1.7 4.8-1.7 5.4 0M14.5 10h3M14.5 13.5h3" />
    </>
  ),
  experience: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17M12 11.5v2" />
    </>
  ),
  location: (
    <>
      <path d="M12 21c4.5-4.3 6.8-7.7 6.8-10.7a6.8 6.8 0 0 0-13.6 0C5.2 13.3 7.5 16.7 12 21z" />
      <circle cx="12" cy="10.2" r="2.3" />
    </>
  ),
  met: (
    <>
      <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
      <path d="M8.3 12.3l2.5 2.5 5-5.2" stroke="var(--card)" strokeWidth={2} />
    </>
  ),
  unclear: (
    <>
      <circle cx="12" cy="12" r="8" strokeWidth={2} />
      <path d="M9.8 10a2.3 2.3 0 1 1 3.3 2.1c-.8.4-1.1.8-1.1 1.5M12 15.9v.01" strokeWidth={1.9} />
    </>
  ),
  missing: (
    <>
      <circle cx="12" cy="12" r="8" strokeWidth={2} />
      <path d="M8.5 12h7" strokeWidth={2} />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4.5 7.5l7.5 6 7.5-6" />
    </>
  ),
  file: (
    <>
      <path d="M7 3.5h7l4.5 4.5v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z" />
      <path d="M14 3.5V8h4.5M9 13h6M9 16.3h4" />
    </>
  ),
  train: (
    <>
      <rect x="5.5" y="4" width="13" height="13" rx="3" />
      <path d="M5.5 11h13M9 14.2v.01M15 14.2v.01M8.5 17l-2 3.5M15.5 17l2 3.5" />
    </>
  ),
  chat: (
    <>
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
    </>
  ),
  send: (
    <>
      <path d="M20.5 3.5L10 14M20.5 3.5L14 20.5 10 14l-6.5-4z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pen: (
    <>
      <path d="M4.5 19.5l1-4L16 5a2 2 0 0 1 3 3L8.5 18.5z" />
    </>
  ),
  archive: (
    <>
      <path d="M4 8h16v10.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5zM3 4.5h18V8H3zM10 12h4" />
    </>
  ),
  done: (
    <>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </>
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 5.5A1.5 1.5 0 0 0 14 4H6a2 2 0 0 0-2 2v8a1.5 1.5 0 0 0 1.5 1.5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4l9 15.5H3z" />
      <path d="M12 10v4.5M12 17v.01" />
    </>
  ),
  back: (
    <>
      <path d="M19 12H5.5M11 6l-6 6 6 6" />
    </>
  ),
  right: (
    <>
      <path d="M10 7l5 5-5 5" />
    </>
  ),
  down: (
    <>
      <path d="M7 10l5 5 5-5" />
    </>
  ),
  close: (
    <>
      <path d="M7 7l10 10M17 7L7 17" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
