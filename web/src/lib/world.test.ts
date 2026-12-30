import assert from "node:assert/strict";
import { test } from "node:test";
import { POSTINGS } from "../data/postings.ts";
import { sentAt } from "./today.ts";
import * as w from "./world.ts";

const NOW = Date.parse("2027-01-15T10:00:00Z");
const AT = new Date(NOW).toISOString();
const fresh = () => w.newWorld("lucia", NOW);
const app = (world: w.World, id: string) => {
  const found = world.apps.find((a) => a.id === id);
  assert.ok(found, `${id} should exist`);
  return found;
};

test("saving a posting puts it first and clears an earlier discard", () => {
  const posting = POSTINGS[0];
  const world = w.savePosting(w.discardPosting(fresh(), posting.id), posting, AT);
  assert.equal(world.apps[0].id, posting.id);
  assert.equal(world.apps[0].status, "saved");
  assert.deepEqual(world.discarded, []);
});

test("saving the same posting twice keeps its progress", () => {
  const sent = w.setStatus(w.savePosting(fresh(), POSTINGS[0], AT), POSTINGS[0].id, "sent", AT);
  assert.equal(w.savePosting(sent, POSTINGS[0], AT), sent);
});

test("discarding twice records it once", () => {
  assert.deepEqual(w.discardPosting(w.discardPosting(fresh(), "x"), "x").discarded, ["x"]);
});

test("closing and reopening restores the application exactly, including the date it was sent", () => {
  for (const id of ["morgenkranich", "wiesengrund", "tannwald"]) {
    const before = fresh();
    const reopened = w.reopen(w.setStatus(before, id, "withdrawn", AT), id);
    assert.deepEqual(app(reopened, id), app(before, id));
  }
});

test("reopening a rejected application returns it to its last open status", () => {
  const before = app(fresh(), "fliederhof");
  const after = app(w.reopen(fresh(), "fliederhof"), "fliederhof");
  assert.equal(after.status, "sent");
  assert.equal(sentAt(after), sentAt(before));
});

test("a forwarded e-mail marks the application as sent and stores the proof", () => {
  const world = w.receiveMail(fresh(), "tannwald", AT);
  assert.equal(app(world, "tannwald").status, "sent");
  assert.equal(sentAt(app(world, "tannwald")), AT);
  assert.ok(app(world, "tannwald").proof);
  assert.deepEqual(world.mail, { appId: "tannwald", confirmed: false });
  assert.equal(w.confirmMail(world).mail?.confirmed, true);
});

test("saying the e-mail was wrong restores the application", () => {
  assert.deepEqual(w.rejectMail(w.receiveMail(fresh(), "tannwald", AT)), fresh());
});

test("changes never modify the previous world, so undo is safe", () => {
  const world = fresh();
  const copy = structuredClone(world);
  w.setStatus(world, "tannwald", "sent", AT);
  w.receiveMail(world, "tannwald", AT);
  w.addEvent(world, "wiesengrund", "followedUp", AT);
  w.postpone(world, "follow:wiesengrund", AT);
  assert.deepEqual(world, copy);
});

test("damaged or outdated saved data is ignored instead of breaking the app", () => {
  const good = w.newState("es", NOW);
  assert.deepEqual(w.parseState(JSON.stringify(good)), good);
  for (const raw of [
    null,
    "",
    "{",
    "null",
    "[]",
    '{"lang":"es"}',
    JSON.stringify({ ...good, lang: "fr" }),
    JSON.stringify({ ...good, worlds: {} }),
  ]) {
    assert.equal(w.parseState(raw), null, String(raw));
  }
});
