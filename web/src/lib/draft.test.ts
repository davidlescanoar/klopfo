import assert from "node:assert/strict";
import { test } from "node:test";
import { POSTINGS } from "../data/postings.ts";
import { draftText } from "./draft.ts";
import { newWorld, savePosting } from "./world.ts";

const NOW = Date.parse("2027-01-15T10:00:00Z");
const world = newWorld("lucia", NOW);
const app = (id: string) => world.apps.find((a) => a.id === id)!;

test("a message is written in the language of the posting by default", () => {
  assert.equal(app("morgenkranich").textLang, "de");
  assert.match(draftText("interview", app("morgenkranich"), "Lucía Ferrer"), /^Guten Tag,.*Einladung/s);
  assert.equal(app("wiesengrund").textLang, "en");
  assert.match(draftText("follow", app("wiesengrund"), "Lucía Ferrer"), /^Good morning,.*I applied/s);
});

test("the person can choose another language", () => {
  assert.match(draftText("follow", app("wiesengrund"), "Lucía Ferrer", "de"), /^Guten Tag,.*beworben/s);
  assert.match(draftText("interview", app("morgenkranich"), "Lucía Ferrer", "es"), /^Buenos días:/);
});

test("no message has an unfilled placeholder, even without an interview date", () => {
  for (const kind of ["interview", "travel", "follow"] as const)
    for (const lang of ["es", "en", "de"] as const)
      for (const a of world.apps) assert.doesNotMatch(draftText(kind, a, "Lucía Ferrer", lang), /[{}]|undefined/);
});

test("a saved posting keeps its language", () => {
  for (const posting of POSTINGS) {
    assert.equal(
      savePosting(newWorld("arjun", NOW), posting, "2027-01-15T10:00:00Z").apps[0].textLang,
      posting.textLang,
    );
  }
});
