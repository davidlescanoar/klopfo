import type { Field, Level, Posting, Profile, Requirement } from "./types";

export type Status3 = "met" | "unclear" | "missing";
export type Verdict = "yes" | "maybe" | "no";

/** A message key plus its values, so the wording stays in the translation files. */
export interface Reason {
  key: string;
  params: Record<string, string | number>;
}
export interface Checked {
  requirement: Requirement;
  status: Status3;
  reason: Reason;
}
export interface Result {
  verdict: Verdict;
  reason: Reason;
  /** The requirement behind the answer, or null when nothing blocks. */
  decisive: Checked | null;
  items: Checked[];
}

const RANK: Record<Level, number> = { none: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };

function check(r: Requirement, p: Profile): Checked {
  const as = (status: Status3, key: string, params: Reason["params"] = {}): Checked => ({
    requirement: r,
    status,
    reason: { key, params },
  });
  const years = (f: Field) => p.experience[f];

  switch (r.kind) {
    case "language": {
      const german = !r.german || RANK[p.german] >= RANK[r.german];
      const english = !r.english || RANK[p.english] >= RANK[r.english];
      if (r.either) {
        const params = { german: r.german!, english: r.english! };
        return german || english
          ? as("met", german ? "lang.either.german" : "lang.either.english", params)
          : as("missing", "lang.either.missing", params);
      }
      const which = !german || !r.english ? "german" : "english";
      const need = r[which]!;
      const have = p[which];
      // Without a stated level, never present ours as the posting's, and one step below may still be accepted.
      if (r.vague) {
        if (german && english) return as("met", "lang.unstated", { need, have });
        const near = RANK[need] - RANK[have] === 1;
        if (near && r.need === "required") return as("unclear", `lang.${which}.vague`, { need, have });
        return as(near ? "unclear" : "missing", `lang.${which}.${have === "none" ? "vagueNone" : "low"}`, {
          need,
          have,
        });
      }
      if (german && english) return as("met", `lang.${which}.met`, { need, have });
      return as("missing", have === "none" ? `lang.${which}.none` : `lang.${which}.missing`, { need, have });
    }
    case "degree":
      if (p.degree === "yes") return as("met", "degree.met");
      if (r.orExperience) {
        return years(r.field) >= r.years
          ? as("met", "degree.experience", { years: years(r.field) })
          : as("unclear", "degree.experienceUnclear");
      }
      return as("missing", p.degree === "progress" ? "degree.progress" : "degree.missing");
    case "permit":
      if (p.permit === "free") return as("met", "permit.met");
      if (r.stance === "sponsors") return as("met", "permit.sponsors");
      if (r.stance === "silent") return as("unclear", "permit.silent");
      return p.permit === "limited" ? as("unclear", "permit.limited") : as("missing", "permit.missing");
    case "experience": {
      const have = years(r.field);
      if (have >= r.years) return as("met", r.years === 1 ? "exp.metOne" : "exp.met", { have, need: r.years });
      return have > 0
        ? as("unclear", "exp.short", { have, need: r.years })
        : as("missing", `exp.missing.${r.field}`, { need: r.years });
    }
    case "location":
      if (r.mode === "remote") return as("met", "loc.remote");
      return r.near.includes(p.city)
        ? as("met", r.mode === "hybrid" ? "loc.hybrid" : "loc.met", { city: r.city })
        : as("unclear", "loc.far", { city: r.city, home: p.city });
  }
}

/** What blocks first, then a plus the person lacks, then what they meet. */
export function byUrgency(items: Checked[]): Checked[] {
  const rank = ({ status, requirement }: Checked) =>
    (status === "met" ? 4 : status === "missing" ? 0 : 1) +
    (requirement.need === "plus" ? (status === "met" ? 1 : 2) : 0);
  return [...items].sort((a, b) => rank(a) - rank(b));
}

/** Only required items can block. A missing plus never changes the verdict. */
export function evaluate(posting: Posting, profile: Profile): Result {
  const items = posting.requirements.map((r) => check(r, profile));
  if (posting.scam) return { verdict: "no", reason: { key: "scam", params: {} }, decisive: null, items };

  const required = items.filter((i) => i.requirement.need === "required");
  const missing = required.find((i) => i.status === "missing");
  if (missing) return { verdict: "no", reason: missing.reason, decisive: missing, items };
  const unclear = required.find((i) => i.status === "unclear");
  if (unclear) return { verdict: "maybe", reason: unclear.reason, decisive: unclear, items };
  return { verdict: "yes", reason: { key: "allMet", params: {} }, decisive: null, items };
}

/** Required points in the way besides the one that decided the answer. Null when nothing decided it. */
export function otherBlockers({ decisive, items }: Result): number | null {
  if (!decisive) return null;
  return items.filter((i) => i !== decisive && i.requirement.need === "required" && i.status !== "met").length;
}

/** What the person sees: the verdict, unless the posting itself looks like a scam. */
export type Answer = Verdict | "scam";
export const answerTo = (posting: Posting, profile: Profile): Answer =>
  posting.scam ? "scam" : evaluate(posting, profile).verdict;

/** Up to two other postings worth opening: the ones they can get into or, if there are none, the open questions. */
export function alternatives(postings: Posting[], profile: Profile, current: string, discarded: string[]) {
  const others = postings.filter((p) => p.id !== current && !p.duplicateOf && !discarded.includes(p.id));
  for (const answer of ["yes", "maybe"] as const) {
    const found = others.filter((p) => answerTo(p, profile) === answer).slice(0, 2);
    if (found.length) return { answer, postings: found };
  }
  return null;
}
