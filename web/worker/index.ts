/** The little that a file cannot do: choose the language of the front page, say the country and pass on a message. */

export interface Email {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}

/** What wrangler.jsonc gives to this program. */
export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EMAIL: { send(email: Email): Promise<unknown> };
  CONTACT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  CONTACT_FROM: string;
  CONTACT_TO: string;
}

const MAX_BYTES = 50_000;
const MAX_MESSAGE = 5_000;
const MAX_EMAIL = 254;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const answer = (status: number) => new Response(null, { status });

function frontPage(request: Request, url: URL) {
  const lang = /^(es|de)\b/i.exec(request.headers.get("accept-language") ?? "")?.[1].toLowerCase() ?? "en";
  return new Response(null, { status: 307, headers: { location: `${url.origin}/${lang}${url.search}` } });
}

/** The country of the visit, for the statistics. The IP address it comes from goes no further. */
function country(request: Request) {
  const code = (request as Request & { cf?: { country?: string } }).cf?.country ?? "";
  // XX is unknown and T1 is the Tor network.
  const known = /^[A-Z]{2}$/.test(code) && code !== "XX";
  return new Response(known ? code : "", { headers: { "cache-control": "no-store", "content-type": "text/plain" } });
}

/** Nothing is stored here: the message goes to the mailbox, or the person is told that it did not. */
async function contact(request: Request, url: URL, env: Env) {
  if (request.method !== "POST") return answer(405);
  if (request.headers.get("origin") !== url.origin) return answer(403);
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return answer(413);
  const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
  if (!success) return answer(429);

  const fields = new URLSearchParams(await request.text());
  // People do not see this field. Programs get the same answer as everyone, so that they do not try again.
  if (fields.get("website")) return answer(204);
  const email = fields.get("email") ?? "";
  const text = (fields.get("message") ?? "").trim();
  if (!EMAIL.test(email) || email.length > MAX_EMAIL || !text || text.length > MAX_MESSAGE) return answer(400);

  try {
    const subject = `Klopfo: message from ${email}`;
    await env.EMAIL.send({ from: env.CONTACT_FROM, to: env.CONTACT_TO, replyTo: email, subject, text });
    return answer(204);
  } catch (error) {
    // The reason, never the message or the address.
    console.error("contact", error instanceof Error && "code" in error ? error.code : "failed");
    return answer(502);
  }
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/") return frontPage(request, url);
    if (url.pathname === "/api/country") return country(request);
    if (url.pathname === "/api/contact") return contact(request, url, env);
    return env.ASSETS.fetch(request);
  },
};

export default worker;
