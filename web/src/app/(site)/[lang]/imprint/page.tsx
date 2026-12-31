import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/landing/ContactForm";
import { SiteFrame } from "@/components/landing/SiteFrame";
import { isLang, translate, type MessageKey } from "@/i18n";
import { readImprint } from "@/lib/imprint";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  // It must be easy to find from the site, not from a search for the person's name.
  return { title: `${translate(lang, "legal.imprint")} · Klopfo`, robots: { index: false }, alternates: {} };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = (key: MessageKey) => translate(lang, key);
  const imprint = readImprint(process.env);
  return (
    <SiteFrame lang={lang} path="/imprint">
      <article className="legal">
        <h1>{t("legal.imprint")}</h1>
        <p className="small">{t("imprint.law")}</p>
        <address>
          David Lescano
          {imprint?.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        {imprint ? (
          <p>
            {t("imprint.email")}: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
          </p>
        ) : (
          <p className="note">{t("imprint.missing")}</p>
        )}
        <h2>{t("contact.title")}</h2>
        <p>{t("contact.text")}</p>
        <ContactForm lang={lang} />
      </article>
    </SiteFrame>
  );
}
