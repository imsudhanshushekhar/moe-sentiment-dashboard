"use client";

import { useState } from "react";
import type { Post } from "@/lib/types";
import { topicLabel, displaySource } from "@/lib/data";
import SentimentPill from "@/components/SentimentPill";
import HeadlineLink from "@/components/HeadlineLink";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "2-digit" });
}

const PAGE_SIZE = 25;

export default function DetailTable({ posts }: { posts: Post[] }) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const shown = posts.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <div className="rounded-xl border border-divider bg-card shadow-sm overflow-hidden">
      <div className="px-4 py-2.5 border-b border-divider flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">
          News &amp; Video Coverage ({posts.length}){" "}
          <span className="hidden sm:inline font-normal text-muted">
            &middot; latest date first, most negative to positive within each day &middot; click a headline to view the source &middot; social media (Reddit) tracked under Top Sources
          </span>
          <span className="sm:hidden block font-normal text-xs text-muted mt-0.5">Latest first &middot; most negative to positive per day</span>
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted shrink-0">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="rounded-lg border border-divider px-2 py-1 disabled:opacity-40 hover:bg-cream-dark"
          >
            Prev
          </button>
          <span>
            Page {page + 1} / {pageCount}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            disabled={page >= pageCount - 1}
            className="rounded-lg border border-divider px-2 py-1 disabled:opacity-40 hover:bg-cream-dark"
          >
            Next
          </button>
        </div>
      </div>

      {/* Card list on narrow screens -- a 5-column table doesn't fit a phone width. */}
      <ul className="sm:hidden divide-y divide-divider">
        {shown.map((p) => (
          <li key={p.id} className="px-4 py-3">
            <div className="flex items-start gap-2">
              <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
              <div className="flex-1 min-w-0">
                <HeadlineLink url={p.url} className="text-ink font-medium text-sm leading-snug">
                  {p.text}
                </HeadlineLink>
                <div className="text-xs text-muted mt-1">
                  {fmtDate(p.date)} &middot; {displaySource(p)} &middot; {topicLabel(p.topic)}
                </div>
              </div>
            </div>
          </li>
        ))}
        {shown.length === 0 && <li className="px-4 py-8 text-center text-muted text-sm">No posts in this range.</li>}
      </ul>

      {/* Table on sm+ screens. */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-dark text-ink text-left">
              <th className="px-3 py-2 font-semibold">Date</th>
              <th className="px-3 py-2 font-semibold">Source</th>
              <th className="px-3 py-2 font-semibold">Topic</th>
              <th className="px-3 py-2 font-semibold">Headline</th>
              <th className="px-3 py-2 font-semibold text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id} className="border-b border-divider last:border-0 hover:bg-cream/70">
                <td className="px-3 py-2 whitespace-nowrap text-muted">{fmtDate(p.date)}</td>
                <td className="px-3 py-2 whitespace-nowrap">{displaySource(p)}</td>
                <td className="px-3 py-2 whitespace-nowrap">{topicLabel(p.topic)}</td>
                <td className="px-3 py-2 max-w-md">
                  <HeadlineLink url={p.url} className="text-ink font-medium">
                    {p.text}
                  </HeadlineLink>
                </td>
                <td className="px-3 py-2 text-right">
                  <SentimentPill label={p.sentimentLabel} score={p.sentimentScore} />
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-8 text-center text-muted">
                  No posts in this range.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
