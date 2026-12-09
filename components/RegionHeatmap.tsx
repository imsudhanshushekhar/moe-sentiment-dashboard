import type { RegionStat } from "@/lib/data";
import { sentimentPhrase } from "@/lib/data";

// Score -1..1 -> a red(negative)-to-green(positive) heat color, through a
// neutral grey midpoint. Matches the dashboard's sentiment palette.
function heatColor(score: number) {
  const t = Math.max(-1, Math.min(1, score));
  const [a, b] = t >= 0 ? [hexToRgb("#D0D0CE"), hexToRgb("#009A44")] : [hexToRgb("#D0D0CE"), hexToRgb("#DA291C")];
  const amt = Math.abs(t);
  const r = Math.round(a[0] + (b[0] - a[0]) * amt);
  const g = Math.round(a[1] + (b[1] - a[1]) * amt);
  const bl = Math.round(a[2] + (b[2] - a[2]) * amt);
  return `rgb(${r}, ${g}, ${bl})`;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function RegionHeatmap({ data }: { data: RegionStat[] }) {
  const top = data.slice(0, 10);
  const maxCount = Math.max(1, ...top.map((r) => r.count));

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-0.5">Regional Sentiment</h3>
      <p className="text-xs text-muted mb-3">Which states are seeing positive vs negative coverage, by post volume</p>
      {top.length === 0 ? (
        <p className="text-sm text-muted py-6 text-center">No region-tagged posts in this range.</p>
      ) : (
        <ul className="space-y-2.5">
          {top.map((r) => (
            <li key={r.region} className="text-sm">
              <div className="flex items-center justify-between mb-1">
                <span className="text-ink font-medium truncate">{r.region}</span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-muted">{r.count}</span>
                  <span className="text-xs font-semibold" style={{ color: heatColor(r.avgScore) }}>
                    {sentimentPhrase(r.avgScore)}
                  </span>
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-cream-dark overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(r.count / maxCount) * 100}%`, backgroundColor: heatColor(r.avgScore) }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
