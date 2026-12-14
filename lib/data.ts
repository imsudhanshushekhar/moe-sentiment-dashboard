import rawData from "@/data/posts.json";
import type { Dataset, Post, SentimentLabel } from "@/lib/types";

const dataset = rawData as Dataset;

export const TOPIC_LABELS: Record<string, string> = {
  nep_curriculum: "NEP / Curriculum",
  exams_admissions: "Exams & Admissions",
  aicte_ugc_policy: "AICTE / UGC Policy",
  infrastructure_access: "Infrastructure & Access",
  scholarships_fees: "Scholarships & Fees",
  integrity_malpractice: "Integrity & Malpractice",
  student_wellbeing_mental_health: "Student Wellbeing & Mental Health",
  digital_platform_issues: "Digital Platform Issues",
  other_education: "Other Education",
  non_education: "Non-Education",
};

const OUTLET_NAMES: Record<string, string> = {
  "thehindu.com": "The Hindu",
  "hindustantimes.com": "Hindustan Times",
  "indiatoday.in": "India Today",
  "indiatodayne.in": "India Today NE",
  "timesofindia.com": "Times of India",
  "economictimes.com": "Economic Times",
  "educationtimes.com": "Education Times",
  "deccanchronicle.com": "Deccan Chronicle",
  "etgovernment.com": "ET Government",
  "bweducation.com": "BW Education",
  "bwhealthcareworld.com": "BW Healthcare World",
  "jagranjosh.com": "Jagran Josh",
  "dailyexcelsior.com": "Daily Excelsior",
  "livemint.com": "LiveMint",
  "telegraphindia.com": "The Telegraph India",
  "newindianexpress.com": "The New Indian Express",
  "etvbharat.com": "ETV Bharat",
  "organiser.org": "Organiser",
  "newsonair.gov.in": "News on AIR",
  "ddnews.gov.in": "DD News",
  "pib.gov.in": "PIB",
  "lawtext.com": "LawText",
  "hrrc.org": "HRRC",
  "kotanotes.com": "Kota Notes",
  "kota-notes.com": "Kota Notes",
  "selectionway.com": "Selection Way",
  "selection-way.com": "Selection Way",
  "news.google.com": "Google News",
  "youtube.com": "YouTube",
  "www.youtube.com": "YouTube",
  "timesofindia.indiatimes.com": "Times of India",
  "indianexpress.com": "Indian Express",
  "business-standard.com": "Business Standard",
  "moneycontrol.com": "Moneycontrol",
  "tribuneindia.com": "The Tribune",
  "economictimes.indiatimes.com": "The Economic Times",
  "education.economictimes.indiatimes.com": "ET Education",
  "navbharattimes.indiatimes.com": "Navbharat Times",
  "amarujala.com": "Amar Ujala",
  "livehindustan.com": "Hindustan",
  "swarajyamag.com": "Swarajya",
  "thehansindia.com": "The Hans India",
  "jagran.com": "Jagran",
  "eenadu.net": "Eenadu",
  "sakshi.com": "Sakshi",
  "abplive.com": "ABP News",
  "thekashmirmonitor.net": "The Kashmir Monitor",
  "deccanherald.com": "Deccan Herald",
  "gktoday.in": "GK Today",
  "newsx.com": "News X",
  "digit.in": "Digit.in",
  "ibc24.in": "IBC24",
  "bhaskarhindi.com": "Dainik Bhaskar",
  "lokmat.com": "Lokmat",
  "lokmatnews.in": "Lokmat News Hindi",
  "timesnowhindi.com": "Times Now Navbharat",
  "hindusthansamachar.in": "Hindustan Samachar",
  "ndtv.com": "NDTV",
  "news18.com": "News18",
};

/** Nationally-recognized news houses / print mastheads -- used to surface
 * their coverage above smaller/niche outlets of similar recency in the
 * Spotlight, rather than sorting by raw publish date alone. */
const MAJOR_OUTLET_HOSTS = new Set([
  "thehindu.com", "hindustantimes.com", "indiatoday.in", "timesofindia.com",
  "timesofindia.indiatimes.com", "economictimes.indiatimes.com", "ndtv.com",
  "news18.com", "indianexpress.com", "business-standard.com", "moneycontrol.com",
  "livemint.com", "telegraphindia.com", "newindianexpress.com", "tribuneindia.com",
  "deccanherald.com", "deccanchronicle.com", "jagran.com", "amarujala.com",
  "abplive.com", "bhaskarhindi.com", "lokmat.com", "ddnews.gov.in",
]);

export function isMajorOutlet(p: Post): boolean {
  if (p.source !== "news" || !p.url) return false;
  try {
    const host = new URL(p.url).hostname.replace(/^www\./, "");
    return MAJOR_OUTLET_HOSTS.has(host);
  } catch {
    return false;
  }
}

export function outletLabel(url: string | null): string | null {
  if (!url) return null;
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (OUTLET_NAMES[host]) return OUTLET_NAMES[host];
    const name = host.split(".")[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return null;
  }
}

