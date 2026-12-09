"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { Kpis } from "@/lib/data";

const COLORS: Record<string, string> = {
  Positive: "#0E9488",
  Negative: "#E24A3B",
  Neutral: "#B8A98C",
  Mixed: "#FF7A3D",
};

export default function SentimentDonut({ kpis }: { kpis: Kpis }) {
  const data = [
    { name: "Positive", value: kpis.bySentiment.positive },
    { name: "Negative", value: kpis.bySentiment.negative },
    { name: "Neutral", value: kpis.bySentiment.neutral },
    { name: "Mixed", value: kpis.bySentiment.mixed },
  ].filter((d) => d.value > 0);

  const moodEmoji = kpis.avgAll > 0.15 ? "\u{1F642}" : kpis.avgAll < -0.15 ? "\u{1F641}" : "\u{1F610}";

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-1">Sentiment Mix</h3>
      <div className="relative flex-1 min-h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="90%"
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((d) => (
                <Cell key={d.name} fill={COLORS[d.name]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#ECDFCA" }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl leading-none">{moodEmoji}</span>
          <span className="text-xs text-muted mt-1">{kpis.avgAll >= 0 ? "+" : ""}{kpis.avgAll.toFixed(2)}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2 text-[11px] text-muted">
        {data.map((d) => (
          <span key={d.name} className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full" style={{ background: COLORS[d.name] }} />
            {d.name} <span className="ml-auto font-medium text-ink">{d.value}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
