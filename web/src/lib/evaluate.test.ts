import assert from "node:assert/strict";
import { test } from "node:test";
import { PERSONAS, seedApplications } from "../data/personas.ts";
import { POSTINGS } from "../data/postings.ts";
import en from "../i18n/en.json" with { type: "json" };
import { translate, type MessageKey } from "../i18n/index.ts";
import { alternatives, byUrgency, evaluate, answerTo, otherBlockers } from "./evaluate.ts";
import { tasksFor } from "./today.ts";
import { LEVELS, type Degree, type Permit } from "./types.ts";

const verdicts = (who: "lucia" | "arjun") =>
  Object.fromEntries(POSTINGS.map((p) => [p.id, evaluate(p, PERSONAS[who].profile).verdict]));

test("each example gives the expected answer for Lucía", () => {
  assert.deepEqual(verdicts("lucia"), {
    kranichfeld: "yes",
    auenblick: "no",
    silberdistel: "no",
    morgentau: "maybe",
    habichtsee: "no",
    federwolke: "yes",
    "kranichfeld-portal": "yes",
    flinkfeder: "no",
  });
});

test("each example gives the expected answer for Arjun", () => {
  assert.deepEqual(verdicts("arjun"), {
    kranichfeld: "no",
    auenblick: "no",
    silberdistel: "maybe",
    morgentau: "no",
    habichtsee: "no",
    federwolke: "maybe",
    "kranichfeld-portal": "no",
    flinkfeder: "no",
  });
});

test("a missing plus never blocks", () => {
  const posting = POSTINGS.find((p) => p.id === "kranichfeld")!;
  const result = evaluate(posting, { ...PERSONAS.lucia.profile, german: "none" });
  assert.equal(result.verdict, "yes");
  assert.ok(result.items.some((i) => i.status === "missing"));
});

test("every reason has a message and every quote exists", () => {
  for (const posting of POSTINGS) {
    for (const r of posting.requirements) {
      assert.equal(r.sentence === null, r.translation === undefined);
      if (r.sentence !== null) assert.ok(posting.sentences[r.sentence]);
    }
    for (const german of LEVELS)
      for (const english of LEVELS)
        for (const degree of ["yes", "no", "progress"] as Degree[])
          for (const permit of ["free", "limited", "none"] as Permit[]) {
            const result = evaluate(posting, { ...PERSONAS.lucia.profile, german, english, degree, permit });
            for (const reason of [result.reason, ...result.items.map((i) => i.reason)]) {
              assert.ok(`reason.${reason.key}` in en, reason.key);
            }
          }
  }
});

const NAMES_A_LEVEL = /\b[ABC][12]\b/;

test("the app never states a level that the posting does not name", () => {
  for (const posting of POSTINGS)
    for (const german of LEVELS)
      for (const english of LEVELS) {
        const { items } = evaluate(posting, { ...PERSONAS.lucia.profile, german, english });
        for (const { requirement: r, reason } of items) {
          if (r.kind !== "language" || NAMES_A_LEVEL.test(posting.sentences[r.sentence!])) continue;
          const text = translate("en", `reason.${reason.key}` as MessageKey, reason.params);
          assert.doesNotMatch(text, /asks for (German|English) [ABC][12]/, `${posting.id}: ${text}`);
        }
      }
});

test("a plus without a level says so, whether the person reaches it or not", () => {
  const german = (level: "none" | "A1" | "A2" | "B1") =>
    evaluate(
      POSTINGS.find((p) => p.id === "kranichfeld")!,
      { ...PERSONAS.lucia.profile, german: level },
    ).items.find((i) => i.requirement.kind === "language" && i.requirement.german)!;
  assert.deepEqual(german("B1").reason, { key: "lang.unstated", params: { need: "B1", have: "B1" } });
  assert.deepEqual([german("A2").status, german("A2").reason.key], ["unclear", "lang.german.low"]);
  assert.deepEqual([german("A1").status, german("A1").reason.key], ["missing", "lang.german.low"]);
  assert.deepEqual([german("none").status, german("none").reason.key], ["missing", "lang.german.vagueNone"]);
});

