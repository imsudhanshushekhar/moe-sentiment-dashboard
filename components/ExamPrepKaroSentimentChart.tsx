"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import type { DayLabelStat } from "@/lib/data";

const COLORS: Record<string, string> = {
  positive: "#009A44",
  neutral: "#9DD4CF",
  mixed: "#00ABAB",
  negative: "#DA291C",
};

const LABELS: Record<string, string> = {
  positive: "Positive",
  neutral: "Neutral",
  mixed: "Mixed / confusion",
  negative: "Negative",
};

const SENTIMENT_KEYS = ["positive", "neutral", "mixed", "negative"] as const;

export default function ExamPrepKaroSentimentChart({ data }: { data: DayLabelStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="px-4 pt-3">
      <h3 className="text-sm font-semibold text-ink mb-1.5">Media sentiment trend &mdash; by day</h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted py-6 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis allowDecimals={false} fontSize={11} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name) => [value, LABELS[String(name)] ?? String(name)]}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Legend formatter={(value) => LABELS[value] ?? value} wrapperStyle={{ fontSize: 11 }} />
            {SENTIMENT_KEYS.map((key) => (
              <Bar key={key} dataKey={key} stackId="sentiment" fill={COLORS[key]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
