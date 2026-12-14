"use client";

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import type { SentimentPctDayStat } from "@/lib/data";

const COLORS: Record<string, string> = {
  positivePct: "#009A44",
  neutralPct: "#53565A",
  mixedPct: "#00ABAB",
  negativePct: "#DA291C",
};

const LABELS: Record<string, string> = {
  positivePct: "Positive",
  neutralPct: "Neutral",
  mixedPct: "Mixed / confused",
  negativePct: "Negative",
};

const SERIES = ["positivePct", "neutralPct", "mixedPct", "negativePct"] as const;

export default function ExamPrepKaroSentimentChart({ data }: { data: SentimentPctDayStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="px-4 pt-3">
      <h3 className="text-sm font-semibold text-ink mb-1.5">
        Media sentiment trend <span className="font-normal text-muted">&mdash; % of coverage per day</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted py-6 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={11} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name, item) => {
                const count = (item?.payload as SentimentPctDayStat | undefined)?.count ?? 0;
                return [`${(value as number).toFixed(0)}% (of ${count} posts)`, LABELS[String(name)] ?? String(name)];
              }}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Legend formatter={(value) => LABELS[value] ?? value} wrapperStyle={{ fontSize: 11 }} />
            {SERIES.map((key) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={COLORS[key]}
                strokeWidth={key === "negativePct" || key === "mixedPct" ? 2.5 : 1.75}
                dot={{ r: 2.5, fill: COLORS[key] }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
