"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
});

// Re-render once every 30 seconds so the minutes stay correct.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

function getTime() {
  return formatter.format(new Date());
}

/**
 * Mohan's local time in Kathmandu (NPT, UTC+5:45). The server renders a
 * placeholder and the browser fills in the real time, so the static HTML
 * never shows a stale clock and React never sees a hydration mismatch.
 */
export function KathmanduTime() {
  const time = useSyncExternalStore(subscribe, getTime, () => null);
  return (
    <span className="tabular-nums">
      {time ?? "--:--"} NPT
    </span>
  );
}
