import Link from "next/link";
import type { ReactNode } from "react";
import { translate } from "@/i18n";
import type { Lang } from "@/lib/types";
import { LanguageMenu } from "../LanguageMenu";
import { LegalLinks } from "../LegalLinks";
import { Logo } from "../Logo";
import { StatsQuestion } from "../StatsQuestion";
import { Visits } from "../Visits";

interface Props {
  lang: Lang;
  /** The page after the language, for example "/privacy". */
  path?: string;
  children: ReactNode;
}

export function SiteFrame({ lang, path = "", children }: Props) {
  return (
    <div className="site">
      <Visits lang={lang} />
      <header className="site-top">
        <Link className="brand" href={`/${lang}`}>
          <Logo />
          {translate(lang, "app.name")}
        </Link>
        <LanguageMenu lang={lang} label={translate(lang, "app.language")} path={path} />
      </header>
      <main>{children}</main>
      <footer className="site-foot small">
        <span>{translate(lang, "landing.by")}</span>
        <LegalLinks lang={lang} />
      </footer>
      {path !== "/privacy" && <StatsQuestion lang={lang} />}
    </div>
  );
}
