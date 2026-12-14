"use client";

import { ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import type { DayVolumeStat } from "@/lib/data";

const COLORS: Record<DayVolumeStat["dominant"], string> = {
  positive: "#009A44",
  negative: "#DA291C",
  neutral: "#9DD4CF",
  mixed: "#00ABAB",
};

const LABELS: Record<DayVolumeStat["dominant"], string> = {
  positive: "Mostly positive",
  negative: "Mostly negative",
  neutral: "Mostly neutral",
  mixed: "Mostly mixed",
};

/** One bar per day sized by post count, colored by that day's dominant
 * sentiment label -- shows volume and mood together in a single glance,
 * instead of 4 overlapping % lines across unrelated topics. */
export default function DailyVolumeChart({ data }: { data: DayVolumeStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">
        Daily Coverage <span className="font-normal text-muted">&mdash; volume, colored by dominant sentiment</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-base text-muted py-10 text-center">No data in this range.</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis allowDecimals={false} fontSize={11} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, _name, item) => {
                const d = item?.payload as DayVolumeStat | undefined;
                return [`${value} posts — ${d ? LABELS[d.dominant] : ""} (avg ${d ? d.avgScore.toFixed(2) : "0.00"})`, "Coverage"];
              }}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.date} fill={COLORS[d.dominant]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
