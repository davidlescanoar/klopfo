import type { MetadataRoute } from "next";
import { LANGS } from "@/i18n";

const address = (lang: string) => `https://klopfo.com/${lang}`;
const languages = Object.fromEntries(LANGS.map((lang) => [lang, address(lang)]));

export const dynamic = "force-static";

/** Only the landing page: the demo and the legal pages stay out of search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.map((lang) => ({ url: address(lang), alternates: { languages } }));
}
