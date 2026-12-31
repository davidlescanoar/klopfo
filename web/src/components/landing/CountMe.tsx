"use client";

import { useState, useSyncExternalStore } from "react";
import { isCounted, setCounted } from "@/lib/stats";

const never = () => () => {};

/** Lets a visitor stay out of the statistics. */
export function CountMe({ label }: { label: string }) {
  const saved = useSyncExternalStore(never, isCounted, () => true);
  const [chosen, setChosen] = useState<boolean>();
  return (
    <label className="count-me">
      <input
        type="checkbox"
        checked={chosen ?? saved}
        onChange={(e) => {
          setCounted(e.target.checked);
          setChosen(isCounted());
        }}
      />
      {label}
    </label>
  );
}
