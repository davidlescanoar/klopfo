"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useStore } from "@/lib/store";
import { Icon } from "./Icon";
import { Toast } from "./Toast";

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Small line under the title. */
  detail?: string;
  /** Next to the title, for example a status. */
  aside?: ReactNode;
  large?: boolean;
}

/** Native dialog: focus trap, Escape and focus return come from the browser. */
export function Sheet({ title, onClose, children, detail, aside, large }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useStore();
  // Layout effect: it closes the dialog while it is still in the page, so the browser can return the focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={large ? "sheet large" : "sheet"}
      aria-labelledby="sheet-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="sheet-body">
        <div className="sheet-head">
          <div>
            <h2 id="sheet-title">{title}</h2>
            {detail && <p>{detail}</p>}
          </div>
          {aside}
          <button className="rnd" aria-label={t("app.close")} onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
      <Toast />
    </dialog>
  );
}
