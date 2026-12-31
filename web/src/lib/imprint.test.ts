import assert from "node:assert/strict";
import { test } from "node:test";
import { readImprint } from "./imprint.ts";

test("the site is public only when the legal notice is complete", () => {
  assert.equal(readImprint({}), null);
  assert.equal(readImprint({ IMPRINT_ADDRESS: "Musterweg 1, 12345 Musterstadt" }), null);
  assert.equal(readImprint({ IMPRINT_ADDRESS: "  ", IMPRINT_EMAIL: "hello@example.com" }), null);
});

test("each part of the address goes on its own line", () => {
  assert.deepEqual(
    readImprint({ IMPRINT_ADDRESS: "Musterweg 1, 12345 Musterstadt", IMPRINT_EMAIL: " hello@example.com " }),
    { address: ["Musterweg 1", "12345 Musterstadt"], email: "hello@example.com" },
  );
});
