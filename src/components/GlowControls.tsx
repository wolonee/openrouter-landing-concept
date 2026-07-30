import { useEffect, useState, type ChangeEvent } from "react"

type Cfg = { x: number; y: number; o: number; blur: number; size: number; drift: boolean }
type NumKey = "x" | "y" | "o" | "blur" | "size"

const DEFAULTS: Cfg = { x: 55, y: 28, o: 0.1, blur: 130, size: 560, drift: true }

function load(): Cfg {
  try {
    return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem("glow") ?? "{}") as Partial<Cfg>) }
  } catch {
    return DEFAULTS
  }
}

function Slider({
  label, value, min, max, step, unit, onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <label className="flex items-center gap-2 text-[11px]">
      <span className="w-12 text-faint">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={onChange} className="h-1 flex-1 accent-[#f5b54a]" />
      <span className="w-12 text-right font-mono text-muted">{value}{unit}</span>
    </label>
  )
}

export function GlowControls() {
  const [cfg, setCfg] = useState<Cfg>(load)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const r = document.documentElement.style
    r.setProperty("--glow-x", cfg.x + "%")
    r.setProperty("--glow-y", cfg.y + "%")
    r.setProperty("--glow-o", String(cfg.o))
    r.setProperty("--glow-blur", cfg.blur + "px")
    r.setProperty("--glow-w", cfg.size + "px")
    r.setProperty("--glow-h", Math.round(cfg.size * 0.75) + "px")
    r.setProperty("--glow-drift", cfg.drift ? "running" : "paused")
    localStorage.setItem("glow", JSON.stringify(cfg))
  }, [cfg])

  const set = (k: NumKey) => (e: ChangeEvent<HTMLInputElement>) =>
    setCfg((c) => ({ ...c, [k]: Number(e.target.value) }))

  const cssOut =
    `:root {\n  --glow-x: ${cfg.x}%;\n  --glow-y: ${cfg.y}%;\n  --glow-o: ${cfg.o};\n` +
    `  --glow-blur: ${cfg.blur}px;\n  --glow-w: ${cfg.size}px;\n  --glow-h: ${Math.round(cfg.size * 0.75)}px;\n}`

  const copy = () => {
    navigator.clipboard.writeText(cssOut).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    })
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-60 rounded-xl border border-line2 bg-surface/90 p-3 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">Glow tuner</span>
        <button onClick={() => setCfg(DEFAULTS)} className="text-[10px] text-faint hover:text-ink">reset</button>
      </div>
      <div className="flex flex-col gap-2">
        <Slider label="X" value={cfg.x} min={0} max={100} step={1} unit="%" onChange={set("x")} />
        <Slider label="Y" value={cfg.y} min={0} max={100} step={1} unit="%" onChange={set("y")} />
        <Slider label="Bright" value={cfg.o} min={0} max={0.4} step={0.01} unit="" onChange={set("o")} />
        <Slider label="Blur" value={cfg.blur} min={60} max={220} step={2} unit="px" onChange={set("blur")} />
        <Slider label="Size" value={cfg.size} min={300} max={900} step={10} unit="px" onChange={set("size")} />
        <label className="mt-1 flex items-center gap-2 text-[11px] text-muted">
          <input type="checkbox" checked={cfg.drift} onChange={(e) => setCfg((c) => ({ ...c, drift: e.target.checked }))} className="accent-[#f5b54a]" />
          drift (slow motion)
        </label>
      </div>
      <button onClick={copy} className="mt-3 w-full rounded-lg bg-accent py-1.5 text-[12px] font-semibold text-accentink transition hover:brightness-105">
        {copied ? "Copied ✓" : "Copy CSS"}
      </button>
    </div>
  )
}
