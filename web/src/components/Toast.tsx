"use client";

import { useStore } from "@/lib/store";

/** Also rendered inside an open sheet, because everything behind a sheet is covered and inert. */
export function Toast() {
  const { toast, t, undo } = useStore();
  return (
    <div className="toast-region" role="status">
      {toast && (
        <div className="toast" key={toast.id}>
          <span>{t(toast.key)}</span>
          {toast.undo && <button onClick={undo}>{t("app.undo")}</button>}
        </div>
      )}
    </div>
  );
}
