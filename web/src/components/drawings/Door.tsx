"use client";

import { useId } from "react";
import type { Answer } from "@/lib/evaluate";
import { PlantShape, potGradient, shadowGradient } from "./Plant";
import { useSwing } from "./useSwing";

/** How far the door is open, from 0 to 1. */
const OPEN: Record<Answer, number> = { yes: 1, maybe: 0.34, no: 0, scam: 0 };
const PANELS = [
  [0.11, 0.09, 0.455, 0.44],
  [0.545, 0.09, 0.89, 0.44],
  [0.11, 0.575, 0.455, 0.91],
  [0.545, 0.575, 0.89, 0.91],
];
const PETROL = {
  from: "#2f8078",
  mid: "#1d655f",
  to: "#144f4b",
  panel1: "#175953",
  panel2: "#2a786f",
  edge: "#63b3a8",
};
const GREY = { from: "#7d8785", mid: "#66706e", to: "#525b59", panel1: "#5a6462", panel2: "#737d7b", edge: "#a7b0ae" };

/** The answer as a door: open, ajar, closed with the light on, or dark with a warning. The words next to it carry the meaning. */
export function Door({ state, swings = false, mini = false }: { state: Answer; swings?: boolean; mini?: boolean }) {
  const id = useId();
  const url = (name: string) => `url(#${id}${name})`;
  const scam = state === "scam";
  const c = scam ? GREY : PETROL;
  const open = useSwing(OPEN[state], swings);
  const ajar = open > 0.01;
  const wideOpen = open > 0.65;
  // Where the free edge of the leaf ends, and how much it shrinks with the distance.
  const edge = 171 - 67 * open;
  const inset = 11 * open ** 0.73;
  /** A point on the leaf, from 0 to 1 in each direction, in perspective. */
  const at = (u: number, v: number) => {
    const top = 70 + u * inset;
    const bottom = 195 - u * inset;
    return `${(83 + u * (edge - 83)).toFixed(1)} ${(top + v * (bottom - top)).toFixed(1)}`;
  };
  const quad = (u1: number, v1: number, u2: number, v2: number) =>
    `M${at(u1, v1)}L${at(u2, v1)}L${at(u2, v2)}L${at(u1, v2)}z`;
  const [knobX, knobY] = at(0.91, 0.51).split(" ");
  const stops = (...colours: string[]) =>
    colours.map((colour, i) => <stop key={i} offset={i / (colours.length - 1)} stopColor={colour} />);

  return (
    <svg
      className={mini ? "door mini" : "door"}
      data-open={open}
      viewBox={mini ? "44 4 178 216" : "22 6 224 224"}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}leaf`} x2="1" y2="1">
          {stops(c.from, c.mid, c.to)}
        </linearGradient>
        <linearGradient id={`${id}panel`} x2="0" y2="1">
          {stops(c.panel1, c.panel2)}
        </linearGradient>
        <linearGradient id={`${id}frame`}>{stops("var(--d-f1)", "var(--d-f2)")}</linearGradient>
        <linearGradient id={`${id}side`}>{stops("var(--d-s1)", "var(--d-s2)")}</linearGradient>
        <linearGradient id={`${id}step`} x2="0" y2="1">
          {stops("var(--d-t1)", "var(--d-t2)")}
        </linearGradient>
        <linearGradient id={`${id}fan`} x2="0" y2="1">
          {scam ? stops("var(--d-x1)", "var(--d-x2)") : stops("#ffe9b8", "#ffd27e")}
        </linearGradient>
        <radialGradient id={`${id}inside`} cx=".5" cy=".28" r=".85">
          {stops("#fff6dc", "#ffdc97", "#eeb055")}
        </radialGradient>
        <radialGradient id={`${id}knob`} cx=".35" cy=".3" r=".8">
          {stops("#fff3cf", "#e0b25a", "#946a25")}
        </radialGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#ffd98f" stopOpacity=".85" />
          <stop offset="1" stopColor="#ffd98f" stopOpacity="0" />
        </radialGradient>
        {potGradient(id)}
        {shadowGradient(id)}
      </defs>

      {!scam && !mini && <ellipse className="door-halo" cx="127" cy="110" rx="118" ry="112" fill={url("glow")} />}
      <ellipse cx="134" cy="216" rx="110" ry="13" fill={url("shadow")} />
      <path d="M58 198h152l12 13a3 3 0 0 1-2 5H48a3 3 0 0 1-2-5z" fill={url("step")} />
      <path d="M46 212h176v3a3 3 0 0 1-3 3H49a3 3 0 0 1-3-3z" fill="var(--d-t3)" />
      <path d="M82 198V62a57 54 0 0 1 114 0v136z" fill={url("side")} />
      <path d="M70 198V64a57 54 0 0 1 114 0v134z" fill={url("frame")} />
      <path d="M80 198V65a47 45 0 0 1 94 0v133z" fill={scam ? "#39403f" : "#0f3d3a"} />
      <path d="M83 64a44 42 0 0 1 88 0z" fill={url("fan")} />
      <path d="M127 64V22M127 64L96 34M127 64l31-30" stroke="var(--d-bar)" strokeWidth={3.5} />
      <path
        d="M111 64a16 15 0 0 1 32 0z"
        fill={scam ? "var(--d-x2)" : "#ffc45e"}
        stroke="var(--d-bar)"
        strokeWidth={3}
      />
      <path d="M80 64h94v6H80z" fill="var(--d-bar)" />

      {ajar && (
        <>
          <path d="M83 70h88v125H83z" fill={url("inside")} />
          <path d="M83 195l22-26h48l18 26z" fill="#d9964a" opacity=".55" />
          <path
            d="M105 169h48M105 169V70M153 169V70"
            stroke="#d99a4d"
            strokeOpacity=".45"
            strokeWidth={1.2}
            fill="none"
          />
        </>
      )}
      {wideOpen && (
        <>
          <path d="M131 70v17" stroke="#8a5a22" strokeWidth={1.5} />
          <path d="M122 97a9 10 0 0 1 18 0z" fill="#17544f" />
          <circle cx="131" cy="98.5" r="3.2" fill="#fffbe9" />
        </>
      )}

      <path d={quad(0, 0, 1, 1)} fill={url("leaf")} />
      {PANELS.map(([u1, v1, u2, v2], i) => (
        <g key={i}>
          <path d={quad(u1, v1, u2, v2)} fill={url("panel")} />
          <path
            d={`M${at(u1, v2)}L${at(u2, v2)}L${at(u2, v1)}`}
            fill="none"
            stroke={c.edge}
            strokeOpacity=".55"
            strokeWidth={1.2}
          />
        </g>
      ))}
      {!wideOpen && <path d={quad(0.35, 0.49, 0.65, 0.528)} fill="#d9ab55" />}
      {ajar && <path d={`M${at(1, 0)}L${at(1, 1)}`} stroke="#ffe3a6" strokeWidth={1.8} />}
      <circle cx={knobX} cy={knobY} r={4.6 - 1.2 * open} fill={url("knob")} />

      {wideOpen && <path d="M95 196h76l30 17H70z" fill="#ffd98f" opacity=".78" />}
      {ajar && !wideOpen && (
        <path
          d={`M${edge.toFixed(1)} 196H171l22 17h-${(17 + (171 - edge)).toFixed(1)}z`}
          fill="#ffd98f"
          opacity=".85"
        />
      )}
      {!scam && !ajar && (
        <>
          <ellipse cx="127" cy="199" rx="62" ry="9" fill={url("glow")} />
          <path d="M83 194.5h88v2.5H83z" fill="#ffdf9d" />
        </>
      )}
      {scam ? (
        <>
          <path d="M106 112l21-20 21 20" fill="none" stroke="#f0e8da" strokeWidth={1.8} />
          <circle cx="127" cy="91" r="2.6" fill="#e0b25a" />
          <rect x="95" y="112" width="64" height="50" rx="6" fill="#fffaf1" />
          <path d="M127 120l17 30h-34z" fill="#c0391b" stroke="#c0391b" strokeWidth={5} strokeLinejoin="round" />
          <path d="M127 129.5v10M127 145.5v.01" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
        </>
      ) : (
        !mini && <PlantShape id={id} />
      )}
    </svg>
  );
}
