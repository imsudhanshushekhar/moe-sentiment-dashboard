"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import type { ConfusionDayStat } from "@/lib/data";

export default function ExamPrepKaroSentimentChart({ data }: { data: ConfusionDayStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="px-4 pt-3">
      <h3 className="text-sm font-semibold text-ink mb-1.5">
        Media confusion trend <span className="font-normal text-muted">&mdash; % negative/mixed coverage per day</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted py-6 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="confusionFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DA291C" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#DA291C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} fontSize={11} stroke="#53565A" />
            <ReferenceLine y={50} stroke="#D0D0CE" strokeDasharray="4 4" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value, name, item) => {
                const count = (item?.payload as ConfusionDayStat | undefined)?.count ?? 0;
                return [`${(value as number).toFixed(0)}% (of ${count} posts)`, "Negative/mixed"];
              }}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Area
              type="monotone"
              dataKey="pctNegativeMixed"
              stroke="#DA291C"
              strokeWidth={2.5}
              fill="url(#confusionFill)"
              dot={{ r: 3, fill: "#DA291C" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
