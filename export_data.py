"""
Exports the full sentiment.db dataset to a static JSON file consumed by the
Next.js dashboard (social_sentiment/dashboard). Run this after any new
ingest/classify pass to refresh the dashboard's data before redeploying.
"""
import os
import sys
import json
import sqlite3
from datetime import datetime, timezone

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from config import DB_PATH

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "posts.json")
# Also served under public/ so the dashboard's Refresh button can re-fetch it
# at runtime (client components can't read the build-time static import).
PUBLIC_OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public", "data", "posts.json")
os.makedirs(os.path.dirname(OUT), exist_ok=True)
os.makedirs(os.path.dirname(PUBLIC_OUT), exist_ok=True)


def best_date(published_at, collected_at):
    """Prefer a parseable published_at (real-world date); fall back to
    collected_at (when the post was scraped) for sources like YouTube whose
    publishedTimeText ("7d ago") isn't a real timestamp."""
    for val in (published_at, collected_at):
        if not val:
            continue
        try:
            d = datetime.fromisoformat(val.replace("Z", "+00:00"))
            return d.astimezone(timezone.utc).isoformat()
        except ValueError:
            continue
    return collected_at


def is_exam_prep_karo(keyword):
    kw = (keyword or "").lower()
    return "exam prep karo" in kw or "examprepkaro" in kw


def main():
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        """SELECT p.id, p.source, p.query_keyword, p.text, p.url, p.published_at,
                  p.collected_at, a.sentiment_label, a.sentiment_score, a.emotion,
                  a.is_education, a.topic_category, a.region_state, a.rationale
           FROM posts p JOIN analysis a ON a.post_id = p.id
           ORDER BY p.id"""
    ).fetchall()
    conn.close()

    # Cap the client-bundled dataset to the most recent posts. The live
    # dashboard's whole purpose is recency ("today/this week on top"); the
    # full historical archive stays queryable in sentiment.db and the
    # Excel/Word reports. This also keeps the static JSON payload small
    # enough to deploy inline.
    MAX_POSTS = 250
    rows_by_recency = sorted(rows, key=lambda r: best_date(r[5], r[6]), reverse=True)
    general_rows = rows_by_recency[:MAX_POSTS]

    # Exam Prep Karo has its own dedicated Spotlight section/chart, but it's a
    # small fraction of total volume -- the global recency cap above was
    # squeezing it down to 2-3 posts even though 100+ exist. Give it its own
    # allocation so the Spotlight always has enough data, independent of how
    # much other news is more recent.
    EPK_MAX_POSTS = 150
    epk_rows = [r for r in rows_by_recency if is_exam_prep_karo(r[2])][:EPK_MAX_POSTS]

    seen_ids = set()
    rows = []
    for r in general_rows + epk_rows:
        if r[0] in seen_ids:
            continue
        seen_ids.add(r[0])
        rows.append(r)
    rows.sort(key=lambda r: best_date(r[5], r[6]), reverse=True)

    posts = []
    for r in rows:
        (pid, source, keyword, text, url, published_at, collected_at,
         sentiment_label, sentiment_score, emotion, is_education,
         topic_category, region_state, rationale) = r
        # Dashboard-only trim: drop fields the UI never reads (emotion,
        # rationale, collectedAt) and use compact JSON -- cuts payload size
        # substantially since this ships to the client bundle. The full
        # fields remain available via sentiment.db directly for the
        # Excel/Word reports.
        posts.append({
            "id": pid,
            "source": source,
            "keyword": keyword,
            "text": text,
            "url": url,
            "date": best_date(published_at, collected_at),
            "sentimentLabel": sentiment_label,
            "sentimentScore": sentiment_score,
            "isEducation": bool(is_education),
            "topic": topic_category,
            "region": region_state,
        })

    # One post object per line (still one valid JSON document overall) so the
    # file can be read back in line-bounded chunks -- deployment tooling that
    # inlines file content has a per-call size cap, and a single 700KB+ line
    # can't be split by line count the way this can.
    generated_at = datetime.now(timezone.utc).isoformat()
    for out_path in (OUT, PUBLIC_OUT):
        with open(out_path, "w", encoding="utf-8") as f:
            f.write('{"generatedAt":"%s","count":%d,"posts":[\n' % (generated_at, len(posts)))
            for i, post in enumerate(posts):
                line = json.dumps(post, ensure_ascii=False, separators=(",", ":"))
                f.write(line + (",\n" if i < len(posts) - 1 else "\n"))
            f.write("]}\n")

    print(f"Wrote {len(posts)} posts to {OUT} and {PUBLIC_OUT}")


if __name__ == "__main__":
    main()
