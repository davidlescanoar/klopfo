/**
 * Visitor statistics with PostHog, in two steps.
 * Everybody: visits and actions in its cookieless mode, plus the country. Its script is not loaded, only what is written
 * here is sent, and nothing is stored in the browser.
 * People who agree: also returning visits, clicks and recordings, with its script and its cookies (statsWithConsent.ts).
 * Without NEXT_PUBLIC_POSTHOG_KEY nothing is sent at all. "Cookieless tracking" must be on in the PostHog project, which
 * otherwise drops every cookieless event without an error.
 */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const ENDPOINT = "https://eu.i.posthog.com/i/v0/e/";
const CHOICE = "klopfo-stats";

/** What a visitor allows: nothing, counting without cookies, or everything. */
export type Choice = "none" | "basic" | "all";

interface Page {
  host: string;
  path: string;
  search: string;
  referrer: string;
  lang: string;
  /** The browser's name and version, which it sends with every request anyway. */
  agent: string;
  /** Two letters, or empty when it is not known. */
  country: string;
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
  // PostHog drops the IP address before it can look up the country, so it has to be told.
  const place: Details = page.country
    ? {
        $geoip_country_code: page.country,
        $geoip_country_name: new Intl.DisplayNames("en", { type: "region" }).of(page.country) ?? page.country,
      }
    : {};
  const properties: Record<string, string | boolean> = {
    ...campaign,
    ...place,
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

/** What the visitor answered. Nothing yet: undefined. */
export function savedChoice(): Choice | undefined {
  // A browser can say no for the person. And without storage a "no" could not be remembered.
  if ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl) return "none";
  try {
    const saved = localStorage.getItem(CHOICE);
    return saved === "none" || saved === "basic" || saved === "all" ? saved : undefined;
  } catch {
    return "none";
  }
}

const listeners = new Set<() => void>();
export function onChoice(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export async function choose(choice: Choice) {
  const before = savedChoice();
  try {
    localStorage.setItem(CHOICE, choice);
  } catch {
    // Storage blocked: savedChoice already says no.
  }
  listeners.forEach((tell) => tell());
  if (savedChoice() === "all") void withConsent();
  else if (before === "all") await (await import("./statsWithConsent")).stop();
}

/** Only for the people who agree: nobody else downloads it. */
const withConsent = async () => (await import("./statsWithConsent")).start(KEY);

let country: Promise<string> | undefined;
/** Asked once per page load. Without an answer the visit is counted without a country. */
const findCountry = () =>
  (country ??= fetch("/api/country", { signal: AbortSignal.timeout(2000) })
    .then((answer) => (answer.ok ? answer.text() : ""))
    .then((text) => (/^[A-Z]{2}$/.test(text) ? text : ""))
    .catch(() => ""));

/** The statistics must never get in the way: a failure is ignored. */
async function send(lang: string, action?: Action, details?: Details) {
  const choice = savedChoice();
  if (!KEY || choice === "none") return;
  try {
    if (choice === "all") {
      (await withConsent())?.capture(action ?? "$pageview", { ...details, language: lang });
      return;
    }
    const { host, pathname: path, search } = location;
    const page = { host, path, search, referrer: document.referrer, lang, agent: navigator.userAgent };
    const body = JSON.stringify(visit(KEY, { ...page, country: await findCountry() }, action, details));
    await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
      credentials: "omit",
    });
  } catch {}
}

export const countVisit = (lang: string) => void send(lang);
export const count = (action: Action, details?: Details) => void send(document.documentElement.lang, action, details);
