import { useId } from "react";

/** The plant itself, shared by the door, the calm day and the error. Colours come from tokens.css. */
export function PlantShape({ id }: { id: string }) {
  return (
    <>
      <path
        d="M210 176c-14-6-17-20-14-30 10 4 15 14 14 30zM210 178c-1-18 6-30 17-34 4 13-3 28-17 34zM211 178c-3-20-2-34 1-44 7 11 7 30-1 44z"
        fill="var(--d-l1)"
      />
      <path
        d="M211 178c-3-20-2-34 1-44 1 14 1 30-1 44zM210 176c-14-6-17-20-14-30 4 11 8 20 14 30z"
        fill="var(--d-l2)"
      />
      <path d="M195 175h31l-4 27a4 4 0 0 1-4 3.5h-15a4 4 0 0 1-4-3.5z" fill={`url(#${id}pot)`} />
      <rect x="193" y="172" width="35" height="7" rx="2.5" fill="var(--d-o0)" />
    </>
  );
}

export const potGradient = (id: string) => (
  <linearGradient id={`${id}pot`}>
    <stop offset="0" stopColor="var(--d-o1)" />
    <stop offset="1" stopColor="var(--d-o2)" />
  </linearGradient>
);
export const shadowGradient = (id: string) => (
  <radialGradient id={`${id}shadow`}>
    <stop offset="0" stopColor="var(--d-sh)" />
    <stop offset="1" stopColor="var(--d-sh)" stopOpacity="0" />
  </radialGradient>
);

/** A calm day. */
export function Plant() {
  const id = useId();
  return (
    <svg className="plant" viewBox="184 126 54 86" aria-hidden="true">
      <defs>
        {potGradient(id)}
        {shadowGradient(id)}
      </defs>
      <ellipse cx="211" cy="205" rx="26" ry="5" fill={`url(#${id}shadow)`} />
      <PlantShape id={id} />
    </svg>
  );
}

/** Something went wrong. Never the door: a closed door already means "not now". */
export function SpilledPlant() {
  const id = useId();
  return (
    <svg className="plant spilled" viewBox="0 0 150 86" aria-hidden="true">
      <defs>
        {potGradient(id)}
        {shadowGradient(id)}
      </defs>
      <ellipse cx="76" cy="76" rx="68" ry="7" fill={`url(#${id}shadow)`} />
      <path d="M70 75c3-9 13-13 22-9 6-5 17-2 20 4 5 0 8 2 9 5z" fill="#6b4a33" />
      <path
        d="M80 71c4-4 9-4 13-1M100 71c3-2 6-2 9 0"
        stroke="#8a6448"
        strokeWidth={2}
        fill="none"
        strokeLinecap="round"
      />
      <g transform="rotate(80 70 50) translate(-151 -126)">
        <PlantShape id={id} />
      </g>
    </svg>
  );
}
