"use client";

import type { RangeKey } from "@/lib/data";

const OPTIONS: { key: RangeKey; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "week", label: "This Week (Mon-onwards)" },
  { key: "month", label: "Last 30 Days" },
  { key: "all", label: "All Time" },
];

export default function RangeFilter({ value, onChange }: { value: RangeKey; onChange: (r: RangeKey) => void }) {
  return (
    <div className="inline-flex rounded-xl border border-divider bg-card p-1 shadow-sm">
      {OPTIONS.map((o) => (
        <button
          key={o.key}
          onClick={() => onChange(o.key)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            value === o.key ? "bg-amber text-white shadow-sm" : "text-muted hover:bg-cream-dark"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
