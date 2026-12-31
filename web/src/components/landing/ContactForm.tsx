"use client";

import { useState, type FormEvent } from "react";
import { translate, type MessageKey } from "@/i18n";
import { count } from "@/lib/stats";
import type { Lang } from "@/lib/types";

/** Netlify stores the message and forwards it. It finds the fields in public/__forms.html, so keep both in step. */
export function ContactForm({ lang }: { lang: Lang }) {
  const t = (key: MessageKey) => translate(lang, key);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>);
    setState("sending");
    try {
      const { ok } = await fetch("/__forms.html", { method: "POST", body });
      setState(ok ? "sent" : "failed");
      if (ok) count("contact");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent")
    return (
      <p className="card contact" role="status">
        {t("contact.sent")}
      </p>
    );
  return (
    <form className="card contact" onSubmit={submit}>
      <input type="hidden" name="form-name" value="contact" />
      {/* People do not see this field. Programs that fill in every field give themselves away. */}
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <label className="field" htmlFor="contact-email">
        {t("contact.email")}
      </label>
      <input id="contact-email" name="email" type="email" autoComplete="email" required />
      <label className="field" htmlFor="contact-message">
        {t("contact.message")}
      </label>
      <textarea id="contact-message" name="message" rows={5} required />
      {state === "failed" && (
        <p className="error" role="alert">
          {t("contact.failed")}
        </p>
      )}
      <button className="btn pri" disabled={state === "sending"}>
        {t("contact.send")}
      </button>
    </form>
  );
}
