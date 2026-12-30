import assert from "node:assert/strict";
import { test } from "node:test";
import { reportRows } from "./report.ts";
import { newWorld, savePosting, setStatus } from "./world.ts";
import { POSTINGS } from "../data/postings.ts";

const NOW = Date.parse("2027-01-15T10:00:00Z");
const AT = new Date(NOW).toISOString();
const seeded = () => newWorld("lucia", NOW);

test("the report lists only what was sent, oldest first", () => {
  assert.deepEqual(
    reportRows(seeded().apps).map((r) => r.id),
    ["fliederhof", "morgenkranich", "wiesengrund"],
  );
});

test("the report is written in formal German", () => {
  const world = setStatus(seeded(), "wiesengrund", "withdrawn", AT);
  assert.deepEqual(
    reportRows(world.apps).map((r) => r.result),
    ["Absage", "Einladung zum Gespräch", "Zurückgezogen"],
  );
  assert.match(reportRows(world.apps)[0].date, /^\d{2}\.\d{2}\.\d{4}$/);
});

test("something saved and closed without being sent never appears", () => {
  const id = POSTINGS[0].id;
  const world = setStatus(savePosting(seeded(), POSTINGS[0], AT), id, "withdrawn", AT);
  assert.ok(!reportRows(world.apps).some((r) => r.id === id));
});
