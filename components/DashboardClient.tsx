"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Dataset, Post } from "@/lib/types";
import {
  type RangeKey,
  filterByRange,
  sortBySeverity,
  computeKpis,
  computeTrend,
  computeRegionBreakdown,
  computeOutletBreakdown,
  mostNegative,
  isExamPrepKaro,
  topicLabel,
} from "@/lib/data";
import Header from "@/components/Header";
import Spotlight from "@/components/Spotlight";
import RangeFilter from "@/components/RangeFilter";
import KpiRow from "@/components/KpiRow";
import TrendChart from "@/components/TrendChart";
import SentimentDonut from "@/components/SentimentDonut";
import RegionHeatmap from "@/components/RegionHeatmap";
import TopSources from "@/components/TopSources";
import AlertsPanel from "@/components/AlertsPanel";
import DetailTable from "@/components/DetailTable";

// Daily auto-sync runs on a scheduled task at 6:00 AM IST (scrape -> classify
// -> export -> push), independent of anyone having this page open.
const AUTO_SYNC_HOUR_IST = 6;

function nextAutoSyncEta(): string {
  const IST_OFFSET_MS = (5 * 60 + 30) * 60000;
  const nowIst = new Date(Date.now() + IST_OFFSET_MS);
  const target = new Date(nowIst);
  target.setUTCHours(AUTO_SYNC_HOUR_IST, 0, 0, 0);
  if (target.getTime() <= nowIst.getTime()) target.setUTCDate(target.getUTCDate() + 1);
  const diffMs = target.getTime() - nowIst.getTime();
  const diffH = Math.floor(diffMs / 3600000);
  const diffM = Math.round((diffMs % 3600000) / 60000);
  return `~${diffH}h ${diffM}m`;
}

export default function DashboardClient({ posts, examPrepKaroPosts }: { posts: Post[]; examPrepKaroPosts: Post[] }) {
  const [range, setRange] = useState<RangeKey>("week");
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [livePosts, setLivePosts] = useState<Post[] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [syncEta, setSyncEta] = useState<string | null>(null);
  const lastCountRef = useRef<number | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Computed client-side only (depends on the viewer's real-time clock) --
    // avoids a server/client hydration mismatch from a build-time value.
    setSyncEta(nextAutoSyncEta());
    const t = setInterval(() => setSyncEta(nextAutoSyncEta()), 60000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(message: string) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 6000);
  }

  const sourcePosts = livePosts ?? posts;

  const rangeFiltered = useMemo(() => filterByRange(sourcePosts, range), [sourcePosts, range]);

  const topicOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const p of rangeFiltered) if (!seen.has(p.topic)) seen.set(p.topic, topicLabel(p.topic));
    return Array.from(seen.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [rangeFiltered]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rangeFiltered.filter((p) => {
      if (topicFilter && p.topic !== topicFilter) return false;
      if (!q) return true;
      const haystack = `${p.text} ${p.source} ${p.keyword} ${p.region ?? ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [rangeFiltered, topicFilter, search]);

  // News & YouTube coverage only -- raw social posts (Reddit) read as casual
  // chatter, not newsroom-style headlines, so they're kept out of the
  // headline feed/alerts here but still counted everywhere else (KPIs,
  // trend, regions, Top Sources) so Reddit's presence is still visible.
  const headlineFeed = useMemo(() => filtered.filter((p) => p.source !== "reddit"), [filtered]);

  const sorted = useMemo(() => sortBySeverity(headlineFeed), [headlineFeed]);
  const kpis = useMemo(() => computeKpis(filtered), [filtered]);
  const trend = useMemo(() => computeTrend(filtered), [filtered]);
  const regions = useMemo(() => computeRegionBreakdown(filtered), [filtered]);
  const outlets = useMemo(() => computeOutletBreakdown(filtered), [filtered]);
  const alerts = useMemo(() => mostNegative(headlineFeed, 12), [headlineFeed]);

  async function handleRefresh() {
    setRefreshing(true);
    setRefreshError(null);
    try {
      const res = await fetch("/data/posts.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Dataset = await res.json();
      setLivePosts(data.posts.filter((p) => !isExamPrepKaro(p)));
      setLastUpdated(data.generatedAt);

      const time = new Date(data.generatedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
      const prevCount = lastCountRef.current;
      if (prevCount === null) {
        showToast(`Refreshed — ${data.count} posts as of ${time}`);
      } else if (data.count > prevCount) {
        showToast(`Refreshed — ${data.count - prevCount} new post${data.count - prevCount > 1 ? "s" : ""} (${data.count} total)`);
      } else {
        showToast(`Up to date — no new posts since last sync (checked ${time})`);
      }
      lastCountRef.current = data.count;
    } catch {
      setRefreshError("Couldn't fetch the latest data. Showing the last loaded data.");
    } finally {
      setRefreshing(false);
    }
  }

  function handleClear() {
    setSearch("");
    setTopicFilter("");
  }

  return (
    <>
      <div className="sticky top-0 z-40 bg-background shadow-sm">
        <Header />
        <div className="border-t border-divider bg-background">
          <div className="mx-auto max-w-7xl px-6 py-2 flex flex-wrap items-center gap-2">
            <RangeFilter value={range} onChange={setRange} />
            <div className="flex-1 min-w-[160px]">
              <label htmlFor="dashboard-search" className="sr-only">
                Search posts
              </label>
              <input
                id="dashboard-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search headlines, source, keyword, region..."
                className="w-full rounded-xl border border-divider bg-card px-3.5 py-1.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber/40"
              />
            </div>
            <div>
              <label htmlFor="dashboard-topic" className="sr-only">
                Filter by topic
              </label>
              <select
                id="dashboard-topic"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="rounded-xl border border-divider bg-card px-3 py-1.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber/40"
              >
                <option value="">All topics</option>
                {topicOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            {(search || topicFilter) && (
              <button
                onClick={handleClear}
                className="rounded-xl border border-divider bg-card px-3 py-1.5 text-sm text-muted shadow-sm hover:bg-cream-dark"
              >
                Clear
              </button>
            )}
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber px-3.5 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-amber-dark disabled:opacity-60"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-6 space-y-6">
        <Spotlight posts={examPrepKaroPosts} />

        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-ink">General Monitoring</h2>
            <p className="text-sm text-muted">
              Latest news &amp; trending items first. Default view: this week (Monday onwards).
              {lastUpdated && (
                <span className="ml-1.5">
                  &middot; Updated {new Date(lastUpdated).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </span>
              )}
            </p>
            {syncEta && (
              <p className="text-xs text-muted mt-1">
                Auto-syncs daily &middot; next scheduled run in {syncEta} (&#126;6:00 AM IST)
              </p>
            )}
            {refreshError && <p className="text-sm text-sent-negative mt-1">{refreshError}</p>}
            {toast && (
              <div className="mt-2 rounded-xl border border-sent-positive/30 bg-sent-positive/10 px-3.5 py-2 text-sm text-ink flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sent-positive shrink-0" />
                {toast}
              </div>
            )}
          </div>

          <KpiRow kpis={kpis} />

          <div className="grid lg:grid-cols-3 gap-4 items-stretch">
            <div className="lg:col-span-2">
              <TrendChart data={trend} />
            </div>
            <SentimentDonut kpis={kpis} />
          </div>

          <div className="grid lg:grid-cols-3 gap-4 items-stretch">
            <div className="lg:col-span-2">
              <RegionHeatmap data={regions} />
            </div>
            <TopSources data={outlets} />
          </div>

          <AlertsPanel posts={alerts} />

          <DetailTable posts={sorted} />
        </div>
      </main>
    </>
  );
}
