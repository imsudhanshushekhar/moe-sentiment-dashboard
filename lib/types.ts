export type SentimentLabel = "positive" | "negative" | "neutral" | "mixed";

export interface Post {
  id: number;
  source: string;
  keyword: string;
  text: string;
  url: string | null;
  date: string; // ISO timestamp, best-effort real-world date
  sentimentLabel: SentimentLabel;
  sentimentScore: number;
  isEducation: boolean;
  topic: string;
  region: string | null;
}

export interface Dataset {
  generatedAt: string;
  count: number;
  posts: Post[];
}
