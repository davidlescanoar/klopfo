import Link from "next/link";
import { translate } from "@/i18n";
import type { Lang } from "@/lib/types";

/** On every page: German law asks for the legal notice to be easy to find from anywhere. */
export function LegalLinks({ lang }: { lang: Lang }) {
  return (
    <>
      <Link className="link" href={`/${lang}/imprint`}>
        {translate(lang, "legal.imprint")}
      </Link>
      <Link className="link" href={`/${lang}/privacy`}>
        {translate(lang, "legal.privacy")}
      </Link>
    </>
  );
}
