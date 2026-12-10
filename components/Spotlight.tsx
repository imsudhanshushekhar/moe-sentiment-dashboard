import type { Post } from "@/lib/types";
import { computeKpis, topicLabel, displaySource, sentimentPhrase, sortBySeverity, sortSpotlightFeed } from "@/lib/data";
import SentimentPill from "@/components/SentimentPill";
import HeadlineLink from "@/components/HeadlineLink";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

const SEGMENT_COLORS: Record<string, string> = {
  positive: "#009A44",
  negative: "#DA291C",
  neutral: "#9DD4CF",
  mixed: "#00ABAB",
};

export default function Spotlight({ posts }: { posts: Post[] }) {
  const issues = sortBySeverity(posts.filter((p) => p.topic === "digital_platform_issues" || p.sentimentLabel === "negative"));
  const issueIds = new Set(issues.map((p) => p.id));
  const other = sortSpotlightFeed(posts.filter((p) => !issueIds.has(p.id)));
  const kpis = computeKpis(posts);
  const total = Math.max(1, kpis.total);

  return (
    <section className="rounded-2xl border border-divider bg-card shadow-sm overflow-hidden">
      <div className="px-4 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 bg-gradient-to-r from-rust to-amber">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h2 className="text-base font-bold text-white">Exam Prep Karo</h2>
          <span className="text-[10px] uppercase tracking-wider text-white/80">Spotlight &middot; New Platform Launch</span>
        </div>
        <div className="text-left sm:text-right text-[11px] text-white/90 font-mono truncate">examprepkaro.education.gov.in &middot; 4 Dec 2026</div>
      </div>

      <div className="px-4 py-2.5 border-b border-divider flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="text-ink"><b>{kpis.total}</b> <span className="text-muted">tracked</span></span>
        <span className="text-sent-negative"><b>{issues.length}</b> <span className="text-muted">issues</span></span>
        <span className={kpis.avgAll < 0 ? "text-sent-negative" : "text-sent-positive"}>
          <b>{sentimentPhrase(kpis.avgAll)}</b> <span className="text-muted">overall</span>
        </span>
        <span className="text-sent-positive"><b>{kpis.bySentiment.positive}</b> <span className="text-muted">positive</span></span>
        <div className="ml-auto flex h-2 w-40 overflow-hidden rounded-full bg-cream-dark" title="Sentiment mix">
          {(["positive", "neutral", "mixed", "negative"] as const).map((label) => {
            const n = kpis.bySentiment[label] ?? 0;
            if (n === 0) return null;
            return <div key={label} style={{ width: `${(n / total) * 100}%`, backgroundColor: SEGMENT_COLORS[label] }} />;
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-divider bg-card">
        <div className="p-3">
          <h3 className="text-sm font-semibold text-sent-negative mb-1.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sent-negative" /> Reported issues &amp; concerns ({issues.length})
          </h3>
          <ul className="divide-y divide-divider/60 max-h-72 overflow-y-auto pr-1">
            {issues.slice(0, 20).map((p) => (
              <li key={p.id} className="py-1.5 text-sm">
                <div className="flex items-start gap-1.5">
                  <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
                  <div className="flex-1 min-w-0">
                    <HeadlineLink url={p.url} className="line-clamp-2 leading-snug text-ink">
                      {p.text}
                    </HeadlineLink>
                    <div className="text-[11px] text-muted mt-0.5">
                      {displaySource(p)} &middot; {topicLabel(p.topic)} &middot; {fmtDate(p.date)}
                    </div>
                  </div>
                </div>
              </li>
            ))}
            {issues.length === 0 && (
              <li className="py-2 text-sm text-muted">No issues flagged in the tracked window.</li>
            )}
          </ul>
        </div>
        <div className="p-3">
          <h3 className="text-sm font-semibold text-amber mb-1.5 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" /> Launch coverage &amp; usage guidance ({other.length})
          </h3>
          <ul className="divide-y divide-divider/60 max-h-72 overflow-y-auto pr-1">
            {other.slice(0, 30).map((p) => (
              <li key={p.id} className="py-1.5 text-sm">
                <div className="flex items-start gap-1.5">
                  <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
                  <div className="flex-1 min-w-0">
                    <HeadlineLink url={p.url} className="line-clamp-2 leading-snug text-ink">
                      {p.text}
                    </HeadlineLink>
                    <div className="text-[11px] text-muted mt-0.5">
                      {displaySource(p)} &middot; {fmtDate(p.date)}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
