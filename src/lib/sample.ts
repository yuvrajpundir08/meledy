import type { Resource } from "./types";
import { scoreResource } from "./score";

/**
 * Placeholder results used until the YouTube connection is added (plan step 2).
 * Numbers are made up; links open a real YouTube search for the topic.
 */
const templates = [
  { title: "{q}, explained from scratch", creator: "Open Classroom", views: 2_400_000, likes: 96_000, mins: 18, pos: 0.86, neu: 0.1 },
  { title: "{q} in one sitting: full beginner course", creator: "Free Study Hall", views: 5_100_000, likes: 140_000, mins: 162, pos: 0.78, neu: 0.15 },
  { title: "The intuition behind {q}", creator: "Chalk & Light", views: 880_000, likes: 51_000, mins: 14, pos: 0.91, neu: 0.07 },
  { title: "{q}: worked examples and practice", creator: "Practice Lab", views: 410_000, likes: 12_000, mins: 32, pos: 0.7, neu: 0.22 },
  { title: "Understand {q} in 10 minutes", creator: "Quick Notes", views: 1_300_000, likes: 25_000, mins: 10, pos: 0.58, neu: 0.24 },
  { title: "{q} lecture series, part 1", creator: "Open University Lectures", views: 260_000, likes: 6_100, mins: 54, pos: 0.66, neu: 0.28 },
];

export function sampleResults(query: string): Resource[] {
  const q = query.trim();
  const topic = q.charAt(0).toUpperCase() + q.slice(1);
  return templates
    .map((t, i) => {
      const base = {
        id: `sample-${i}`,
        title: t.title.replace("{q}", i === 0 || i === 2 ? q : topic),
        creator: t.creator,
        source: "YouTube" as const,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
        views: t.views,
        likes: t.likes,
        durationMinutes: t.mins,
        sentiment: {
          positive: t.pos,
          neutral: t.neu,
          negative: Math.max(0, 1 - t.pos - t.neu),
          commentsRead: 100,
        },
      };
      return { ...base, score: scoreResource(base) };
    })
    .sort((a, b) => b.score - a.score);
}
