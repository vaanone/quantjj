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
      <div className="rounded-xl border border-white/[0.08] bg-[#0C151C] py-3">
        <div className="flex items-center gap-3 px-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9DA6AA]">
            Economic Calendar
          </span>
          <div className="h-3 flex-1 animate-pulse rounded bg-[#1A232A]" />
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
    <div className="rounded-xl border border-white/[0.08] bg-[#0C151C]">
      {/* Header row — wraps to a second line on mobile */}
      <div className="flex flex-wrap items-center justify-between gap-y-1 px-4 pt-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F6AF00] opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F6AF00]" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#EEF3F3]/70">
            Economic Calendar
          </span>
          <span className="font-mono text-[10px] text-[#EEF3F3]/30">·</span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F6AF00]">
            US 3 ★ High Impact
          </span>
        </div>
        <div className="flex items-center gap-2">
          {todayCount > 0 && (
            <span className="rounded-full border border-[#F94144]/30 bg-[#F94144]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F94144]">
              {todayCount} TODAY
            </span>
          )}
          <span className="font-mono text-[10px] text-[#9DA6AA]">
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
                    ? "border-[#F94144]/40 bg-[#F94144]/[0.08]"
                    : "border-white/[0.08] bg-[#111921] hover:border-[#F6AF00]/30"
                }`}
              >
                {/* Top row: time + date + stars */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs font-bold text-[#EEF3F3]/80">
                      {e.timeIst}
                    </span>
                    <span
                      className={`rounded px-1.5 py-px font-mono text-[9px] font-bold uppercase tracking-wide ${
                        e.dateLabel === "Today"
                          ? "bg-[#F94144]/20 text-[#F94144]"
                          : "bg-white/5 text-[#EEF3F3]/50"
                      }`}
                    >
                      {e.dateLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] leading-none text-[#F6AF00] drop-shadow-[0_0_4px_rgba(246,175,0,0.7)]">
                    {stars}
                  </span>
                </div>

                {/* Title row */}
                <div className="flex items-start gap-1.5">
                  <span className="text-sm leading-none">{flag}</span>
                  <span className="text-xs font-semibold leading-tight text-[#EEF3F3]/90">
                    {e.title}
                  </span>
                </div>

                {/* Forecast / Previous */}
                <div className="mt-0.5 flex items-center gap-3 font-mono text-[10px]">
                  <span className="text-[#EEF3F3]/50">
                    F:{" "}
                    <span
                      className={e.forecast ? "text-[#00D6D7]" : "text-[#EEF3F3]/30"}
                    >
                      {e.forecast || "—"}
                    </span>
                  </span>
                  <span className="text-[#EEF3F3]/50">
                    P:{" "}
                    <span className={e.previous ? "text-[#EEF3F3]/80" : "text-[#EEF3F3]/30"}>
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
