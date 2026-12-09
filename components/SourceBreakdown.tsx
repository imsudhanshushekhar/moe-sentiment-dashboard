import type { SourceStat } from "@/lib/data";

export default function SourceBreakdown({ data }: { data: SourceStat[] }) {
  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">By Source</h3>
      <div className="space-y-3">
        {data.map((s) => {
          const total = s.total || 1;
          const seg = (n: number) => `${(n / total) * 100}%`;
          return (
            <div key={s.source} className="text-sm">
              <div className="flex justify-between mb-1">
                <span className="text-ink font-medium capitalize">{s.source}</span>
                <span className="text-muted">{s.total}</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden flex bg-cream-dark">
                <div className="h-full bg-sent-positive" style={{ width: seg(s.positive) }} title={`${s.positive} positive`} />
                <div className="h-full bg-sent-mixed" style={{ width: seg(s.neutral + s.mixed) }} title={`${s.neutral + s.mixed} neutral/mixed`} />
                <div className="h-full bg-sent-negative" style={{ width: seg(s.negative) }} title={`${s.negative} negative`} />
              </div>
            </div>
          );
        })}
        {data.length === 0 && <p className="text-base text-muted">No data in this range.</p>}
      </div>
      <div className="flex gap-3 mt-3 text-[11px] text-muted">
        <Legend color="bg-sent-positive" label="Positive" />
        <Legend color="bg-sent-mixed" label="Neutral/Mixed" />
        <Legend color="bg-sent-negative" label="Negative" />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`inline-block h-2 w-2 rounded-full ${color}`} /> {label}
    </span>
  );
}
