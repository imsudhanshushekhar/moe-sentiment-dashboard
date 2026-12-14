"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import type { SentimentPctDayStat } from "@/lib/data";

export default function ExamPrepKaroVolumeChart({ data }: { data: SentimentPctDayStat[] }) {
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

  return (
    <div className="px-3 pt-2">
      <h3 className="text-xs font-semibold text-ink mb-1">
        Coverage volume <span className="font-normal text-muted">&mdash; posts per day</span>
      </h3>
      {data.length === 0 ? (
        <p className="text-xs text-muted py-4 text-center">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={136}>
          <BarChart data={data} margin={{ top: 2, right: 6, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#D0D0CE" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" tickFormatter={fmtDate} fontSize={9} stroke="#53565A" height={16} />
            <YAxis allowDecimals={false} fontSize={9} width={28} stroke="#53565A" />
            <Tooltip
              labelFormatter={(d) => fmtDate(String(d))}
              formatter={(value) => [value, "Posts"]}
              contentStyle={{ fontSize: 11, borderRadius: 8, borderColor: "#D0D0CE" }}
            />
            <Bar dataKey="count" fill="#007680" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
