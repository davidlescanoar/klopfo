"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LANG_NAMES, type MessageKey } from "@/i18n";
import { StoreProvider, useStore } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { Icon, type IconName } from "./Icon";
import { Toast } from "./Toast";

const NAV: { href: string; key: MessageKey; icon: IconName }[] = [
  { href: "/", key: "nav.today", icon: "today" },
  { href: "/check", key: "nav.check", icon: "door" },
  { href: "/applications", key: "nav.applications", icon: "list" },
];

function Shell({ children }: { children: ReactNode }) {
  const { t, lang, setLang, reset } = useStore();
  const path = usePathname();
  return (
    <div className="shell">
      <a className="skip" href="#main">
        {t("app.skip")}
      </a>
      <header className="topbar">
        <p className="wordmark">
          <span className="brand">{t("app.name")}</span>
          <span className="demo">{t("app.demo")}</span>
        </p>
        <label className="lang">
          <span className="sr">{t("app.language")}</span>
          <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {(Object.keys(LANG_NAMES) as Lang[]).map((l) => (
              <option key={l} value={l}>
                {LANG_NAMES[l]}
              </option>
            ))}
          </select>
          <Icon name="down" />
        </label>
      </header>
      <nav className="nav" aria-label={t("nav.label")}>
        {NAV.map(({ href, key, icon }) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
            <Icon name={icon} />
            <span>{t(key)}</span>
          </Link>
        ))}
      </nav>
      <main id="main" tabIndex={-1}>
        {children}
        <footer className="footer">
          <button className="link" onClick={reset}>
            {t("app.reset")}
          </button>
        </footer>
      </main>
      <Toast />
    </div>
  );
}

/** Shapes only: the language is not known until the browser reads the saved data. */
const Boot = () => (
  <div className="boot" aria-busy="true">
    <i />
    <div className="card">
      <i />
      <i />
      <i />
      <i />
    </div>
  </div>
);

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <StoreProvider fallback={<Boot />}>
      <Shell>{children}</Shell>
    </StoreProvider>
  );
}
