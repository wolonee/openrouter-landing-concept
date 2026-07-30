// Ambient background layer shown behind everything below the hero.
// Which variant renders is chosen at dev-server start via APP_BG (see vite.config).
export function Background({ variant }: { variant: string }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-bg">
      {variant === "grid" ? (
        <>
          <div className="ambient-glow bg-glow-drift" />
          <div className="bg-grid-layer absolute inset-0" />
        </>
      ) : (
        <>
          <div className="absolute left-1/2 top-[40%] h-[360px] w-[560px] -translate-x-1/2 rounded-full bg-accent opacity-[0.12] blur-[130px]" />
          <div className="bg-grain-layer absolute inset-0" />
        </>
      )}
    </div>
  )
}
