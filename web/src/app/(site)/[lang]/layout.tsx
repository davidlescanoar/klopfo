import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLang, LANGS, translate } from "@/i18n";
import "../../globals.css";
import "./landing.css";

interface Props {
  params: Promise<{ lang: string }>;
}

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = `Klopfo: ${translate(lang, "landing.title")}`;
  const description = translate(lang, "landing.lead");
  return {
    metadataBase: new URL("https://klopfo.com"),
    title,
    description,
    openGraph: { title, description, url: `/${lang}`, siteName: "Klopfo", locale: lang, type: "website" },
    alternates: { canonical: `/${lang}`, languages: { en: "/en", es: "/es", de: "/de", "x-default": "/" } },
    // Not public yet. Remove when the site goes live.
    robots: { index: false },
  };
}

export { viewport } from "@/lib/viewport";

export default async function SiteLayout({ children, params }: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
