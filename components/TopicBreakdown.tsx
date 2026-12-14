import { ResponsiveContainer, Treemap, Tooltip } from "recharts";
import type { TopicStat } from "@/lib/data";
import { sentimentPhrase, topicLabel } from "@/lib/data";

const BAR_COLOR = {
  positive: "#009A44",
  negative: "#DA291C",
  neutral: "#9DD4CF",
};

function toneColor(avgScore: number) {
  if (avgScore > 0.05) return BAR_COLOR.positive;
  if (avgScore < -0.05) return BAR_COLOR.negative;
  return BAR_COLOR.neutral;
}

interface NodeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  size?: number;
  avgScore?: number;
}

function TreemapCell({ x = 0, y = 0, width = 0, height = 0, name = "", size = 0, avgScore = 0 }: NodeProps) {
  const fill = toneColor(avgScore);
  const canLabel = width > 55 && height > 28;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} style={{ fill, stroke: "#fff", strokeWidth: 2 }} />
      {canLabel && (
        <text x={x + 6} y={y + 16} fontSize={11} fontWeight={600} fill="#fff">
          {name.length > Math.floor(width / 7) ? `${name.slice(0, Math.floor(width / 7) - 1)}…` : name}
        </text>
      )}
      {canLabel && (
        <text x={x + 6} y={y + height - 8} fontSize={10} fill="#ffffffcc">
          {size} posts
        </text>
      )}
    </g>
  );
}

/** Each topic as a box sized by post count and colored by average
 * sentiment -- a denser, more visual read of which subjects dominate
 * coverage than a plain bar list. */
export default function TopicBreakdown({ data }: { data: TopicStat[] }) {
  const top = data.slice(0, 8).map((t) => ({ name: topicLabel(t.topic), size: Math.max(1, t.count), avgScore: t.avgScore }));

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">Sentiment by Topic</h3>
      {top.length === 0 ? (
        <p className="text-base text-muted py-6 text-center">No data in this range.</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <Treemap
            data={top}
            dataKey="size"
            nameKey="name"
            stroke="#fff"
            content={<TreemapCell />}
            isAnimationActive={false}
          >
            <Tooltip
              formatter={(value, _name, item) => {
                const d = item?.payload as (NodeProps & { avgScore: number }) | undefined;
                return [`${value} posts — ${d ? sentimentPhrase(d.avgScore) : ""}`, d?.name ?? ""];
              }}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
          </Treemap>
        </ResponsiveContainer>
      )}
    </div>
  );
}
