"use client";

import type { RangeKey } from "@/lib/data";

const OPTIONS: { key: RangeKey; label: string; shortLabel: string }[] = [
  { key: "today", label: "Today", shortLabel: "Today" },
  { key: "week", label: "This Week (Mon-onwards)", shortLabel: "This Week" },
  { key: "month", label: "Last 30 Days", shortLabel: "30 Days" },
  { key: "all", label: "All Time", shortLabel: "All Time" },
];

export default function RangeFilter({ value, onChange }: { value: RangeKey; onChange: (r: RangeKey) => void }) {
  return (
    <div className="inline-flex flex-wrap rounded-xl border border-divider bg-card p-1 shadow-sm">
      {OPTIONS.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            value === o.key ? "bg-amber text-white shadow-sm" : "text-muted hover:bg-cream-dark"
          }`}
        >
          <span className="sm:hidden">{o.shortLabel}</span>
          <span className="hidden sm:inline">{o.label}</span>
        </button>
      ))}
    </div>
  );
}
