import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountMe } from "@/components/landing/CountMe";
import { SiteFrame } from "@/components/landing/SiteFrame";
import { formatDate, isLang, translate } from "@/i18n";
import { HOST_PRIVACY, PRIVACY, UPDATED } from "@/legal/privacy";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: `${translate(lang, "legal.privacy")} · Klopfo`, robots: { index: false }, alternates: {} };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <SiteFrame lang={lang} path="/privacy">
      <article className="legal">
        <h1>{translate(lang, "legal.privacy")}</h1>
        {PRIVACY[lang].map(({ title, text, choice }) => (
          <section key={title}>
            <h2>{title}</h2>
            {text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {choice && <CountMe label={translate(lang, "legal.count")} />}
          </section>
        ))}
        <p>
          <a href={HOST_PRIVACY}>{translate(lang, "legal.host")}</a>
        </p>
        <p className="small">{translate(lang, "legal.updated", { date: formatDate(lang, UPDATED, "full") })}</p>
      </article>
    </SiteFrame>
  );
}
