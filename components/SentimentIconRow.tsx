import type { Kpis } from "@/lib/data";

const ICONS: Record<string, string> = {
  positive: "\u{1F642}",
  neutral: "\u{1F610}",
  mixed: "\u{1F615}",
  negative: "\u{1F641}",
};

const LABELS: Record<string, string> = {
  positive: "Positive",
  neutral: "Neutral",
  mixed: "Mixed",
  negative: "Negative",
};

const COLORS: Record<string, string> = {
  positive: "#009A44",
  neutral: "#9DD4CF",
  mixed: "#00ABAB",
  negative: "#DA291C",
};

const LABEL_ORDER = ["positive", "neutral", "mixed", "negative"] as const;

/** Compact icon + count per sentiment label, with a tiny proportion bar --
 * a lighter-weight alternative to a full donut chart for a small card. */
export default function SentimentIconRow({ kpis }: { kpis: Kpis }) {
  const total = Math.max(1, kpis.total);
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
      {LABEL_ORDER.map((label) => (
        <span key={label} className="flex items-center gap-1" title={LABELS[label]}>
          <span className="leading-none">{ICONS[label]}</span>
          <span className="font-semibold text-ink">{kpis.bySentiment[label] ?? 0}</span>
        </span>
      ))}
      <div className="ml-auto flex h-1.5 w-16 overflow-hidden rounded-full bg-cream-dark shrink-0" title="Sentiment mix">
        {LABEL_ORDER.map((label) => {
          const n = kpis.bySentiment[label] ?? 0;
          if (!n) return null;
          return <div key={label} style={{ width: `${(n / total) * 100}%`, backgroundColor: COLORS[label] }} />;
        })}
      </div>
    </div>
  );
}
