"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import type { DayStat } from "@/lib/data";

export default function TrendChart({ data }: { data: DayStat[] }) {
  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="rounded-xl border border-divider bg-card p-4 shadow-sm h-full">
      <h3 className="text-base font-semibold text-ink mb-3">Sentiment Trend</h3>
      {data.length === 0 ? (
        <p className="text-base text-muted py-10 text-center">No data in this range.</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="amberFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007680" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#007680" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis domain={[-1, 1]} fontSize={11} stroke="#53565A" />
            <ReferenceLine y={0} stroke="#D0D0CE" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name) => [
                typeof value === "number" ? value.toFixed(2) : String(value),
                name === "avgScore" ? "Avg. sentiment" : String(name),
              ]}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Area type="monotone" dataKey="avgScore" stroke="#004F59" strokeWidth={2.5} fill="url(#amberFill)" dot={{ r: 3, fill: "#004F59" }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
