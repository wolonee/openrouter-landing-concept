import { useEffect, useRef, useState, type ReactNode } from "react"
import { ShaderAnimation } from "@/components/ui/shader-lines"
import { Background } from "@/components/Background"
import { GlowControls } from "@/components/GlowControls"

declare const __APP_BG__: string

const MODELS = [
  { name: "GPT-4o", prov: "openai", price: "$2.50 / 1M" },
  { name: "Claude Sonnet 4", prov: "anthropic", price: "$3.00 / 1M" },
  { name: "Gemini 2.5 Pro", prov: "google", price: "$1.25 / 1M" },
  { name: "Llama 3.3 70B", prov: "meta", price: "$0.59 / 1M" },
  { name: "Mistral Large", prov: "mistral", price: "$2.00 / 1M" },
  { name: "Grok 2", prov: "xai", price: "$2.00 / 1M" },
]

const PROVIDERS = [
  "openai", "anthropic", "googlegemini", "meta",
  "mistralai", "huggingface", "perplexity", "cohere",
]

const btnPrimary =
  "rounded-[10px] bg-accent px-[22px] py-3 text-[15px] font-semibold text-accentink transition duration-150 hover:brightness-105 active:translate-y-px"
const btnSecondary =
  "rounded-[10px] border border-line2 px-5 py-3 text-[15px] transition duration-150 hover:border-muted hover:bg-white/5 active:translate-y-px"

/* ---------- helpers ---------- */

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.18 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  )
}

function Brandmark() {
  return (
    <span className="grid size-[22px] place-items-center rounded-md border border-accent/45 bg-accent/20">
      <span className="size-[9px] rounded-full bg-accent" />
    </span>
  )
}

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-6 md:px-10 ${className}`}>{children}</div>
}

/* ---------- sections ---------- */

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2.5 text-[15.5px] font-semibold">
            <Brandmark />
            OpenRouter
          </div>
          <div className="hidden gap-7 text-sm text-muted md:flex">
            <a href="#marketplace" className="hover:text-ink">Models</a>
            <a href="#dropin" className="hover:text-ink">Docs</a>
            <a href="#marketplace" className="hover:text-ink">Pricing</a>
            <a href="#" className="hover:text-ink">Changelog</a>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-muted hover:text-ink">Sign in</a>
            <a href="#" className="rounded-lg bg-accent px-4 py-2 text-[13.5px] font-semibold text-accentink transition duration-150 hover:brightness-105 active:translate-y-px">
              Get API key
            </a>
          </div>
        </nav>
      </Container>
    </header>
  )
}

function Ticker() {
  const rows = [...MODELS, ...MODELS]
  return (
    <div className="relative mx-auto h-[380px] w-full max-w-[400px] [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_80%,transparent)] [-webkit-mask-image:linear-gradient(180deg,transparent,#000_20%,#000_80%,transparent)]">
      <div className="flex flex-col gap-3 [animation:roll_18s_linear_infinite]">
        {rows.map((m, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-[10px] border border-line bg-surface/80 px-4 py-3.5 backdrop-blur-sm"
          >
            <div>
              <div className="text-sm font-medium">{m.name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-faint">{m.prov}</div>
            </div>
            <div className="font-mono text-[12.5px] text-accent">{m.price}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative min-h-[calc(100dvh-64px)] overflow-hidden">
      <ShaderAnimation className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
      {/* left scrim for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#08080a,rgba(8,8,10,0.55)_40%,transparent_78%)]" />
      {/* bottom fade into page */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,transparent_58%,#08080a)]" />

      <Container className="relative z-10 grid min-h-[calc(100dvh-64px)] grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="mb-[22px] block font-mono text-[11.5px] uppercase tracking-[0.18em] text-accent">
            The model marketplace
          </span>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.03em] md:text-7xl">
            Pick any model.
            <br />
            <span className="pay-glow">Pay</span> per token.
          </h1>
          <p className="mt-[22px] max-w-[36ch] text-lg leading-[1.55] text-muted">
            Compare 300+ models by price and context, then switch between them without changing your code.
          </p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <a href="#" className={btnPrimary}>
              Get your API key
            </a>
            <a href="#marketplace" className={btnSecondary}>
              Compare models
            </a>
          </div>
          <div className="mt-[30px] flex items-center gap-2.5 font-mono text-[12.5px] text-faint">
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
            Transparent, pass-through pricing
          </div>
        </div>
        <div className="hidden lg:block">
          <Ticker />
        </div>
      </Container>
    </section>
  )
}

function Providers() {
  return (
    <section className="border-y border-line py-14">
      <Container>
        <p className="text-center font-mono text-xs uppercase tracking-[0.14em] text-faint">
          One integration. Every major provider.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-11 gap-y-6 opacity-70">
          {PROVIDERS.map((p) => (
            <img
              key={p}
              alt={p}
              src={`https://cdn.simpleicons.org/${p}`}
              className="h-6 w-auto grayscale brightness-150 transition hover:brightness-100 hover:grayscale-0"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

