import assert from "node:assert/strict";
import { test } from "node:test";
import { cardWhen } from "./when.ts";
import { addEvent, newWorld, savePosting, setStatus } from "./world.ts";
import { POSTINGS } from "../data/postings.ts";

const NOW = new Date(2027, 0, 15, 11).getTime();
const AT = new Date(NOW).toISOString();
const world = newWorld("lucia", NOW);
const when = (w: typeof world, id: string, lang: "es" | "en" | "de" = "en") =>
  cardWhen(
    w.apps.find((a) => a.id === id)!,
    lang,
    NOW,
  );

test("each card says the date that matters, not just the last change", () => {
  assert.match(when(world, "morgenkranich"), /21 Jan.*14:00/);
  assert.match(when(world, "tannwald"), /^Deadline.*18 Jan/);
  assert.equal(when(world, "wiesengrund"), "12 days ago");
  assert.equal(when(world, "wiesengrund", "es"), "hace 12 días");
  assert.equal(when(world, "wiesengrund", "de"), "vor 12 Tagen");
});

test("something sent today says today, also late at night", () => {
  const sent = setStatus(world, "tannwald", "sent", AT);
  assert.equal(when(sent, "tannwald"), "today");
  const lateYesterday = setStatus(world, "tannwald", "sent", new Date(2027, 0, 14, 23, 50).toISOString());
  assert.equal(when(lateYesterday, "tannwald"), "yesterday");
});

test("asking how it is going does not change when it was sent", () => {
  assert.equal(when(addEvent(world, "wiesengrund", "followedUp", AT), "wiesengrund"), "12 days ago");
});

test("saved without a deadline, or closed, says when that happened", () => {
  assert.equal(when(savePosting(world, POSTINGS[0], AT), POSTINGS[0].id), "today");
  assert.match(when(world, "fliederhof"), /22 Dec/);
});
