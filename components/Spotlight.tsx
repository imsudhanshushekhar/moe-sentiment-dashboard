import type { Post } from "@/lib/types";
import { computeKpis, topicLabel, displaySource } from "@/lib/data";
import SentimentPill from "@/components/SentimentPill";
import HeadlineLink from "@/components/HeadlineLink";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

export default function Spotlight({ posts }: { posts: Post[] }) {
  const issues = posts.filter((p) => p.topic === "digital_platform_issues" || p.sentimentLabel === "negative");
  const other = posts.filter((p) => !issues.includes(p));
  const kpis = computeKpis(posts);

  return (
    <section className="rounded-2xl bg-ink text-cream shadow-sm overflow-hidden">
      <div className="px-5 py-4 flex items-center justify-between bg-gradient-to-r from-rust to-amber">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-white/80">Spotlight &middot; New Platform Launch</div>
          <h2 className="text-xl font-bold text-white">Exam Prep Karo</h2>
        </div>
        <div className="text-right text-xs text-white/90">
          <div>Launched 4 Dec 2026</div>
          <div className="font-mono">examprepkaro.education.gov.in</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-ink-light/60">
        <Stat label="Items Tracked" value={kpis.total} />
        <Stat label="Issues Flagged" value={issues.length} tone="negative" />
        <Stat label="Avg. Sentiment" value={kpis.avgAll.toFixed(2)} tone={kpis.avgAll < 0 ? "negative" : "positive"} />
        <Stat label="Positive Coverage" value={kpis.bySentiment.positive} tone="positive" />
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink-light/60 bg-ink">
        <div className="p-5">
          <h3 className="text-sm font-semibold text-sent-negative mb-3 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sent-negative" /> Reported issues &amp; concerns ({issues.length})
          </h3>
          <ul className="space-y-3">
            {issues.slice(0, 8).map((p) => (
              <li key={p.id} className="text-sm">
                <div className="flex items-start gap-2">
                  <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
                  <div className="flex-1">
                    <HeadlineLink url={p.url} className="text-[13px] leading-snug text-cream">
                      {p.text}
                    </HeadlineLink>
                    <div className="text-[11px] text-cream/40 mt-0.5">
                      {displaySource(p)} &middot; {topicLabel(p.topic)} &middot; {fmtDate(p.date)}
                    </div>
                  </div>
                </div>
              </li>
            ))}
            {issues.length === 0 && (
              <li className="text-sm text-cream/40">No issues flagged in the tracked window.</li>
            )}
          </ul>
        </div>
        <div className="p-5">
          <h3 className="text-sm font-semibold text-amber mb-3 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" /> Launch coverage &amp; usage guidance ({other.length})
          </h3>
          <ul className="space-y-3">
            {other.slice(0, 8).map((p) => (
              <li key={p.id} className="text-sm">
                <div className="flex items-start gap-2">
                  <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
                  <div className="flex-1">
                    <HeadlineLink url={p.url} className="text-[13px] leading-snug text-cream">
                      {p.text}
                    </HeadlineLink>
                    <div className="text-[11px] text-cream/40 mt-0.5">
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

function Stat({ label, value, tone }: { label: string; value: string | number; tone?: "negative" | "positive" }) {
  const color = tone === "negative" ? "text-sent-negative" : tone === "positive" ? "text-sent-positive" : "text-cream";
  return (
    <div className="bg-ink px-5 py-3.5">
      <div className="text-[11px] uppercase tracking-wide text-cream/45">{label}</div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
    </div>
  );
}
