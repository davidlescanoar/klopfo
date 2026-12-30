import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDate, translate } from "./index.ts";

test("a language and its level stay on the same line", () => {
  assert.equal(
    translate("en", "reason.lang.german.missing", { need: "C1", have: "B1" }),
    "It asks for German\u00a0C1 and you have\u00a0B1 today.",
  );
});

test("the report shows full dates, with the year", () => {
  assert.equal(formatDate("de", "2026-12-05T10:00:00", "full"), "05.12.2026");
  assert.equal(formatDate("en", "2026-12-05T10:00:00", "full"), "05/12/2026");
});
