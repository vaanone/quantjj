import {
  Mail,
  TrendingUp,
  Send,
  Code2,
  LineChart,
  Cpu,
  ArrowRight,
  ExternalLink,
  Bot,
  Activity,
  Zap,
  Radio,
  ShieldCheck,
  GitBranch,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTicker } from "@/components/price-ticker";
import { EconomicCalendar } from "@/components/economic-calendar";
import { LiveClock } from "@/components/live-clock";

// NOC console palette — cyan #00D6D7 primary on navy-black #060E14; panels
// #0C151C/#111921, text #EEF3F3, borders white@8%. Status colors: green
// #4CD676 (OK/up), amber #F6AF00 (warning), red #F94144 (critical/destructive).

type Service = {
  n: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  body: string;
  bullets: string[];
};

// Services in the order requested by the user.
const services: Service[] = [
  {
    n: "01",
    title: "Algorithmic & Quantitative Trading",
    icon: Cpu,
    body: "We develop customized algorithmic trading solutions by combining mathematical models, technical indicators, market analysis, and automated execution.",
    bullets: [],
  },
  {
    n: "02",
    title: "MT4 & MT5 Development",
    icon: Code2,
    body: "",
    bullets: [
      "Custom Expert Advisors (EA)",
      "Automated Trading Systems",
      "Custom Indicators",
      "Trading Alerts and Notifications",
      "Strategy Development and Optimization",
    ],
  },
  {
    n: "03",
    title: "Forex Trading & Market Analysis",
    icon: TrendingUp,
    body: "Active participation in the Forex market using technical analysis, market structure, and quantitative trading strategies.",
    bullets: [],
  },
  {
    n: "04",
    title: "Amibroker AFL Development",
    icon: LineChart,
    body: "",
    bullets: [
      "Custom AFL Indicators",
      "Automated Trading Strategies",
      "Intraday Trading Systems",
      "Support & Resistance Tools",
      "Technical Analysis Solutions",
    ],
  },
  {
    n: "05",
    title: "Telegram Buy/Sell Signals",
    icon: Send,
    body: "We provide Forex buy and sell trading signals through our Telegram channel, targeting up to 80% accuracy based on our trading strategy. Our signals are designed to help traders identify potential market opportunities and make informed trading decisions.",
    bullets: [],
  },
  {
    n: "06",
    title: "Auto Trading Tool",
    icon: Bot,
    body: "Provides automated trading solutions for Forex and financial markets using MT4 and MT5 platforms.",
    bullets: [],
  },
];

// Capability chips derived verbatim from service 01's body — not invented.
const quantCapabilities = [
  "Mathematical Models",
  "Technical Indicators",
  "Market Analysis",
  "Automated Execution",
];

const expertise: string[] = [
  "Forex Market Trading",
  "Quantitative Strategy Development",
  "MetaTrader 4 (MT4)",
  "MetaTrader 5 (MT5)",
  "Amibroker AFL",
  "Automated Trading Solutions",
  "Technical Indicators & Market Analysis",
];

// Capability stat band — truths, not invented metrics.
const stats = [
  { value: "4", label: "Instruments Tracked" },
  { value: "3", label: "Platforms · MT4 · MT5 · AFL" },
  { value: "24/7", label: "Automation" },
  { value: "Real-time", label: "Telegram Signals" },
];

const steps = [
  {
    n: "01",
    title: "Intake",
    body: "Understand your trading goals, risk profile, and current platform setup.",
    icon: GitBranch,
  },
  {
    n: "02",
    title: "Analysis",
    body: "Technical, market-structure, and quantitative research on the target instruments.",
    icon: Activity,
  },
  {
    n: "03",
    title: "Automation",
    body: "Build EAs, AFL systems, and execution pipelines on MT4 / MT5.",
    icon: Zap,
  },
  {
    n: "04",
    title: "Signals",
    body: "Deliver real-time buy / sell signals with levels via the Telegram channel.",
    icon: Radio,
  },
];

const trustChips = ["MT4", "MT5", "Amibroker AFL", "Telegram", "24/7 Automation"];

