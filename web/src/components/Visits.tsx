"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { countVisit } from "@/lib/stats";
import type { Lang } from "@/lib/types";

/** Counts each page once, also when the browser does not load a new document. */
export function Visits({ lang }: { lang: Lang }) {
  const path = usePathname();
  const counted = useRef("");
  useEffect(() => {
    if (counted.current === path) return;
    counted.current = path;
    countVisit(lang);
  }, [path, lang]);
  return null;
}
