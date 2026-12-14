import type { Post } from "@/lib/types";
import { computeKpis, computeSentimentPctByDay, topicLabel, displaySource, sentimentPhrase, sortSpotlightFeed } from "@/lib/data";
import SentimentPill from "@/components/SentimentPill";
import HeadlineLink from "@/components/HeadlineLink";
import SentimentIconRow from "@/components/SentimentIconRow";
import SentimentTrendChart from "@/components/SentimentTrendChart";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

const SEGMENT_COLORS: Record<string, string> = {
  positive: "#009A44",
  negative: "#DA291C",
  neutral: "#9DD4CF",
  mixed: "#00ABAB",
};

function SourceSection({ title, icon, posts }: { title: string; icon: string; posts: Post[] }) {
  const feed = sortSpotlightFeed(posts);
  const kpis = computeKpis(posts);

  return (
    <div className="rounded-xl border border-divider/70 bg-background/40 p-2.5">
      <h4 className="text-sm font-semibold text-ink flex items-center gap-1.5 mb-1.5">
        <span className="leading-none">{icon}</span>
        {title}
        <span className="text-muted font-normal">({kpis.total})</span>
      </h4>
      <SentimentIconRow kpis={kpis} />
      <ul className="divide-y divide-divider/60 max-h-56 overflow-y-auto pr-1 mt-2">
        {feed.slice(0, 40).map((p) => (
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
        {feed.length === 0 && <li className="py-2 text-sm text-muted">Nothing tracked yet.</li>}
      </ul>
    </div>
  );
}

export default function Spotlight({ posts }: { posts: Post[] }) {
  const issueCount = posts.filter((p) => p.topic === "digital_platform_issues" || p.sentimentLabel === "negative").length;
  const kpis = computeKpis(posts);
  const total = Math.max(1, kpis.total);
  const sentimentPctByDay = computeSentimentPctByDay(posts);

  const newsPosts = posts.filter((p) => p.source === "news");
  const youtubePosts = posts.filter((p) => p.source === "youtube");
  const otherPosts = posts.filter((p) => p.source !== "news" && p.source !== "youtube");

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
        <span className="text-sent-negative"><b>{issueCount}</b> <span className="text-muted">issues</span></span>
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

      <SentimentTrendChart data={sentimentPctByDay} title="Media sentiment trend" />

      <div className="bg-card p-3 grid md:grid-cols-2 gap-3">
        <SourceSection title="News Coverage" icon={"\u{1F4F0}"} posts={newsPosts} />
        <SourceSection title="YouTube Coverage" icon={"\u{25B6}\u{FE0F}"} posts={youtubePosts} />
      </div>

      {otherPosts.length > 0 && (
        <div className="bg-card px-3 pb-3">
          <SourceSection title="Other Sources" icon={"\u{1F4AC}"} posts={otherPosts} />
        </div>
      )}
    </section>
  );
}
