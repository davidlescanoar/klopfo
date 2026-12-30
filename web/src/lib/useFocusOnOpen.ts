import { useEffect, useRef } from "react";

/** Starts a new view at the top with the focus on its heading, so a screen reader starts there too. */
export function useFocusOnOpen(view: string) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [view]);
  return heading;
}
