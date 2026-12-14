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

/** Daily % share of each sentiment label, as 4 lines -- scale-independent
 * of raw volume, so a single high-volume day doesn't bury a smaller but
 * shifting mix on later, lower-volume days. Reused for both the Exam Prep
 * Karo spotlight and the General Monitoring trend. */
export default function SentimentTrendChart({
  data,
  title = "Sentiment Trend",
  subtitle = "% of coverage per day",
  height = 150,
  bordered = false,
}: {
  data: SentimentPctDayStat[];
  title?: string;
  subtitle?: string;
  height?: number;
  bordered?: boolean;
}) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  const chart = (
    <>
      <h3 className={bordered ? "text-base font-semibold text-ink mb-1" : "text-xs font-semibold text-ink mb-1"}>
        {title} <span className="font-normal text-muted">&mdash; {subtitle}</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-xs text-muted py-4 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 2, right: 6, left: 0, bottom: 0 }}>
            <Legend
              verticalAlign="top"
              formatter={(value) => LABELS[value] ?? value}
              wrapperStyle={{ fontSize: 9, paddingBottom: 4 }}
              height={18}
            />
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={9} stroke="#53565A" height={16} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={9} width={34} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name, item) => {
                const count = (item?.payload as SentimentPctDayStat | undefined)?.count ?? 0;
                return [`${(value as number).toFixed(0)}% (${count} posts)`, LABELS[String(name)] ?? String(name)];
              }}
              contentStyle={{ fontSize: 10, borderRadius: 8, borderColor: "#D0D0CE", lineHeight: 1.3 }}
              itemStyle={{ padding: 0 }}
              wrapperStyle={{ zIndex: 50 }}
            />
            {SERIES.map((key) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={COLORS[key]}
                strokeWidth={key === "negativePct" || key === "mixedPct" ? 2.25 : 1.5}
                dot={{ r: 1.75, fill: COLORS[key] }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </>
  );

  if (!bordered) {
    return <div className="px-3 pt-2">{chart}</div>;
  }

  return <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">{chart}</div>;
}
