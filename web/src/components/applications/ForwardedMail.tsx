"use client";

import { useStore } from "@/lib/store";
import { useFocusOnOpen } from "@/lib/useFocusOnOpen";
import { type Application } from "@/lib/types";
import { Icon } from "../Icon";

/** The e-mail that has arrived and still needs a "yes, that is right". */
export const arrived = (world: ReturnType<typeof useStore>["world"]) =>
  world.mail && !world.mail.confirmed ? world.apps.find((a) => a.id === world.mail?.appId) : undefined;

export function MailArrived({ app }: { app: Application }) {
  const { t, confirmMail, rejectMail } = useStore();
  const heading = useFocusOnOpen(app.id);
  return (
    <section className="card mail">
      <div className="mail-head">
        <span className="chip">
          <Icon name="mail" />
        </span>
        <h2 ref={heading} tabIndex={-1}>
          {t("mail.from", { company: app.company })}
        </h2>
      </div>
      <blockquote>{t("mail.body")}</blockquote>
      <p>{t("mail.result")}</p>
      <p className="ask">{t("mail.right")}</p>
      <div className="acts">
        <button className="btn qt" onClick={rejectMail}>
          {t("mail.no")}
        </button>
        <button className="btn pri" onClick={confirmMail}>
          {t("mail.yes")}
        </button>
      </div>
    </section>
  );
}

export function MailDemo() {
  const { t, world, receiveMail } = useStore();
  const target = world.mail ? undefined : world.apps.find((a) => a.mailDemo && a.status === "saved");
  if (!target) return null;
  return (
    <section className="card mail idle">
      <div className="mail-head">
        <span className="chip">
          <Icon name="mail" />
        </span>
        <h2>{t("mail.title")}</h2>
      </div>
      <p>{t("mail.text")}</p>
      <button className="btn qt wide" onClick={() => receiveMail(target.id)}>
        {t("mail.simulate")}
      </button>
    </section>
  );
}
