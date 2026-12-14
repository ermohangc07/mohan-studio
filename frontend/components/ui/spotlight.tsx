"use client";

import type { PointerEvent } from "react";
import { cn } from "@/lib/cn";

/**
 * Wraps a card and tells CSS where the mouse is, through the --spot-x and
 * --spot-y variables. The glow itself is drawn by the .spotlight class in
 * globals.css, which shows it only for mouse users who allow motion.
 */
export function Spotlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn("spotlight relative rounded-card", className)}
    >
      {children}
    </div>
  );
}
