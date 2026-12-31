import { useEffect, useRef, useState } from "react";

const DURATION = 700;

/** Moves a number to its target, like a door on its hinges. It jumps there when motion is off or reduced. */
export function useSwing(target: number, moves: boolean): number {
  const [still] = useState(
    () => !moves || (typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches),
  );
  const [value, setValue] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    if (still || current.current === target) return;
    const from = current.current;
    let start: number | undefined;
    let frame = requestAnimationFrame(function step(time) {
      start ??= time;
      const progress = Math.min(1, (time - start) / DURATION);
      current.current = progress === 1 ? target : from + (target - from) * (1 - (1 - progress) ** 3);
      setValue(current.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, still]);

  return still ? target : value;
}
