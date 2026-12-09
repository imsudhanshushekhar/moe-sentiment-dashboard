import type { SentimentLabel } from "@/lib/types";

const STYLES: Record<SentimentLabel, string> = {
  positive: "bg-sent-positive/10 text-sent-positive border-sent-positive/30",
  negative: "bg-sent-negative/10 text-sent-negative border-sent-negative/30",
  neutral: "bg-cream-dark text-muted border-divider",
  mixed: "bg-sent-mixed/10 text-amber-dark border-sent-mixed/30",
};

export default function SentimentPill({ label, score }: { label: SentimentLabel; score: number }) {
  return (
    <span
      className={`shrink-0 mt-0.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${STYLES[label]}`}
      title={`Sentiment score ${score.toFixed(2)}`}
    >
      {label} {score > 0 ? "+" : ""}
      {score.toFixed(1)}
    </span>
  );
}