const connectItems = [
  {
    label: "Email",
    value: "valan@outlook.com",
    href: "mailto:valan@outlook.com",
    external: false,
    icon: Mail,
    status: "OK",
  },
  {
    label: "Telegram",
    value: "@vaan_one",
    href: "https://t.me/vaan_one",
    external: true,
    icon: Send,
    status: "OK",
  },
  {
    label: "Website",
    value: "VAAN.ONE",
    href: "#top",
    external: false,
    icon: ExternalLink,
    status: "OK",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#060E14] text-[#EEF3F3]">
      {/* ====== TOP ACCENT LINE ====== */}
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-[#00D6D7] via-[#5CE9E9] to-[#8B5CF6]" />

      {/* ====== NAV ====== */}
      <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#060E14]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="VAAN.ONE"
              className="h-9 w-9 rounded-md object-contain"
            />
            <div className="leading-tight">
              <h1 className="text-sm font-bold tracking-wide text-[#EEF3F3]">
                VAAN.ONE
              </h1>
              <p className="text-[10px] text-[#EEF3F3]/50">
                Quantitative Solutions
              </p>
            </div>
          </a>
          <div className="flex items-center gap-6">
            <a
              href="#services"
              className="hidden text-sm text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7] md:block"
            >
              Services
            </a>
            <a
              href="#process"
              className="hidden text-sm text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7] md:block"
            >
              Process
            </a>
            <a
              href="#expertise"
              className="hidden text-sm text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7] md:block"
            >
              Expertise
            </a>
            <a
              href="#connect"
              className="hidden text-sm text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7] md:block"
            >
              Contact
            </a>
            <a
              href="https://t.me/vaan_one"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#00D6D7]/40 bg-[#00D6D7]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00D6D7] transition-colors hover:bg-[#00D6D7]/20"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              Telegram
            </a>
          </div>
        </div>
      </nav>

      {/* ====== MARKET RADAR — Forex Factory high-impact news (top) ====== */}
      <section className="px-6 pt-5 pb-3">
        <div className="mx-auto max-w-7xl">
          <EconomicCalendar />
        </div>
      </section>

      {/* ====== HERO — asymmetric split ====== */}
      <section
        id="top"
        className="relative overflow-hidden px-6 py-14 sm:py-20"
      >
        {/* Animated background — cyan + violet glow on navy black */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="animate-grid-drift absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,214,215,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,214,215,0.25) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="animate-float-slow absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#00D6D7]/12 blur-[80px]" />
          <div className="animate-float-medium absolute -right-20 top-40 h-96 w-96 rounded-full bg-[#8B5CF6]/12 blur-[100px]" />
          <div className="animate-pulse-glow absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#00D6D7]/8 blur-[90px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12">
          {/* LEFT — statement */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00D6D7]/30 bg-[#00D6D7]/10 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00D6D7] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00D6D7]" />
              </span>
              <span className="text-xs uppercase tracking-wider text-[#00D6D7]">
                Forex · Quant · Automation
              </span>
            </div>

            <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">
              <span className="bg-gradient-to-r from-[#5CE9E9] via-[#00D6D7] to-[#8B5CF6] bg-clip-text text-transparent">
                VAAN.ONE
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-2xl font-semibold leading-tight text-[#EEF3F3] sm:text-3xl">
              Quantitative trading, built for modern markets.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EEF3F3]/60 sm:text-lg">
              Forex trading and quantitative development — combining trading
              experience, technical analysis, and automation for modern
              financial markets.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://t.me/vaan_one"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="h-12 rounded-md bg-[#00D6D7] px-7 text-base font-semibold text-[#060E14] shadow-[0_0_25px_rgba(0,214,215,0.4)] hover:bg-[#2FE0E1] hover:shadow-[0_0_32px_rgba(0,214,215,0.55)]">
                  Join Telegram
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#00D6D7]/50 bg-transparent px-7 text-base font-semibold text-[#00D6D7] transition-colors hover:bg-[#00D6D7]/10"
              >
                Explore Services
              </a>
            </div>

            {/* trust chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {trustChips.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0C151C]/60 px-2.5 py-1 font-mono text-[11px] text-[#EEF3F3]/70"
                >
                  <span className="h-1 w-1 rounded-full bg-[#00D6D7]" /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT — command console panel */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/[0.08] bg-[#0C151C]/80 p-1.5 shadow-[0_0_40px_rgba(0,214,215,0.08)] backdrop-blur-xl">
              {/* panel header — traffic dots + endpoint + live status */}
              <div className="flex items-center justify-between rounded-t-xl border-b border-white/[0.08] bg-[#111921]/80 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F94144]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F6AF00]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4CD676]/70" />
                  </div>
                  <span className="font-mono text-[11px] text-[#EEF3F3]/50">
                    ops.vaan.one
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CD676] opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4CD676]" />
                  </span>
                  <span className="font-semibold text-[#4CD676]">ONLINE</span>
                  <span className="text-[#EEF3F3]/30">·</span>
                  <span className="text-[#EEF3F3]/70">
                    <LiveClock />
                  </span>
                  <span className="text-[#9DA6AA]">IST</span>
                </div>
              </div>

              {/* panel body */}
              <div className="space-y-3 p-4">
                {/* live market feed */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9DA6AA]">
                      Live Market Feed
                    </span>
                    <span className="rounded bg-[#00D6D7]/10 px-1.5 py-px font-mono text-[9px] font-bold text-[#00D6D7]">
                      LIVE
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#060E14]/60">
                    <PriceTicker />
                  </div>
                </div>

                {/* market activity — bars + sparkline (decorative) */}
                <div className="rounded-lg border border-white/[0.08] bg-[#060E14]/60 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9DA6AA]">
                      Market Activity
                    </span>
                    <Gauge
                      className="h-3.5 w-3.5 text-[#00D6D7]/70"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative h-20">
                    <div className="absolute inset-0 flex items-end justify-between gap-1">
                      {[40, 65, 30, 80, 55, 90, 45, 70, 35, 85, 60, 50].map(
                        (h, i) => (
                          <span
                            key={i}
                            className="animate-bar-rise w-full rounded-sm bg-[#00D6D7]/25"
                            style={{
                              height: `${h}%`,
                              animationDelay: `${i * 0.15}s`,
                            }}
                          />
                        ),
                      )}
                    </div>
                    <svg
                      viewBox="0 0 240 80"
                      preserveAspectRatio="none"
                      className="absolute inset-0 h-full w-full"
                    >
                      <polyline
                        points="0,60 30,45 60,52 90,30 120,38 150,18 180,28 210,12 240,20"
                        fill="none"
                        stroke="#00D6D7"
                        strokeWidth="2"
                        className="animate-draw-line"
                      />
                    </svg>
                  </div>
                </div>

                {/* signal format — clearly an EXAMPLE, not a live trade */}
                <div className="rounded-lg border border-white/[0.08] bg-[#060E14]/60 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9DA6AA]">
                      Signal Format
                    </span>
                    <span className="rounded bg-white/[0.06] px-1.5 py-px font-mono text-[9px] font-bold uppercase tracking-wider text-[#9DA6AA]">
                      Example
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
                    <span className="rounded bg-[#4CD676]/15 px-1.5 py-0.5 font-bold text-[#4CD676]">
                      BUY
                    </span>
                    <span className="font-bold text-[#EEF3F3]">XAUUSD</span>
                    <span className="text-[#EEF3F3]/60">@ 2654.30</span>
                    <span className="text-[#F94144]/80">SL 2648.00</span>
                    <span className="text-[#4CD676]/80">TP 2668.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== STAT BAND ====== */}
      <section className="border-y border-white/[0.08] bg-[#0C151C]/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/[0.08] sm:grid-cols-4 sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-7 text-center">
              <div className="font-mono text-3xl font-bold text-[#00D6D7] sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1.5 text-[11px] uppercase tracking-wider text-[#9DA6AA]">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== ABOUT ====== */}
      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
              // About
            </span>
            <h3 className="mt-3 text-3xl font-bold text-[#EEF3F3] sm:text-4xl">
              Forex Trading &amp; Quant Development
            </h3>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#EEF3F3]/70 sm:text-lg">
              <p>
                We are engaged in Forex market trading and specialize in
                developing quantitative trading solutions for traders and
                investors.
              </p>
              <p>
                Our approach combines trading experience, technical analysis,
                quantitative research, and automation to deliver practical and
                innovative solutions for modern financial markets.
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#0C151C]/60 p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
              // Approach
            </span>
            <ul className="mt-4 space-y-3">
              {[
                "Trading experience",
                "Technical analysis",
                "Quantitative research",
                "Automation",
              ].map((x) => (
                <li
                  key={x}
                  className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#060E14]/40 px-4 py-3"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#00D6D7]/30 bg-[#00D6D7]/10 text-[#00D6D7]">
                    <ArrowUpRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm font-medium text-[#EEF3F3]">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ====== SERVICES — bento grid ====== */}
      <section
        id="services"
        className="border-t border-white/[0.08] px-6 py-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
                // Services
              </span>
              <h3 className="mt-2 text-3xl font-bold text-[#EEF3F3] sm:text-4xl">
                What we build
              </h3>
            </div>
            <p className="max-w-sm text-sm text-[#EEF3F3]/50">
              Full-stack quantitative trading solutions — from custom Expert
              Advisors to real-time signal delivery.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
            {/* Featured tile — service 01 */}
            <div className="animate-fade-in-up group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C151C] p-6 transition-colors hover:border-[#00D6D7]/40 sm:col-span-2 lg:col-span-2 lg:row-span-2">
              <span className="pointer-events-none absolute right-5 top-3 font-mono text-7xl font-bold text-[#00D6D7]/10">
                {services[0].n}
              </span>
              <div className="relative">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#00D6D7]/30 bg-[#00D6D7]/10 text-[#00D6D7] shadow-[0_0_14px_rgba(0,214,215,0.25)]">
                  <Cpu
                    className="h-6 w-6 drop-shadow-[0_0_6px_rgba(0,214,215,0.9)]"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="text-2xl font-bold text-[#EEF3F3]">
                  {services[0].title}
                </h4>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EEF3F3]/60 sm:text-base">
                  {services[0].body}
                </p>
              </div>
              <div className="relative mt-auto flex flex-wrap gap-2 pt-6">
                {quantCapabilities.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#00D6D7]/20 bg-[#00D6D7]/[0.06] px-2.5 py-1 font-mono text-[11px] text-[#00D6D7]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#00D6D7]" /> {c}
                  </span>
                ))}
              </div>
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00D6D7]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>

            {/* Remaining service tiles */}
            {services.slice(1).map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.n}
                  className="animate-fade-in-up group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0C151C] p-5 transition-colors hover:border-[#00D6D7]/40"
                >
                  <span className="pointer-events-none absolute right-3 top-1.5 font-mono text-4xl font-bold text-[#00D6D7]/10">
                    {s.n}
                  </span>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#00D6D7]/30 bg-[#00D6D7]/10 text-[#00D6D7] shadow-[0_0_14px_rgba(0,214,215,0.25)]">
                    <Icon
                      className="h-5 w-5 drop-shadow-[0_0_6px_rgba(0,214,215,0.9)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="text-base font-bold leading-tight text-[#EEF3F3]">
                    {s.title}
                  </h4>
                  {s.body && (
                    <p className="mt-2 text-xs leading-relaxed text-[#EEF3F3]/55">
                      {s.body}
                    </p>
                  )}
                  {s.bullets.length > 0 && (
                    <ul className="mt-2.5 space-y-1">
                      {s.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-[#EEF3F3]/65"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00D6D7]" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====== PROCESS — how we work ====== */}
      <section
        id="process"
        className="border-t border-white/[0.08] px-6 py-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
              // Process
            </span>
            <h3 className="mt-2 text-3xl font-bold text-[#EEF3F3] sm:text-4xl">
              How we work
            </h3>
          </div>

          {/* Desktop — horizontal timeline */}
          <div className="hidden md:block">
            <div className="relative grid grid-cols-4 gap-4">
              <div className="absolute inset-x-0 top-5 h-px bg-white/[0.08]" />
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.n}
                    className="relative flex flex-col items-center px-2 text-center"
                  >
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6D7]/40 bg-[#060E14] font-mono text-sm font-bold text-[#00D6D7] shadow-[0_0_14px_rgba(0,214,215,0.25)]">
                      {s.n}
                    </div>
                    <div className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0C151C] text-[#00D6D7]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h4 className="mt-3 text-sm font-bold uppercase tracking-wider text-[#EEF3F3]">
                      {s.title}
                    </h4>
                    <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#EEF3F3]/55">
                      {s.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile — vertical timeline */}
          <div className="md:hidden">
            <div className="space-y-6">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.n} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00D6D7]/40 bg-[#060E14] font-mono text-sm font-bold text-[#00D6D7]">
                        {s.n}
                      </div>
                      <div className="mt-1 w-px flex-1 bg-white/[0.08]" />
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-[#0C151C] text-[#00D6D7]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[#EEF3F3]">
                          {s.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#EEF3F3]/55">
                        {s.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====== EXPERTISE ====== */}
      <section
        id="expertise"
        className="border-t border-white/[0.08] px-6 py-14"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
              // Capabilities
            </span>
            <h3 className="mt-2 text-3xl font-bold text-[#EEF3F3] sm:text-4xl">
              Our Expertise
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {expertise.map((e) => (
              <div
                key={e}
                className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0C151C] px-4 py-3 text-sm text-[#EEF3F3]/70 transition-colors hover:border-[#00D6D7]/40 hover:text-[#EEF3F3]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D6D7]" />
                {e}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CONNECT ====== */}
      <section
        id="connect"
        className="border-t border-white/[0.08] px-6 py-14"
      >
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-[#00D6D7]">
            // Get In Touch
          </span>
          <h3 className="mt-2 text-3xl font-bold text-[#EEF3F3] sm:text-4xl">
            Connect With Us
          </h3>
          <p className="mt-3 text-lg font-semibold text-[#EEF3F3]">VAAN.ONE</p>
          <p className="text-sm text-[#EEF3F3]/50">
            Quant Developer · Forex Trader · Algorithmic Trading Specialist
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {connectItems.map((c) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#00D6D7]/30 bg-[#00D6D7]/10 text-[#00D6D7] shadow-[0_0_14px_rgba(0,214,215,0.25)]">
                      <Icon
                        className="h-5 w-5 drop-shadow-[0_0_6px_rgba(0,214,215,0.9)]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#4CD676]">
                      <span className="h-1 w-1 rounded-full bg-[#4CD676]" />
                      {c.status}
                    </span>
                  </div>
                  <span className="mt-4 block text-xs uppercase tracking-wider text-[#EEF3F3]/50">
                    {c.label}
                  </span>
                  <span className="mt-1 block break-all text-sm font-medium text-[#EEF3F3]">
                    {c.value}
                  </span>
                </>
              );
              const cls =
                "group flex flex-col rounded-xl border border-white/[0.08] bg-[#0C151C] p-5 text-left transition-colors hover:border-[#00D6D7]/40";
              return c.external ? (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <a key={c.label} href={c.href} className={cls}>
                  {inner}
                </a>
              );
            })}
          </div>

          <div className="mt-8">
            <a
              href="https://t.me/vaan_one"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="h-12 rounded-md bg-[#00D6D7] px-7 text-base font-semibold text-[#060E14] shadow-[0_0_25px_rgba(0,214,215,0.4)] hover:bg-[#2FE0E1] hover:shadow-[0_0_32px_rgba(0,214,215,0.55)]">
                Join Telegram
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ====== RISK DISCLAIMER (amber alert) ====== */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-5xl rounded-xl border-y border-r border-white/[0.08] border-l-2 border-l-[#F6AF00] bg-[#F6AF00]/[0.04] p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 text-[#F6AF00]"
              aria-hidden="true"
            />
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F6AF00]">
              Risk Disclaimer
            </h4>
          </div>
          <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#EEF3F3]/70">
            <p>
              All trading signals, indicators, strategies, and other content
              provided by VAAN.ONE are intended strictly for educational and
              informational purposes.
            </p>
            <p>
              The stated target of up to 80% signal accuracy is a strategy
              target, not a guarantee of future performance. Actual results may
              vary depending on market conditions and execution.
            </p>
            <p>
              Forex and leveraged trading involve substantial financial risk.
              Past performance does not guarantee future results. Always conduct
              your own research and manage your risk before making trading
              decisions.
            </p>
          </div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="border-t border-white/[0.08] bg-[#060E14]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="VAAN.ONE"
                className="h-9 w-9 rounded-md object-contain"
              />
              <div className="leading-tight">
                <p className="font-mono text-sm font-bold text-[#EEF3F3]">
                  VAAN.ONE
                </p>
                <p className="text-[11px] text-[#EEF3F3]/50">
                  Quantitative Solutions for Smart Trading.
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EEF3F3]/50">
              Forex trading and quantitative development — combining trading
              experience, technical analysis, and automation for modern
              financial markets.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="mailto:valan@outlook.com"
                aria-label="Email valan@outlook.com"
                className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://t.me/vaan_one"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram channel"
                className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-[#9DA6AA]">
              Navigate
            </h5>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#services"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#expertise"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  Expertise
                </a>
              </li>
              <li>
                <a
                  href="#connect"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider text-[#9DA6AA]">
              Connect
            </h5>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:valan@outlook.com"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  valan@outlook.com
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/vaan_one"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EEF3F3]/60 transition-colors hover:text-[#00D6D7]"
                >
                  @vaan_one
                </a>
              </li>
              <li>
                <span className="text-[#EEF3F3]/60">VAAN.ONE</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/[0.08] px-6 py-4">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
            <p className="font-mono text-[11px] text-[#EEF3F3]/40">
              © 2026 VAAN.ONE · Quantitative Solutions for Smart Trading.
            </p>
            <p className="text-[10px] leading-tight text-[#EEF3F3]/40">
              All content is for educational and informational purposes only.
              Trade at your own risk.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