test("one year of experience is written in the singular", () => {
  const exp = (id: string) =>
    evaluate(
      POSTINGS.find((p) => p.id === id)!,
      PERSONAS.lucia.profile,
    ).items.find((i) => i.requirement.kind === "experience")!.reason.key;
  assert.equal(exp("auenblick"), "exp.metOne");
  assert.equal(exp("kranichfeld"), "exp.met");
});

test("the result names the requirement that decided it", () => {
  const decided = (id: string, who: "lucia" | "arjun") =>
    evaluate(
      POSTINGS.find((p) => p.id === id)!,
      PERSONAS[who].profile,
    ).decisive;
  assert.equal(decided("auenblick", "lucia")?.requirement.sentence, 2);
  assert.equal(decided("silberdistel", "arjun")?.requirement.kind, "permit");
  assert.equal(decided("kranichfeld", "lucia"), null);
});

test("the list starts with what blocks, then a plus the person lacks, then what they meet", () => {
  const { items } = evaluate(
    POSTINGS.find((p) => p.id === "federwolke")!,
    { ...PERSONAS.lucia.profile, permit: "limited" },
  );
  assert.deepEqual(
    byUrgency(items).map((i) => i.requirement.kind),
    ["permit", "experience", "language", "location"],
  );
  for (const posting of POSTINGS)
    for (const who of ["lucia", "arjun"] as const) {
      const result = evaluate(posting, PERSONAS[who].profile);
      if (result.decisive) assert.equal(byUrgency(result.items)[0], result.decisive);
    }
});

test("Today puts the interview first and clears finished work", () => {
  const now = Date.now();
  const apps = seedApplications("lucia", now);
  assert.deepEqual(
    tasksFor(apps, {}, now).map((t) => t.kind),
    ["interview", "deadline", "travel", "follow"],
  );
  const sent = apps.map((a) =>
    a.id === "tannwald"
      ? {
          ...a,
          status: "sent" as const,
          events: [...a.events, { kind: "sent" as const, at: new Date(now).toISOString() }],
        }
      : a,
  );
  assert.ok(!tasksFor(sent, {}, now).some((t) => t.app.id === "tannwald"));
});

test("it says whether anything else stands in the way", () => {
  const find = (id: string) => POSTINGS.find((p) => p.id === id)!;
  const count = (id: string, who: "lucia" | "arjun") => otherBlockers(evaluate(find(id), PERSONAS[who].profile));
  assert.equal(count("auenblick", "lucia"), 0);
  assert.equal(count("morgentau", "lucia"), 0);
  assert.equal(count("auenblick", "arjun"), 2);
  assert.equal(count("kranichfeld", "lucia"), null);
  assert.equal(count("flinkfeder", "lucia"), null);
});

test("a scam signal overrides every other answer", () => {
  const scam = POSTINGS.find((p) => p.scam)!;
  assert.equal(answerTo(scam, PERSONAS.lucia.profile), "scam");
  assert.equal(answerTo({ ...scam, scam: undefined }, PERSONAS.lucia.profile), "yes");
});

test("after a no, it offers postings the person can get into, without repeating a duplicate", () => {
  const ids = (who: "lucia" | "arjun", current: string, discarded: string[] = []) => {
    const found = alternatives(POSTINGS, PERSONAS[who].profile, current, discarded);
    return found && [found.answer, ...found.postings.map((p) => p.id)];
  };
  assert.deepEqual(ids("lucia", "auenblick"), ["yes", "kranichfeld", "federwolke"]);
  assert.deepEqual(ids("lucia", "auenblick", ["kranichfeld"]), ["yes", "federwolke"]);
  // Nobody is told "you can get in" when the honest answer is "maybe".
  assert.deepEqual(ids("arjun", "auenblick"), ["maybe", "silberdistel", "federwolke"]);
  assert.equal(ids("arjun", "auenblick", ["silberdistel", "federwolke"]), null);
});
