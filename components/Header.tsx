export default function Header() {
  return (
    <header className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-3.5 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber flex items-center justify-center font-bold text-base shadow-[0_0_0_3px_rgba(255,122,61,0.25)]">
            N
          </div>
          <div className="leading-tight">
            <div className="text-[11px] uppercase tracking-wider text-cream/55">
              Ministry of Education &middot; Government of India
            </div>
            <div className="text-[15px] font-semibold tracking-tight">NICE Public Sentiment Dashboard</div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2 text-[11px] text-cream/50">
          <span className="hidden sm:inline">National Insight Center of Education</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-light px-2.5 py-1 text-cream/80">
            <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
            Live
          </span>
        </div>
      </div>
      <div className="h-[3px] bg-gradient-to-r from-amber via-rust to-amber" />
    </header>
  );
}
