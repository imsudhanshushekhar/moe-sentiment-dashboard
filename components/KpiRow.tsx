import type { Kpis } from "@/lib/data";

export default function KpiRow({ kpis }: { kpis: Kpis }) {
  const eduPct = kpis.total ? Math.round((kpis.education / kpis.total) * 100) : 0;
  type Tone = "negative" | "positive" | undefined;
  const cards: { label: string; value: string | number; tone?: Tone }[] = [
    { label: "Total Posts", value: kpis.total },
    { label: "Education-Related", value: `${kpis.education} (${eduPct}%)` },
    {
      label: "Avg. Sentiment",
      value: kpis.avgAll.toFixed(2),
      tone: kpis.avgAll < -0.05 ? "negative" : kpis.avgAll > 0.05 ? "positive" : undefined,
    },
    { label: "Positive", value: kpis.bySentiment.positive, tone: "positive" },
    { label: "Negative", value: kpis.bySentiment.negative, tone: "negative" },
    { label: "Neutral / Mixed", value: kpis.bySentiment.neutral + kpis.bySentiment.mixed },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded-xl border border-divider bg-card px-4 py-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          <div className="text-[11px] uppercase tracking-wide text-muted">{c.label}</div>
          <div
            className={`text-xl font-bold ${
              c.tone === "negative" ? "text-sent-negative" : c.tone === "positive" ? "text-sent-positive" : "text-ink"
            }`}
          >
            {c.value}
          </div>
        </div>
      ))}
    </div>
  );
}