const cell = "relative overflow-hidden rounded-[14px] border border-line bg-surface p-6 transition duration-200 hover:-translate-y-0.5 hover:border-line2 hover:shadow-[0_16px_44px_-16px_rgba(0,0,0,0.6)]"

function Values() {
  return (
    <section className="py-[110px]">
      <Container>
        <Reveal className="max-w-[60ch]">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] md:text-[42px]">One layer for every model.</h2>
          <p className="mt-[18px] max-w-[56ch] text-[17px] leading-[1.6] text-muted">
            Stop wiring up a new SDK for every provider. OpenRouter gives you a single, stable interface to the whole ecosystem.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <div className={cell}>
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_100%_0,rgba(245,181,74,0.16),transparent_60%)]" />
              <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Unified, OpenAI-compatible API</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-muted">
                Keep the client you already use. One endpoint, one schema, every model behind it. No per-provider glue code.
              </p>
              <svg className="mt-[18px]" width="100%" height="90" viewBox="0 0 460 90" fill="none">
                <path d="M10 12 C 200 12, 240 45, 430 45" style={{ stroke: "var(--color-line2)", strokeWidth: 1.5, fill: "none" }} />
                <path d="M10 34 C 200 34, 240 45, 430 45" style={{ stroke: "var(--color-accent)", strokeWidth: 1.5, fill: "none", strokeDasharray: "5 7", animation: "flow 1.5s linear infinite" }} />
                <path d="M10 56 C 200 56, 240 45, 430 45" style={{ stroke: "var(--color-line2)", strokeWidth: 1.5, fill: "none" }} />
                <path d="M10 78 C 200 78, 240 45, 430 45" style={{ stroke: "var(--color-line2)", strokeWidth: 1.5, fill: "none" }} />
              </svg>
            </div>
          </Reveal>

          <Reveal className="md:col-span-2">
            <div className={`${cell} h-full`}>
              <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Automatic fallbacks</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-muted">
                When a provider errors or rate-limits, requests reroute to a healthy one in the same call.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3">
            <div className={`${cell} h-full`}>
              <h3 className="text-[19px] font-semibold tracking-[-0.01em]">One bill, prepaid credits</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-muted">
                A single balance across every provider. No juggling separate accounts, invoices, or minimums.
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-3">
            <div className={`${cell} h-full`}>
              <div className="font-mono text-[30px] tracking-[-0.02em] text-accent">
                real-time
                <small className="mt-1.5 block text-xs tracking-[0.04em] text-faint">
                  PER-MODEL SPEND, LATENCY, THROUGHPUT
                </small>
              </div>
              <h3 className="mt-[18px] text-[19px] font-semibold tracking-[-0.01em]">Usage analytics</h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.55] text-muted">
                See exactly where tokens and money go, broken down by model and app.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

const wire = { stroke: "var(--color-line2)", strokeWidth: 1.5, fill: "none" } as const
const chip = { fill: "var(--color-surface)", stroke: "var(--color-line2)" } as const
const chipText = { fill: "var(--color-muted)", fontFamily: "var(--font-mono)", fontSize: 12 } as const

function RoutingGraph() {
  const rows = ["GPT-4o", "Claude Sonnet 4", "Gemini 2.5 Pro", "Llama 3.3", "Mistral Large", "Grok 2"]
  return (
    <svg viewBox="0 0 440 340" fill="none" className="w-full">
      {[34, 88, 142, 196, 250, 304].map((y, i) => (
        <path
          key={i}
          d={`M150 ${y} C 250 ${y}, 250 168, 330 168`}
          style={i === 1 ? { stroke: "var(--color-accent)", strokeWidth: 1.5, fill: "none", strokeDasharray: "6 8", animation: "flow 1.4s linear infinite" } : wire}
        />
      ))}
      <circle r="3.5" style={{ fill: "var(--color-accent)" }}>
        <animateMotion dur="1.4s" repeatCount="indefinite" path="M150 88 C 250 88, 250 168, 330 168" />
      </circle>
      {rows.map((label, i) => {
        const y = 20 + i * 54
        return (
          <g key={label}>
            <rect x="12" y={y} width="138" height="28" rx="8" style={chip} />
            <text x="26" y={y + 18} style={chipText}>{label}</text>
          </g>
        )
      })}
      <rect x="330" y="146" width="100" height="44" rx="12" style={{ fill: "color-mix(in srgb, var(--color-accent) 16%, var(--color-surface))", stroke: "var(--color-accent)" }} />
      <text x="346" y="173" style={{ fill: "var(--color-ink)", fontFamily: "var(--font-sans)", fontSize: 13, fontWeight: 600 }}>Router</text>
    </svg>
  )
}

