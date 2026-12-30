"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Icon } from "../Icon";

const THRESHOLD = 96;

/** Swiping is a shortcut only: every action also has a visible button, on the card or inside it. */
export function Swipe({
  right,
  left,
  onRight,
  onLeft,
  children,
}: {
  right?: string;
  left?: string;
  onRight?: () => void;
  onLeft?: () => void;
  children: ReactNode;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  const [dx, setDx] = useState(0);

  const move = (e: PointerEvent) => {
    if (!start.current) return;
    const x = e.clientX - start.current.x;
    if (Math.abs(x) < 10) return;
    moved.current = true;
    setDx(Math.max(onLeft ? -140 : 0, Math.min(onRight ? 140 : 0, x)));
  };
  const end = () => {
    if (start.current && dx >= THRESHOLD) onRight?.();
    if (start.current && dx <= -THRESHOLD) onLeft?.();
    start.current = null;
    setDx(0);
  };
  return (
    <div className="swipe">
      {dx !== 0 && (
        <div className={dx > 0 ? "swipe-under right" : "swipe-under left"} aria-hidden="true">
          <Icon name={dx > 0 ? "send" : "archive"} />
          <span>{dx > 0 ? right : left}</span>
        </div>
      )}
      <div
        className="swipe-top"
        style={dx ? { transform: `translateX(${dx}px)`, transition: "none" } : undefined}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") {
            start.current = { x: e.clientX, y: e.clientY };
            moved.current = false;
          }
        }}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={() => {
          start.current = null;
          setDx(0);
        }}
        onClickCapture={(e) => {
          if (moved.current) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = false;
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