const SOURCE_CATEGORY_LABELS: Record<string, string> = {
  news: "News",
  youtube: "YouTube",
  reddit: "Reddit",
  twitter: "Twitter/X",
};

/** Human-readable source label: the actual outlet name for news posts, falling back to the source category. */
export function displaySource(p: Post): string {
  if (p.source === "news") {
    const label = outletLabel(p.url);
    if (label) return label;
  }
  return SOURCE_CATEGORY_LABELS[p.source] ?? p.source;
}

export function topicLabel(topic: string): string {
  return TOPIC_LABELS[topic] ?? topic.replace(/_/g, " ");
}

export function getAllPosts(): Post[] {
  return dataset.posts;
}

export function isExamPrepKaro(p: Post): boolean {
  return p.keyword.toLowerCase().includes("exam prep karo") || p.keyword.toLowerCase().includes("examprepkaro");
}

export function getExamPrepKaroPosts(): Post[] {
  return dataset.posts
    .filter(isExamPrepKaro)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Monday 00:00:00 local time of the week containing `d` (Sunday counts as the end of the prior week). */
export function startOfWeek(d: Date): Date {
  const date = new Date(d);
  const day = date.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? 6 : day - 1; // days since Monday
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - diff);
  return date;
}

export function startOfDay(d: Date): Date {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
}

export type RangeKey = "today" | "week" | "month" | "all";

export function filterByRange(posts: Post[], range: RangeKey, now: Date = new Date()): Post[] {
  if (range === "all") return posts;
  let from: Date;
  if (range === "today") from = startOfDay(now);
  else if (range === "week") from = startOfWeek(now);
  else {
    from = new Date(now);
    from.setDate(from.getDate() - 30);
  }
  return posts.filter((p) => new Date(p.date).getTime() >= from.getTime());
}

export function sortByDateDesc(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Latest date first; within the same date, most negative sentiment first down to most positive. */
export function sortBySeverity(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.date).toDateString();
    const dateB = new Date(b.date).toDateString();
    if (dateA !== dateB) return new Date(b.date).getTime() - new Date(a.date).getTime();
    return a.sentimentScore - b.sentimentScore;
  });
}

/** Source-prominence tier for same-date ordering: major news outlets first,
 * then other news sites, then YouTube, then everything else (Reddit, etc). */
function outletTier(p: Post): number {
  if (p.source === "news") return isMajorOutlet(p) ? 0 : 1;
  if (p.source === "youtube") return 2;
  return 3;
}

/** Latest date first (today before yesterday, etc); within the same date,
 * major news outlets first, then other news, then YouTube, then other sources. */
export function sortSpotlightFeed(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.date).toDateString();
    const dateB = new Date(b.date).toDateString();
    if (dateA !== dateB) return new Date(b.date).getTime() - new Date(a.date).getTime();
    return outletTier(a) - outletTier(b);
  });
}

export interface Kpis {
  total: number;
  education: number;
  general: number;
  avgAll: number;
  avgEducation: number;
  bySentiment: Record<SentimentLabel, number>;
}

export function computeKpis(posts: Post[]): Kpis {
  const total = posts.length;
  const education = posts.filter((p) => p.isEducation);
  const general = posts.filter((p) => !p.isEducation);
  const avg = (arr: Post[]) => (arr.length ? arr.reduce((s, p) => s + p.sentimentScore, 0) / arr.length : 0);
  const bySentiment: Record<SentimentLabel, number> = { positive: 0, negative: 0, neutral: 0, mixed: 0 };
  for (const p of posts) bySentiment[p.sentimentLabel] = (bySentiment[p.sentimentLabel] ?? 0) + 1;
  return {
    total,
    education: education.length,
    general: general.length,
    avgAll: avg(posts),
    avgEducation: avg(education),
    bySentiment,
  };
}

export interface DayLabelStat {
  date: string;
  positive: number;
  neutral: number;
  mixed: number;
  negative: number;
}

/** Daily count of each sentiment label -- for visualizing how much of a
 * story's coverage is negative/mixed ("confusion") vs. positive/neutral. */
export function computeSentimentByDayLabel(posts: Post[]): DayLabelStat[] {
  const map = new Map<string, DayLabelStat>();
  for (const p of posts) {
    const day = p.date.slice(0, 10);
    const cur = map.get(day) ?? { date: day, positive: 0, neutral: 0, mixed: 0, negative: 0 };
    cur[p.sentimentLabel] += 1;
    map.set(day, cur);
  }
  return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
}

export interface DayVolumeStat {
  date: string;
  count: number;
  avgScore: number;
  dominant: "negative" | "mixed" | "neutral" | "positive";
}

/** Posts per day, each day tagged with its dominant sentiment label --
 * ties favor the more concerning label first, since this feeds a
 * monitoring view. Simpler single-number-per-day read than a multi-line
 * % breakdown, while still showing both volume and mood at a glance. */
