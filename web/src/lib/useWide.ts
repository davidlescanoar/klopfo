"use client";

import { useSyncExternalStore } from "react";

/** The same width where the sidebar appears in globals.css. */
const QUERY = "(min-width: 960px)";

function subscribe(listener: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

/** On a computer, details open in place; on a phone, in a sheet. */
export const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
