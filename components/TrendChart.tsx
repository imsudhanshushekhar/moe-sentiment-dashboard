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
                <stop offset="5%" stopColor="#FF7A3D" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#FF7A3D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ECDFCA" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#8A7A68" />
            <YAxis domain={[-1, 1]} fontSize={11} stroke="#8A7A68" />
            <ReferenceLine y={0} stroke="#ECDFCA" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name) => [
                typeof value === "number" ? value.toFixed(2) : String(value),
                name === "avgScore" ? "Avg. sentiment" : String(name),
              ]}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#ECDFCA" }}
            />
            <Area type="monotone" dataKey="avgScore" stroke="#E85D1F" strokeWidth={2.5} fill="url(#amberFill)" dot={{ r: 3, fill: "#E85D1F" }} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
