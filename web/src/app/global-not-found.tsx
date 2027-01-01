import type { Metadata } from "next";
import Link from "next/link";
import { SpilledPlant } from "@/components/drawings/Plant";
import { Logo } from "@/components/Logo";
import { translate } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found · Klopfo" };
export { viewport } from "@/lib/viewport";

/** English first, under its title. */
const ORDER = ["en", "es", "de"] as const;

/** An unknown address does not say which language the person reads, so this page speaks all three. */
export default function NotFoundPage() {
  return (
    <html lang="en">
      <body>
        <main className="problem missing">
          <span className="brand">
            <Logo />
            Klopfo
          </span>
          <SpilledPlant />
          <h1>{translate("en", "missing.title")}</h1>
          <ul>
            {ORDER.map((lang) => (
              <li key={lang} lang={lang}>
                {lang !== "en" && <span>{translate(lang, "missing.title")}</span>}
                <Link className="btn qt" href={`/${lang}`}>
                  {translate(lang, "missing.home")}
                </Link>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
