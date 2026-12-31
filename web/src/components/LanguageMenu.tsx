"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LANG_NAMES, LANGS } from "@/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";

interface Props {
  lang: Lang;
  label: string;
  /** Without it, each language is a link to the same page in that language. */
  onPick?: (lang: Lang) => void;
  /** The page after the language, for example "/privacy". */
  path?: string;
}

/** Each language is written in its own words, so people find theirs even when they cannot read the page. */
export function LanguageMenu({ lang, label, onPick, path = "" }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div className="lang" ref={box} onKeyDown={(e) => open && e.key === "Escape" && close()}>
      <button ref={trigger} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="english" />
        <span className="sr">{label}: </span>
        <span lang={lang}>{LANG_NAMES[lang]}</span>
        <Icon name="down" />
      </button>
      {open && (
        <ul className="lang-menu">
          {LANGS.map((l) => {
            const option = {
              lang: l,
              "aria-current": l === lang || undefined,
              children: (
                <>
                  {LANG_NAMES[l]}
                  {l === lang && <Icon name="done" />}
                </>
              ),
            };
            return (
              <li key={l}>
                {onPick ? (
                  <button
                    {...option}
                    onClick={() => {
                      onPick(l);
                      close();
                    }}
                  />
                ) : (
                  <Link {...option} href={`/${l}${path}`} hrefLang={l} onClick={close} />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
