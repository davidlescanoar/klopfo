"use client";

import { SpilledPlant } from "@/components/drawings/Plant";
import { useStore } from "@/lib/store";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const store = useStore();
  return (
    <div className="page problem">
      <SpilledPlant />
      <h1>{store.t("error.title")}</h1>
      <p>{store.t("error.text")}</p>
      <button
        className="btn pri"
        onClick={() => {
          store.reset();
          reset();
        }}
      >
        {store.t("app.reset")}
      </button>
    </div>
  );
}
