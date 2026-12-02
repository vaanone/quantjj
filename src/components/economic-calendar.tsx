"use client";

import { useEffect, useState } from "react";

interface CalendarEvent {
  id: string;
  title: string;
  country: string;
  timeUtc: string;
  timeIst: string;
  dateLabel: string;
  impactStars: number;
  impactLabel: "Low" | "Medium" | "High" | "Holiday";
  forecast: string;
  previous: string;
  isToday: boolean;
  isPast: boolean;
}

interface CalendarResponse {
  events: CalendarEvent[];
  todayIst: string;
  source: string;
  fetchedAt: string;
}

const COUNTRY_FLAG: Record<string, string> = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  JPY: "🇯🇵",
  AUD: "🇦🇺",
  CAD: "🇨🇦",
  CHF: "🇨🇭",
  CNY: "🇨🇳",
  NZD: "🇳🇿",
};

/**
 * Economic Calendar — Forex Factory feed, styled for the matte black +
 * shining red / gold theme.
 *
 * Shows today's HIGH-impact (3-star) USD events plus upcoming USD
 * high-impact events later in the week. Data comes from our
 * /api/economic-calendar route which proxies the free Forex Factory
 * fair-economy JSON feed.
 *
 * Rendered in the hero above the "Forex · Quant · Automation" badge.
 * Event cards stack vertically on mobile and scroll horizontally on sm+.
 */
export function EconomicCalendar() {
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchEvents = async () => {
      try {
        const res = await fetch("/api/economic-calendar", { cache: "no-store" });
        if (!res.ok) return;
        const json: CalendarResponse = await res.json();
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    };

    fetchEvents();
    // Refresh every 1 minute so upcoming events and "today vs later this
    // week" transitions stay current without user action.
    const interval = setInterval(fetchEvents, 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // Skeleton while loading
  if (loading) {
    return (
      <div className="rounded-xl border border-[#FF2A3C]/25 bg-[#FF2A3C]/[0.04] py-3">
        <div className="flex items-center gap-3 px-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF2A3C]/70">
            Economic Calendar
          </span>
          <div className="h-3 flex-1 animate-pulse rounded bg-white/5" />
        </div>
      </div>
    );
  }

  const events = data?.events ?? [];

  // If the feed is unreachable or the whole week has no USD high-impact
  // events, hide the panel entirely (no header, no empty message). It
  // reappears automatically on the next 1-minute refresh.
  if (events.length === 0) return null;

  const todayCount = events.filter((e) => e.isToday).length;

  return (
    <div className="rounded-xl border border-[#FF2A3C]/25 bg-[#FF2A3C]/[0.04]">
      {/* Header row — wraps to a second line on mobile */}
      <div className="flex flex-wrap items-center justify-between gap-y-1 px-4 pt-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF2A3C] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF2A3C]" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/70">
            Economic Calendar
          </span>
          <span className="font-mono text-[10px] text-white/30">·</span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF2A3C]">
            US 3 ★ High Impact
          </span>
        </div>
        <div className="flex items-center gap-2">
          {todayCount > 0 && (
            <span className="rounded-full border border-[#FF2A3C]/30 bg-[#FF2A3C]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#FF2A3C]">
              {todayCount} TODAY
            </span>
          )}
          <span className="font-mono text-[10px] text-white/40">
            IST · Source: Forex Factory
          </span>
        </div>
      </div>

      {/* Event list — stacks vertically on mobile, horizontal scroll on sm+ */}
      <div className="overflow-x-auto px-4 pb-2.5 pt-2 sm:block">
        <div className="flex flex-col gap-2 sm:w-max sm:min-w-full sm:flex-row">
          {events.map((e) => {
            const flag = COUNTRY_FLAG[e.country] ?? "🏳";
            const stars = "★".repeat(Math.max(1, e.impactStars));

            return (
              <div
                key={e.id}
                className={`flex flex-col gap-1 rounded-md border px-3 py-2 transition-colors sm:min-w-[230px] sm:max-w-[260px] ${
                  e.isToday
                    ? "border-[#FF2A3C]/40 bg-[#FF2A3C]/[0.08]"
                    : "border-white/10 bg-white/[0.03] hover:border-[#FF2A3C]/30"
                }`}
              >
                {/* Top row: time + date + stars */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-white/80">
                      {e.timeIst}
                    </span>
                    <span
                      className={`rounded px-1.5 py-px font-mono text-[9px] font-bold uppercase tracking-wide ${
                        e.dateLabel === "Today"
                          ? "bg-[#FF2A3C]/20 text-[#FF2A3C]"
                          : "bg-white/5 text-white/50"
                      }`}
                    >
                      {e.dateLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] leading-none text-[#FF2A3C] drop-shadow-[0_0_4px_rgba(255,42,60,0.7)]">
                    {stars}
                  </span>
                </div>

                {/* Title row */}
                <div className="flex items-start gap-1.5">
                  <span className="text-sm leading-none">{flag}</span>
                  <span className="text-xs font-semibold leading-tight text-white/90">
                    {e.title}
                  </span>
                </div>

                {/* Forecast / Previous */}
                <div className="mt-0.5 flex items-center gap-3 font-mono text-[10px]">
                  <span className="text-white/50">
                    F:{" "}
                    <span
                      className={e.forecast ? "text-[#D4AF37]" : "text-white/30"}
                    >
                      {e.forecast || "—"}
                    </span>
                  </span>
                  <span className="text-white/50">
                    P:{" "}
                    <span className={e.previous ? "text-white/80" : "text-white/30"}>
                      {e.previous || "—"}
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
