"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import type { SentimentPctDayStat } from "@/lib/data";

export default function ExamPrepKaroVolumeChart({ data }: { data: SentimentPctDayStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="px-4 pt-3">
      <h3 className="text-sm font-semibold text-ink mb-1.5">
        Coverage volume <span className="font-normal text-muted">&mdash; posts per day</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-sm text-muted py-6 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={11} stroke="#53565A" />
            <YAxis allowDecimals={false} fontSize={11} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value) => [value, "Posts"]}
              contentStyle={{ fontSize: 12, borderRadius: 10, borderColor: "#D0D0CE" }}
            />
            <Bar dataKey="count" fill="#007680" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
