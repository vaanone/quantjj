import {
  Mail,
  TrendingUp,
  Send,
  Code2,
  LineChart,
  Cpu,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTicker } from "@/components/price-ticker";

// Brand palette — red (#C8102E) + gold (#D4AF37) on white.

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

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#171717]">
      {/* ====== NAV ====== */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="VAAN.ONE"
              className="h-10 w-10 rounded-md object-contain"
            />
            <div>
              <h1 className="text-base font-bold leading-tight tracking-wide text-gray-900">
                VAAN.ONE
              </h1>
              <p className="text-[11px] leading-tight text-gray-500">
                Smart Trading. Quantitative Solutions.
              </p>
            </div>
          </a>
          <div className="flex items-center gap-6">
            <a
              href="#services"
              className="hidden text-sm text-gray-600 transition-colors hover:text-[#C8102E] sm:block"
            >
              Services
            </a>
            <a
              href="#expertise"
              className="hidden text-sm text-gray-600 transition-colors hover:text-[#C8102E] sm:block"
            >
              Expertise
            </a>
            <a
              href="#connect"
              className="hidden text-sm text-gray-600 transition-colors hover:text-[#C8102E] sm:block"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* ====== HERO ====== */}
      <section
        id="top"
        className="relative overflow-hidden px-6 py-16 text-center sm:py-20"
      >
        {/* Animated background — subtle red + gold glow on white */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="animate-grid-drift absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(212,175,55,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.45) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="animate-float-slow absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#C8102E]/10 blur-[80px]" />
          <div className="animate-float-medium absolute -right-20 top-40 h-96 w-96 rounded-full bg-[#D4AF37]/15 blur-[100px]" />
          <div className="animate-pulse-glow absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#C8102E]/8 blur-[90px]" />
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Scrolling symbol price ticker */}
          <div className="mb-6">
            <PriceTicker />
          </div>

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8102E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8102E]" />
            </span>
            <span className="text-xs uppercase tracking-wider text-[#C8102E]">
              Forex · Quant · Automation
            </span>
          </div>

          <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-[#C8102E] via-red-600 to-[#D4AF37] bg-clip-text text-transparent">
              VAAN.ONE
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl font-medium text-[#C8102E] sm:text-2xl">
            Smart Trading. Quantitative Solutions.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Forex trading and quantitative development — combining trading
            experience, technical analysis, and automation for modern financial
            markets.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://t.me/vaan_one"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-[#C8102E] px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-[#A50D26]">
                Join Telegram
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md border border-[#C8102E] bg-transparent px-8 py-4 text-base font-semibold text-[#C8102E] transition-colors hover:bg-red-50"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* ====== ABOUT ====== */}
      <section className="border-t border-gray-100 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <span className="text-xs uppercase tracking-widest text-[#C8102E]">
            About
          </span>
          <h3 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Forex Trading &amp; Quant Development
          </h3>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-700 sm:text-lg">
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
      </section>

      {/* ====== SERVICES ====== */}
      <section id="services" className="border-t border-gray-100 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <span className="text-xs uppercase tracking-widest text-[#C8102E]">
              What We Do
            </span>
            <h3 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Our Services
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.n}
                  className="animate-fade-in-up relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-red-300"
                >
                  <span className="pointer-events-none absolute right-4 top-2 font-mono text-5xl font-bold text-red-100">
                    {s.n}
                  </span>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-[#C8102E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">{s.title}</h4>
                  {s.body && (
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {s.body}
                    </p>
                  )}
                  {s.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {s.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C8102E]" />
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

      {/* ====== EXPERTISE ====== */}
      <section id="expertise" className="border-t border-gray-100 px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <span className="text-xs uppercase tracking-widest text-[#C8102E]">
              Capabilities
            </span>
            <h3 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Our Expertise
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {expertise.map((e) => (
              <div
                key={e}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 transition-colors hover:border-red-300 hover:text-gray-900"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
                {e}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CONNECT ====== */}
      <section id="connect" className="border-t border-gray-100 px-6 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs uppercase tracking-widest text-[#C8102E]">
            Get In Touch
          </span>
          <h3 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Connect With Us
          </h3>
          <p className="mt-3 text-lg font-semibold text-gray-900">VAAN.ONE</p>
          <p className="text-sm text-gray-500">
            Quant Developer · Forex Trader · Algorithmic Trading Specialist
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <a
              href="mailto:valan@outlook.com"
              className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-red-300"
            >
              <Mail className="h-6 w-6 text-[#C8102E]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-wider text-gray-500">
                Email
              </span>
              <span className="break-all text-sm text-gray-900 group-hover:text-[#C8102E]">
                valan@outlook.com
              </span>
            </a>
            <a
              href="https://t.me/vaan_one"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-red-300"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-[#C8102E]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.27-.84-.95L6.3 13.7l-5.45-1.7c-1.18-.35-1.19-1.16.26-1.75l21.26-8.2c.97-.43 1.9.24 1.53 1.73z" />
              </svg>
              <span className="text-xs uppercase tracking-wider text-gray-500">
                Telegram
              </span>
              <span className="text-sm text-gray-900 group-hover:text-[#C8102E]">
                @vaan_one
              </span>
            </a>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <ExternalLink
                className="h-6 w-6 text-[#C8102E]"
                aria-hidden="true"
              />
              <span className="text-xs uppercase tracking-wider text-gray-500">
                Website
              </span>
              <span className="text-sm text-gray-900">VAAN.ONE</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====== RISK DISCLAIMER (gold-accented) ====== */}
      <section className="border-t border-gray-100 px-6 py-10">
        <div className="mx-auto max-w-3xl rounded-xl border border-[#D4AF37]/40 bg-[#FBF6E0] p-6 sm:p-8">
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#B8860B]">
            Risk Disclaimer
          </h4>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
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

      {/* ====== FOOTER (deep red) ====== */}
      <footer className="border-t border-gray-200 bg-[#7F1D1D]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-white">
              VAAN.ONE
            </span>
            <span className="hidden text-xs text-white/60 sm:inline">
              · Smart Trading. Quantitative Solutions.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="mailto:valan@outlook.com"
              aria-label="Email valan@outlook.com"
              className="text-white/70 transition-colors hover:text-[#D4AF37]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://t.me/vaan_one"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram channel"
              className="text-white/70 transition-colors hover:text-[#D4AF37]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.56-1.1.56-.72 0-.6-.27-.84-.95L6.3 13.7l-5.45-1.7c-1.18-.35-1.19-1.16.26-1.75l21.26-8.2c.97-.43 1.9.24 1.53 1.73z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-3 text-center">
          <p className="text-[10px] leading-tight text-white/60">
            All content is for educational and informational purposes only. Trade
            at your own risk.
          </p>
        </div>
      </footer>
    </div>
  );
}
