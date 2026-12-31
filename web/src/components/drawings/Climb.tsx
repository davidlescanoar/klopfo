import { useId } from "react";
import { translate, type MessageKey, type Params } from "@/i18n";
import type { Lang, Level } from "@/lib/types";

const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
const POINTS = [
  [30, 128],
  [88, 115],
  [146, 97],
  [204, 73],
  [262, 48],
  [320, 28],
];
const PATH = "M0 133C10 132 60 123 88 115S126 104 146 97 184 82 204 73 242 57 262 48 300 34 320 28 344 21 350 20";

interface Props {
  lang: Lang;
  have: Level;
  need: Level;
  vague?: boolean;
  initial: string;
}

/** The distance between the person's level and the posting's. `vague`: the posting names no level. */
export function Climb({ lang, have, need, vague, initial }: Props) {
  const t = (key: MessageKey, params?: Params) => translate(lang, key, params);
  const id = useId();
  const you = LEVELS.indexOf(have);
  const job = LEVELS.indexOf(need);
  const [youX, youY] = POINTS[you];
  const [jobX, jobY] = POINTS[job];
  const pinY = you === job ? jobY - 17 : jobY;
  // The labels keep clear of the two markers and of the edges.
  const youTag =
    you === job && you === 0
      ? { x: youX + 21, y: youY - 14, textAnchor: "start" as const }
      : you > job || you === 0
        ? { x: youX, y: youY - 21, textAnchor: "middle" as const }
        : { x: youX - 20, y: youY - 3, textAnchor: "end" as const };
  const jobTag =
    job === 0
      ? { x: 8, y: pinY - 47, textAnchor: "start" as const }
      : job === 1
        ? { x: jobX, y: pinY - 47, textAnchor: "middle" as const }
        : { x: jobX - 23, y: pinY - 22, textAnchor: "end" as const };
  return (
    <svg
      className="climb"
      viewBox="0 -14 350 182"
      role="img"
      aria-label={t(vague ? "climb.labelVague" : "climb.label", { have, need })}
    >
      <defs>
        <linearGradient id={`${id}hill`} x2="0" y2="1">
          <stop offset="0" stopColor="var(--h1)" />
          <stop offset="1" stopColor="var(--h2)" />
        </linearGradient>
        <clipPath id={`${id}done`}>
          <path d={`M0 -14h${youX}v190H0z`} />
        </clipPath>
        <clipPath id={`${id}left`}>
          <path d={`M${youX} -14h400v190h-400z`} />
        </clipPath>
      </defs>
      <path d={`${PATH}V168H0z`} fill={`url(#${id}hill)`} />
      <path className="climb-done" d={PATH} clipPath={`url(#${id}done)`} />
      <path className="climb-left" d={PATH} clipPath={`url(#${id}left)`} />
      {POINTS.map(([x, y], i) => {
        const marked = i === you || i === job;
        return (
          <g key={LEVELS[i]}>
            {!marked && <circle className="climb-step" cx={x} cy={y} r="4.5" />}
            <text x={x} y={y + (i === you ? 33 : 27)} className={marked ? "climb-marked" : undefined}>
              {LEVELS[i]}
            </text>
          </g>
        );
      })}
      <g className={vague ? "climb-pin vague" : "climb-pin"}>
        <path d={`M${jobX} ${pinY - 3}l-6-6a17 17 0 1 1 12 0z`} />
        {vague ? (
          <text x={jobX} y={pinY - 18.5}>
            ?
          </text>
        ) : (
          <g transform={`translate(${jobX - 10} ${pinY - 35}) scale(.83)`}>
            <path d="M6 20V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V20M4 20h16M10 8h.01M14 8h.01M10 12h.01M14 12h.01" />
          </g>
        )}
      </g>
      <circle className="climb-you" cx={youX} cy={youY} r="14.5" fill="var(--card)" />
      <circle cx={youX} cy={youY} r="11.5" fill="var(--you)" />
      <text className="climb-initial" x={youX} y={youY + 4.7}>
        {initial}
      </text>
      <text className="climb-tag" {...youTag}>
        {t("climb.you")}
      </text>
      <text className="climb-tag" {...jobTag}>
        {t(vague ? "climb.often" : "climb.job")}
      </text>
    </svg>
  );
}