export function computeDailyVolume(posts: Post[]): DayVolumeStat[] {
  const byLabel = computeSentimentByDayLabel(posts);
  const avgScoreByDay = new Map<string, number>();
  for (const trend of computeTrendInternal(posts)) {
    avgScoreByDay.set(trend.date, trend.avgScore);
  }
  return byLabel.map((d) => {
    const count = d.positive + d.neutral + d.mixed + d.negative;
    let dominant: DayVolumeStat["dominant"] = "neutral";
    let max = -1;
    for (const label of ["negative", "mixed", "neutral", "positive"] as const) {
      if (d[label] > max) {
        max = d[label];
        dominant = label;
      }
    }
    return { date: d.date, count, avgScore: avgScoreByDay.get(d.date) ?? 0, dominant };
  });
}

function computeTrendInternal(posts: Post[]): { date: string; avgScore: number }[] {
  const map = new Map<string, { sum: number; count: number }>();
  for (const p of posts) {
    const day = p.date.slice(0, 10);
    const cur = map.get(day) ?? { sum: 0, count: 0 };
    cur.sum += p.sentimentScore;
    cur.count += 1;
    map.set(day, cur);
  }
  return Array.from(map.entries()).map(([date, { sum, count }]) => ({ date, avgScore: sum / count }));
}

export interface SentimentPctDayStat {
  date: string;
  positivePct: number;
  neutralPct: number;
  mixedPct: number;
  negativePct: number;
  count: number;
}

/** Daily share (0-100) of each sentiment label, rather than raw counts --
 * so a single high-volume day (e.g. launch day) doesn't visually bury a
 * smaller but shifting mix on later, lower-volume days. */
export function computeSentimentPctByDay(posts: Post[]): SentimentPctDayStat[] {
  return computeSentimentByDayLabel(posts).map((d) => {
    const count = d.positive + d.neutral + d.mixed + d.negative;
    const pct = (n: number) => (count ? (n / count) * 100 : 0);
    return {
      date: d.date,
      positivePct: pct(d.positive),
      neutralPct: pct(d.neutral),
      mixedPct: pct(d.mixed),
      negativePct: pct(d.negative),
      count,
    };
  });
}

export function mostNegative(posts: Post[], n: number): Post[] {
  return [...posts].sort((a, b) => a.sentimentScore - b.sentimentScore).slice(0, n);
}

/** Human-readable sentiment intensity, in place of a bare -1..1 score. */
export function sentimentPhrase(score: number): string {
  if (score >= 0.5) return "Very positive";
  if (score >= 0.15) return "Positive";
  if (score > -0.15) return "Neutral";
  if (score > -0.5) return "Negative";
  return "Very negative";
}

export interface RegionStat {
  region: string;
  count: number;
  avgScore: number;
  positive: number;
  negative: number;
}

/** Region-wise sentiment, for the "which part of the country" heatmap. Posts
 * with no region tag (national-level coverage, not datelined to a state)
 * are excluded -- they're not a "part of the country" to shade on the map. */
export function computeRegionBreakdown(posts: Post[]): RegionStat[] {
  const map = new Map<string, { sum: number; count: number; positive: number; negative: number }>();
  for (const p of posts) {
    if (!p.region) continue;
    const cur = map.get(p.region) ?? { sum: 0, count: 0, positive: 0, negative: 0 };
    cur.sum += p.sentimentScore;
    cur.count += 1;
    if (p.sentimentLabel === "positive") cur.positive += 1;
    if (p.sentimentLabel === "negative") cur.negative += 1;
    map.set(p.region, cur);
  }
  return Array.from(map.entries())
    .map(([region, { sum, count, positive, negative }]) => ({ region, count, avgScore: sum / count, positive, negative }))
    .sort((a, b) => b.count - a.count);
}

export interface OutletStat {
  outlet: string;
  count: number;
  avgScore: number;
}

/** Top news outlets / sources by volume, with their average sentiment. */
export function computeOutletBreakdown(posts: Post[]): OutletStat[] {
  const map = new Map<string, { sum: number; count: number }>();
  for (const p of posts) {
    const outlet = displaySource(p);
    const cur = map.get(outlet) ?? { sum: 0, count: 0 };
    cur.sum += p.sentimentScore;
    cur.count += 1;
    map.set(outlet, cur);
  }
  return Array.from(map.entries())
    .map(([outlet, { sum, count }]) => ({ outlet, count, avgScore: sum / count }))
    .sort((a, b) => b.count - a.count);
}

export interface TopicStat {
  topic: string;
  count: number;
  avgScore: number;
}

/** Topics by volume, with their average sentiment -- which subjects are
 * actually driving the overall sentiment number, rather than just the
 * single aggregate average (already shown in the KPI row / trend chart). */
export function computeTopicBreakdown(posts: Post[]): TopicStat[] {
  const map = new Map<string, { sum: number; count: number }>();
  for (const p of posts) {
    const cur = map.get(p.topic) ?? { sum: 0, count: 0 };
    cur.sum += p.sentimentScore;
    cur.count += 1;
    map.set(p.topic, cur);
  }
  return Array.from(map.entries())
    .map(([topic, { sum, count }]) => ({ topic, count, avgScore: sum / count }))
    .sort((a, b) => b.count - a.count);
}
