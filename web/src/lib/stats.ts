/**
 * Visitor statistics with PostHog in its cookieless mode. Its script is not loaded: only what is written here is sent.
 * Nothing is stored in the browser, and without NEXT_PUBLIC_POSTHOG_KEY nothing is sent at all.
 * "Cookieless tracking" must be on in the PostHog project, which otherwise drops every event without an error.
 */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const ENDPOINT = "https://eu.i.posthog.com/i/v0/e/";
const OFF = "klopfo-no-stats";

interface Page {
  host: string;
  path: string;
  search: string;
  referrer: string;
  lang: string;
  /** The browser's name and version, which it sends with every request anyway. */
  agent: string;
}
/** Everything that is counted besides visits. Never add something a person typed. */
export type Action =
  | "level" // changed the German level on the landing page
  | "own-posting" // pasted something of their own, which the demo cannot read yet
  | "answer" // saw an answer
  | "profile" // changed the profile
  | "save"
  | "discard"
  | "status"
  | "copy-message"
  | "report"
  | "language"
  | "contact";
type Details = Record<string, string>;

/** The website someone came from, without the exact page. */
function source(referrer: string, host: string) {
  const url = URL.canParse(referrer) ? new URL(referrer) : null;
  const known = url && url.host !== host;
  return { $referrer: known ? url.origin : "$direct", $referring_domain: known ? url.host : "$direct" };
}

/** What is sent for a visit or an action. Of the address, only the campaign of a shared link is kept. */
export function visit(key: string, page: Page, action?: Action, details?: Details) {
  const campaign: Details = Object.fromEntries(
    [...new URLSearchParams(page.search)].filter(([name]) => name.startsWith("utm_")),
  );
  const properties: Record<string, string | boolean> = {
    ...campaign,
    ...details,
    $cookieless_mode: true,
    $process_person_profile: false,
    $raw_user_agent: page.agent,
    $device_type: /Mobi/.test(page.agent) ? "Mobile" : "Desktop",
    $host: page.host,
    $pathname: page.path,
    $current_url: `https://${page.host}${page.path}`,
    ...source(page.referrer, page.host),
    language: page.lang,
  };
  return {
    api_key: key,
    event: action ?? "$pageview",
    // PostHog replaces it with a code that changes every day.
    distinct_id: "$posthog_cookieless",
    properties,
  };
}

/** Without storage a "no" could not be remembered, so then nobody is counted. */
export function isCounted(): boolean {
  try {
    return !localStorage.getItem(OFF);
  } catch {
    return false;
  }
}
/** Saying no is the only thing kept in the browser, because otherwise it would be forgotten. */
export function setCounted(counted: boolean) {
  try {
    if (counted) localStorage.removeItem(OFF);
    else localStorage.setItem(OFF, "1");
  } catch {
    // Storage blocked: isCounted already says no.
  }
}

function send(lang: string, action?: Action, details?: Details) {
  const asksNotTo = "globalPrivacyControl" in navigator && navigator.globalPrivacyControl;
  if (!KEY || asksNotTo || !isCounted()) return;
  const { host, pathname: path, search } = location;
  const page = { host, path, search, referrer: document.referrer, lang, agent: navigator.userAgent };
  const body = JSON.stringify(visit(KEY, page, action, details));
  // The statistics must never get in the way: a failure is ignored.
  fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
    credentials: "omit",
  }).catch(() => {});
}

export const countVisit = (lang: string) => send(lang);
export const count = (action: Action, details?: Details) => send(document.documentElement.lang, action, details);
