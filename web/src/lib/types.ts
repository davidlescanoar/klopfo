export type Lang = "es" | "en" | "de";
/** Fixture text in every interface language. Interface copy lives in src/i18n. */
export type L10n = Record<Lang, string>;

export const LEVELS = ["none", "A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof LEVELS)[number];
export type Degree = "yes" | "no" | "progress";
export type Permit = "free" | "limited" | "none";
export type Field = "office" | "warehouse";
export type PersonaId = "lucia" | "arjun";

export interface Profile {
  german: Level;
  english: Level;
  degree: Degree;
  permit: Permit;
  city: string;
  experience: Record<Field, number>;
}

interface RequirementBase {
  /** required = the posting insists on it; plus = nice to have. */
  need: "required" | "plus";
  /** Index of the source sentence, or null when the posting says nothing. */
  sentence: number | null;
  translation?: L10n;
}

export type Requirement = RequirementBase &
  (
    | {
        kind: "language";
        german?: Level;
        english?: Level;
        /** Either language is enough. */
        either?: boolean;
        /** The posting names no level ("gute Deutschkenntnisse"); ours is a reading of it. */
        vague?: boolean;
      }
    | { kind: "degree"; orExperience: boolean; field: Field; years: number }
    | { kind: "permit"; stance: "mustHave" | "silent" | "sponsors" }
    | { kind: "experience"; field: Field; years: number }
    | { kind: "location"; city: string; near: string[]; mode: "onsite" | "hybrid" | "remote" }
  );

export interface Posting {
  id: string;
  company: string;
  /** Title as published, in the posting's own language. */
  title: string;
  titleTr: L10n;
  city: string;
  textLang: "de" | "en";
  sentences: string[];
  requirements: Requirement[];
  duplicateOf?: string;
  scam?: { sentence: number; translation: L10n };
}

export type Status = "saved" | "sent" | "interview" | "offer" | "rejected" | "withdrawn";
export type EventKind =
  | "saved"
  | "sent"
  | "confirmation"
  | "invited"
  | "confirmed"
  | "followedUp"
  | "travelAsked"
  | "offer"
  | "rejected"
  | "withdrawn";

export interface TimelineEvent {
  kind: EventKind;
  /** ISO timestamp */
  at: string;
}

export interface Application {
  id: string;
  company: string;
  title: string;
  titleTr: L10n;
  /** Language of the posting: messages to the company start in it. */
  textLang: Posting["textLang"];
  city: string;
  status: Status;
  events: TimelineEvent[];
  deadline?: string;
  interviewAt?: string;
  cv?: string;
  proof?: string;
  /** Target of the simulated forwarded e-mail. */
  mailDemo?: boolean;
}