function Check() {
  return (
    <span className="mt-px grid size-5 flex-none place-items-center rounded-md border border-accent/40 bg-accent/[0.16]">
      <svg viewBox="0 0 24 24" className="size-[11px]" style={{ stroke: "var(--color-accent)", fill: "none", strokeWidth: 2.4 }}>
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  )
}

function Routing() {
  return (
    <section className="pb-[110px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <RoutingGraph />
          </div>
          <div>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-accent">Smart routing</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] md:text-[42px]">Routing, built in.</h2>
            <p className="mt-[18px] max-w-[56ch] text-[17px] leading-[1.6] text-muted">
              Set a price ceiling or a preferred order. OpenRouter picks the cheapest healthy provider and fails over automatically.
            </p>
            <ul className="mt-6 flex flex-col gap-3.5">
              {[
                ["By price.", "Always route to the lowest-cost provider that meets your latency floor."],
                ["By availability.", "Skip providers that are down or throttled, with zero code changes."],
                ["By preference.", "Pin a primary model and list fallbacks in the order you trust them."],
              ].map(([b, t]) => (
                <li key={b} className="flex items-start gap-3 text-[15px] leading-[1.5] text-muted">
                  <Check />
                  <span><b className="font-semibold text-ink">{b}</b> {t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

const CODE_LINES = [
  `import OpenAI from "openai";`,
  ``,
  `const client = new OpenAI({`,
  `  baseURL: "https://openrouter.ai/api/v1",`,
  `  apiKey: process.env.OPENROUTER_KEY,`,
  `});`,
  ``,
  `const res = await client.chat.completions.create({`,
  `  model: "anthropic/claude-sonnet-4",`,
  `  messages: [{ role: "user", content: "Hi" }],`,
  `});`,
]

function CodeBlock() {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line2 bg-[linear-gradient(180deg,#0d0e12,#0a0b0e)] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      <div className="flex h-[38px] items-center border-b border-line px-3.5">
        <span className="font-mono text-xs text-muted">index.ts</span>
      </div>
      <pre className="overflow-auto p-5 font-mono text-[13px] leading-[1.7] text-[#c7cad1]">
        {CODE_LINES.map((ln, i) => {
          const hl = ln.includes("baseURL")
          return (
            <div key={i} className={hl ? "-mx-5 border-l-2 border-accent bg-accent/[0.14] px-[18px] text-ink" : ""}>
              {ln === "" ? " " : ln}
              {i === CODE_LINES.length - 1 && (
                <span className="ml-0.5 inline-block h-[15px] w-2 translate-y-0.5 bg-accent [animation:blink_1.1s_step-end_infinite]" />
              )}
            </div>
          )
        })}
      </pre>
    </div>
  )
}

function Dropin() {
  return (
    <section id="dropin" className="pb-[110px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.18em] text-accent">Drop-in</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-[42px]">
              Change one line.
              <br />
              Keep your stack.
            </h2>
            <p className="mt-[18px] max-w-[52ch] text-[17px] leading-[1.6] text-muted">
              OpenRouter speaks the OpenAI API. Point your existing client at our baseURL, add a key, and every model is available.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#" className={btnPrimary}>Get your API key</a>
              <a href="#" className={btnSecondary}>Read the docs</a>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <CodeBlock />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

const TABLE = [
  ["Claude Sonnet 4", "anthropic", "200K", "$3.00"],
  ["GPT-4o", "openai", "128K", "$2.50"],
  ["Gemini 2.5 Pro", "google", "1M", "$1.25"],
  ["Llama 3.3 70B", "meta", "128K", "$0.59"],
  ["Mistral Large", "mistral", "128K", "$2.00"],
  ["Grok 2", "xai", "131K", "$2.00"],
]

function Marketplace() {
  return (
    <section id="marketplace" className="pb-[110px]">
      <Container>
        <Reveal className="max-w-[60ch]">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] md:text-[42px]">Browse the marketplace.</h2>
          <p className="mt-[18px] max-w-[56ch] text-[17px] leading-[1.6] text-muted">
            Live pricing across providers, side by side. Sort by cost or context, then call any of them with the same request.
          </p>
        </Reveal>
        <Reveal className="mt-11 overflow-hidden rounded-[14px] border border-line">
          <div className="grid grid-cols-[1.4fr_1fr_0.9fr_0.9fr] gap-4 border-b border-line bg-surface px-[22px] py-4 font-mono text-[11px] uppercase tracking-[0.1em] text-faint max-md:grid-cols-[1.4fr_1fr]">
            <div>Model</div>
            <div>Provider</div>
            <div className="max-md:hidden">Context</div>
            <div className="max-md:hidden">Price / 1M</div>
          </div>
          {TABLE.map((r, i) => (
            <div
              key={r[0]}
              className={`grid grid-cols-[1.4fr_1fr_0.9fr_0.9fr] items-center gap-4 px-[22px] py-4 transition hover:bg-surface max-md:grid-cols-[1.4fr_1fr] ${
                i !== TABLE.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="font-medium">{r[0]}</div>
              <div className="font-mono text-[13px] text-muted">{r[1]}</div>
              <div className="font-mono text-[13.5px] max-md:hidden">{r[2]}</div>
              <div className="font-mono text-[13.5px] text-accent max-md:hidden">{r[3]}</div>
            </div>
          ))}
        </Reveal>
        <div className="mt-5 text-center">
          <a href="#" className="font-mono text-sm text-accent hover:underline">Browse all 300+ models →</a>
        </div>
      </Container>
    </section>
  )
}

function Stats() {
  const items = [
    ["300+", "models"],
    ["60+", "providers"],
    ["1", "API key"],
    ["0%", "markup on tokens"],
  ]
  return (
    <section className="border-y border-line py-[60px]">
      <Container>
        <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {items.map(([n, l]) => (
            <Reveal key={l}>
              <div className="font-mono text-[clamp(30px,4vw,44px)] tracking-[-0.03em]">{n}</div>
              <div className="mt-2 text-sm text-muted">{l}</div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center font-mono text-[11px] text-faint">Figures shown are illustrative.</p>
      </Container>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="relative py-[130px] text-center">
      <div className="pointer-events-none absolute left-1/2 top-[20%] size-[600px] -translate-x-1/2 rounded-full bg-accent opacity-10 blur-[140px]" />
      <Container>
        <Reveal>
          <h2 className="text-[clamp(34px,4.6vw,60px)] font-semibold tracking-[-0.02em]">Ship with every model today.</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-muted">
            One key, one bill, and the freedom to switch models whenever a better one ships.
          </p>
          <div className="mt-[34px] flex flex-wrap justify-center gap-3">
            <a href="#" className={btnPrimary}>Get your API key</a>
            <a href="#" className={btnSecondary}>Read the docs</a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Footer() {
  const cols: [string, string[]][] = [
    ["Product", ["Models", "Pricing", "Docs", "Changelog"]],
    ["Company", ["About", "Blog", "Careers", "Contact"]],
    ["Resources", ["Status", "Community", "Privacy", "Terms"]],
  ]
  return (
    <footer className="border-t border-line py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5 text-[15.5px] font-semibold">
              <Brandmark />
              OpenRouter
            </div>
            <p className="mt-3.5 max-w-[34ch] text-sm leading-[1.6] text-muted">
              A unified API and marketplace for large language models. Concept redesign, not affiliated with OpenRouter.
            </p>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-faint">{h}</h4>
              {links.map((l) => (
                <a key={l} href="#" className="block py-[5px] text-sm text-muted hover:text-ink">{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-11 flex justify-between border-t border-line pt-6 font-mono text-[13px] text-faint max-sm:flex-col max-sm:gap-2">
          <span>2026 OpenRouter concept</span>
          <span>Built as a design exercise</span>
        </div>
      </Container>
    </footer>
  )
}

export default function App() {
  return (
    <div className="text-ink">
      <Background variant={__APP_BG__} />
      <Nav />
      <main>
        <Hero />
        <Providers />
        <Values />
        <Routing />
        <Dropin />
        <Marketplace />
        <Stats />
        <FinalCta />
      </main>
      <Footer />
      {import.meta.env.DEV && <GlowControls />}
    </div>
  )
}
