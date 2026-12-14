import type { TopicStat } from "@/lib/data";
import { sentimentPhrase, topicLabel } from "@/lib/data";

const BAR_COLOR = {
  positive: "#009A44",
  negative: "#DA291C",
  neutral: "#9DD4CF",
};

function tone(avgScore: number) {
  if (avgScore > 0.05) return { text: "text-sent-positive", bar: BAR_COLOR.positive };
  if (avgScore < -0.05) return { text: "text-sent-negative", bar: BAR_COLOR.negative };
  return { text: "text-muted", bar: BAR_COLOR.neutral };
}

/** Which subjects/topics are actually driving the overall sentiment number
 * -- complements the trend line (time dimension) with a by-topic breakdown,
 * instead of repeating the same single aggregate score a donut would. */
export default function TopicBreakdown({ data }: { data: TopicStat[] }) {
  const top = data.slice(0, 8);
  const maxCount = Math.max(1, ...top.map((t) => t.count));

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">Sentiment by Topic</h3>
      {top.length === 0 ? (
        <p className="text-base text-muted py-6 text-center">No data in this range.</p>
      ) : (
        <ul className="space-y-2.5">
          {top.map((t) => {
            const { text, bar } = tone(t.avgScore);
            return (
              <li key={t.topic} className="text-sm">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-ink font-medium truncate">{topicLabel(t.topic)}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="text-muted">{t.count}</span>
                    <span className={`text-xs font-semibold ${text}`}>{sentimentPhrase(t.avgScore)}</span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-cream-dark overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(t.count / maxCount) * 100}%`, backgroundColor: bar }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
