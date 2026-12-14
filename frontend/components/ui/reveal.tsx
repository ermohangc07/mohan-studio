"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** The HTML element to render. Use "ul" or "ol" for lists. */
  as?: "div" | "ul" | "ol";
  /** Reveal each direct child one after another (60ms apart). */
  stagger?: boolean;
};

/**
 * Fades and lifts its content into view the first time it scrolls onto the
 * screen. The server HTML is always visible: only JavaScript hides content,
 * and only when it is below the fold, so nothing is lost without
 * JavaScript, and reduced-motion users see everything straight away.
 * The look of the effect lives in globals.css ([data-reveal]).
 */
export function Reveal({
  children,
  className,
  as = "div",
  stagger = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen when the page loads: leave it alone (no flash).
    if (root.getBoundingClientRect().top < window.innerHeight) return;

    const targets = stagger
      ? (Array.from(root.children) as HTMLElement[])
      : [root];

    targets.forEach((element, i) => {
      element.dataset.reveal = "waiting";
      if (stagger) element.style.transitionDelay = `${i * 60}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        targets.forEach((element, i) => {
          element.dataset.reveal = "shown";
          // Remove the stagger delay afterwards so hover effects stay instant.
          if (stagger) {
            window.setTimeout(() => {
              element.style.transitionDelay = "";
            }, 700 + i * 60);
          }
        });
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(root);

    return () => observer.disconnect();
  }, [stagger]);

  if (as === "ul") {
    return (
      <ul ref={ref as React.RefObject<HTMLUListElement | null>} className={className}>
        {children}
      </ul>
    );
  }
  if (as === "ol") {
    return (
      <ol ref={ref as React.RefObject<HTMLOListElement | null>} className={className}>
        {children}
      </ol>
    );
  }
  return (
    <div ref={ref as React.RefObject<HTMLDivElement | null>} className={className}>
      {children}
    </div>
  );
}
