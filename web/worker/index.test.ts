import assert from "node:assert/strict";
import { test } from "node:test";
import worker, { type Email, type Env } from "./index.ts";

const SITE = "https://klopfo.com";

function setup({ allowed = true, fails = false } = {}) {
  const sent: Email[] = [];
  const env: Env = {
    ASSETS: { fetch: async () => new Response("a page") },
    EMAIL: {
      send: async (email) => {
        if (fails) throw new Error("no e-mail today");
        sent.push(email);
      },
    },
    CONTACT_LIMIT: { limit: async () => ({ success: allowed }) },
    CONTACT_FROM: "form@example.com",
    CONTACT_TO: "team@example.com",
  };
  return { env, sent };
}

const open = (path: string, language?: string) =>
  worker.fetch(new Request(SITE + path, { headers: language ? { "accept-language": language } : {} }), setup().env);

const message = { email: "lucia@example.com", message: "Hello & thanks", website: "" };
const write = (env: Env, fields: Record<string, string> = message, headers: Record<string, string> = {}) =>
  worker.fetch(
    new Request(`${SITE}/api/contact`, {
      method: "POST",
      body: new URLSearchParams(fields),
      headers: { origin: SITE, ...headers },
    }),
    env,
  );

test("the front page opens in the browser's language, or in English", async () => {
  for (const [language, page] of [
    ["es-AR,es;q=0.9,en;q=0.8", "/es"],
    ["de", "/de"],
    ["en-GB", "/en"],
    ["fr-FR,fr;q=0.9", "/en"],
    ["est", "/en"],
    [undefined, "/en"],
  ] as const) {
    const response = await open("/", language);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), SITE + page);
  }
});

test("the front page keeps where a visit came from", async () => {
  const response = await open("/?utm_source=reddit", "de");
  assert.equal(response.headers.get("location"), `${SITE}/de?utm_source=reddit`);
});

test("the country is two letters, or nothing when it is not known", async () => {
  for (const [code, said] of [
    ["DE", "DE"],
    ["XX", ""],
    ["T1", ""],
    [undefined, ""],
  ]) {
    const request = Object.assign(new Request(`${SITE}/api/country`), { cf: { country: code } });
    assert.equal(await (await worker.fetch(request, setup().env)).text(), said);
  }
});

test("everything else is a file", async () => {
  assert.equal(await (await open("/es")).text(), "a page");
});

test("a message goes to the mailbox, and answering it reaches the person", async () => {
  const { env, sent } = setup();
  assert.equal((await write(env)).status, 204);
  assert.deepEqual(sent, [
    {
      from: "form@example.com",
      to: "team@example.com",
      replyTo: "lucia@example.com",
      subject: "Klopfo: message from lucia@example.com",
      text: "Hello & thanks",
    },
  ]);
});

test("a program that fills in the hidden field learns nothing and sends nothing", async () => {
  const { env, sent } = setup();
  assert.equal((await write(env, { ...message, website: "https://spam.example" })).status, 204);
  assert.equal(sent.length, 0);
});

test("incomplete, oversized or forged messages are refused", async () => {
  const { env, sent } = setup();
  for (const wrong of [
    { email: "" },
    { email: "lucia" },
    { email: "lucia@example.com\r\nBcc: all@example.com" },
    { email: `${"a".repeat(250)}@example.com` },
    { message: "  " },
    { message: "a".repeat(5001) },
  ]) {
    assert.equal((await write(env, { ...message, ...wrong })).status, 400, JSON.stringify(wrong).slice(0, 60));
  }
  assert.equal((await write(env, message, { origin: "https://other.example" })).status, 403);
  assert.equal((await write(env, message, { "content-length": "1000000" })).status, 413);
  assert.equal(sent.length, 0);
});

test("only the form can use its address", async () => {
  assert.equal((await open("/api/contact")).status, 405);
});

test("too many messages are stopped, and a failure is reported", async () => {
  const limited = setup({ allowed: false });
  assert.equal((await write(limited.env)).status, 429);
  assert.equal(limited.sent.length, 0);
  assert.equal((await write(setup({ fails: true }).env)).status, 502);
});
