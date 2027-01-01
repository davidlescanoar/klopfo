import { useSyncExternalStore } from "react";
import { onChoice, savedChoice } from "@/lib/stats";

/** The visitor's answer about the statistics. "loading" until the browser is asked. */
export const useChoice = () => useSyncExternalStore(onChoice, savedChoice, () => "loading" as const);
