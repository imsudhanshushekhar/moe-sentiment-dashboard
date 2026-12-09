import type { Post } from "@/lib/types";
import { topicLabel, displaySource } from "@/lib/data";
import SentimentPill from "@/components/SentimentPill";
import HeadlineLink from "@/components/HeadlineLink";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

export default function AlertsPanel({ posts }: { posts: Post[] }) {
  return (
    <div className="rounded-xl border border-divider bg-card shadow-sm">
      <div className="px-4 py-2.5 border-b border-divider flex items-center gap-2 bg-sent-negative/5 rounded-t-xl">
        <span className="h-2 w-2 rounded-full bg-sent-negative animate-pulse" />
        <h3 className="text-sm font-semibold text-ink">Fix Queue &mdash; Needs Attention</h3>
      </div>
      <ul className="divide-y divide-divider max-h-[420px] overflow-y-auto">
        {posts.map((p) => (
          <li key={p.id} className="px-4 py-3 hover:bg-cream/70 transition-colors">
            <div className="flex items-start gap-2">
              <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
              <div className="flex-1 min-w-0">
                <HeadlineLink url={p.url} className="text-[13px] leading-snug text-ink font-medium">
                  {p.text}
                </HeadlineLink>
                <div className="text-[11px] text-muted mt-0.5">
                  {displaySource(p)} &middot; {topicLabel(p.topic)}
                  {p.region ? ` · ${p.region}` : ""} &middot; {fmtDate(p.date)}
                </div>
              </div>
            </div>
          </li>
        ))}
        {posts.length === 0 && <li className="px-4 py-6 text-sm text-muted text-center">Nothing flagged in this range.</li>}
      </ul>
    </div>
  );
}
