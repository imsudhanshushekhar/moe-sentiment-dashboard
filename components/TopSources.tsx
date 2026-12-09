import type { OutletStat } from "@/lib/data";

export default function TopSources({ data }: { data: OutletStat[] }) {
  const top = data.slice(0, 8);
  const maxCount = Math.max(1, ...top.map((o) => o.count));

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">Top Sources</h3>
      {top.length === 0 ? (
        <p className="text-base text-muted py-6 text-center">No data in this range.</p>
      ) : (
        <ul className="space-y-2.5">
          {top.map((o) => {
            const tone = o.avgScore > 0.05 ? "text-sent-positive" : o.avgScore < -0.05 ? "text-sent-negative" : "text-muted";
            return (
              <li key={o.outlet} className="text-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ink font-medium truncate">{o.outlet}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="text-muted">{o.count}</span>
                    <span className={`text-xs font-semibold ${tone}`}>
                      {o.avgScore >= 0 ? "+" : ""}
                      {o.avgScore.toFixed(2)}
                    </span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-cream-dark overflow-hidden">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${(o.count / maxCount) * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
