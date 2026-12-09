import type { TopicStat } from "@/lib/data";

export default function TopicBreakdown({ data }: { data: TopicStat[] }) {
  const maxCount = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">Topic Breakdown</h3>
      <div className="space-y-2.5">
        {data.map((t) => {
          const barColor =
            t.avgScore < -0.05 ? "bg-sent-negative" : t.avgScore > 0.05 ? "bg-sent-positive" : "bg-sent-mixed";
          return (
            <div key={t.topic} className="text-sm">
              <div className="flex justify-between mb-0.5">
                <span className="text-ink font-medium">{t.label}</span>
                <span className="text-muted">
                  {t.count} &middot; avg {t.avgScore >= 0 ? "+" : ""}
                  {t.avgScore.toFixed(2)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-cream-dark overflow-hidden">
                <div className={`h-full rounded-full ${barColor}`} style={{ width: `${(t.count / maxCount) * 100}%` }} />
              </div>
            </div>
          );
        })}
        {data.length === 0 && <p className="text-base text-muted">No data in this range.</p>}
      </div>
    </div>
  );
}
