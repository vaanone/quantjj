"use client";

import { useEffect, useState } from "react";

/**
 * Live IST clock for the hero console panel header.
 * Renders a placeholder ("--:--:--") on the server and during first paint,
 * then updates every second on the client — this avoids any hydration
 * mismatch (server and first client render both show the placeholder).
 */
export function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Kolkata",
        hour12: false,
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="font-mono tabular-nums">{time || "--:--:--"}</span>;
}
