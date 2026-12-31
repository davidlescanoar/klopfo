import type { Lang } from "../lib/types.ts";
import de from "./de.json" with { type: "json" };
import en from "./en.json" with { type: "json" };
import es from "./es.json" with { type: "json" };

export type MessageKey = keyof typeof en;
export type Params = Record<string, string | number>;

// Typing each file against the English keys makes a missing translation a build error.
const MESSAGES: Record<Lang, Record<MessageKey, string>> = { es, en, de };
export const LANG_NAMES: Record<Lang, string> = { es: "Español", en: "English", de: "Deutsch" };
export const LANGS = Object.keys(LANG_NAMES) as Lang[];
export const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);
export const LOCALES: Record<Lang, string> = { es: "es-ES", en: "en-GB", de: "de-DE" };

export function translate(lang: Lang, key: MessageKey, params: Params = {}): string {
  const text = MESSAGES[lang][key].replace(/\{(\w+)\}/g, (whole, name) => String(params[name] ?? whole));
  // "German C1" must not split across two lines.
  return text.replace(/ ([ABC][12])\b/g, "\u00a0$1");
}

const DATE_STYLES = {
  /** 5 Jan */
  short: { day: "numeric", month: "short" },
  /** Tuesday 5 January */
  long: { weekday: "long", day: "numeric", month: "long" },
  /** Tuesday 5 January at 14:00 */
  time: { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" },
  /** Tue 5 Jan, 14:00 */
  compact: { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" },
  /** 05/01/2027 */
  full: { day: "2-digit", month: "2-digit", year: "numeric" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export function formatDate(lang: Lang, iso: string, style: keyof typeof DATE_STYLES = "short"): string {
  return new Intl.DateTimeFormat(LOCALES[lang], DATE_STYLES[style]).format(new Date(iso));
}
