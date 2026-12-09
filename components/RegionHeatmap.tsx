import type { RegionStat } from "@/lib/data";

// Score -1..1 -> a red(negative)-to-green(positive) heat color, through a
// neutral cream midpoint. Matches the dashboard's sentiment palette.
function heatColor(score: number, alpha = 1) {
  const t = Math.max(-1, Math.min(1, score));
  const [a, b] = t >= 0 ? [hexToRgb("#D0D0CE"), hexToRgb("#009A44")] : [hexToRgb("#D0D0CE"), hexToRgb("#DA291C")];
  const amt = Math.abs(t);
  const r = Math.round(a[0] + (b[0] - a[0]) * amt);
  const g = Math.round(a[1] + (b[1] - a[1]) * amt);
  const bl = Math.round(a[2] + (b[2] - a[2]) * amt);
  return `rgba(${r}, ${g}, ${bl}, ${alpha})`;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function RegionHeatmap({ data }: { data: RegionStat[] }) {
  const top = data.slice(0, 12);
  const maxCount = Math.max(1, ...top.map((r) => r.count));

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-1">Regional Sentiment</h3>
      <p className="text-xs text-muted mb-3">Which states are seeing positive vs negative coverage</p>
      {top.length === 0 ? (
        <p className="text-base text-muted py-6 text-center">No region-tagged posts in this range.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {top.map((r) => (
            <div
              key={r.region}
              className="rounded-lg px-3 py-2.5 border border-divider"
              style={{ backgroundColor: heatColor(r.avgScore, 0.1) }}
              title={`${r.region}: ${r.count} posts, avg sentiment ${r.avgScore.toFixed(2)}`}
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: heatColor(r.avgScore) }} />
                <span className="text-sm font-medium text-ink truncate">{r.region}</span>
              </div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xs text-muted">{r.count} posts</span>
                <span className="text-xs font-semibold" style={{ color: heatColor(r.avgScore) }}>
                  {r.avgScore >= 0 ? "+" : ""}
                  {r.avgScore.toFixed(2)}
                </span>
              </div>
              <div className="h-1 rounded-full bg-cream-dark mt-1.5 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(r.count / maxCount) * 100}%`, backgroundColor: heatColor(r.avgScore) }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
