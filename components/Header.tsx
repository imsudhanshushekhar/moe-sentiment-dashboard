import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white border-b border-divider">
      <div className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="leading-tight">
            <div className="text-sm font-bold text-ink">Ministry of Education</div>
            <div className="text-[11px] text-muted">Government of India</div>
          </div>
          <div className="w-px h-7 bg-divider" />
          <Image src="/brand/nice-logo.svg" alt="NICE" width={95} height={42} className="h-9 w-auto" priority />
          <div className="leading-tight hidden md:block">
            <div className="text-sm font-semibold text-ink">Public Sentiment Dashboard</div>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2 text-sm text-muted">
          <span className="hidden sm:inline">National Insight Center of Education</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-dark px-2.5 py-1 text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
            Live
          </span>
        </div>
      </div>
      <div className="h-[3px] bg-gradient-to-r from-rust via-teal to-amber" />
    </header>
  );
}
