import { cacheLife } from "next/cache";
import type { Resource } from "./types";
import { scoreResource } from "./score";
import { summarise } from "./sentiment";

const API = "https://www.googleapis.com/youtube/v3";
const CANDIDATES = 15; // videos considered per search
const COMMENTS_PER_VIDEO = 100;
const MIN_MINUTES = 3; // skip Shorts and teasers

type Json = Record<string, unknown>;

export class YouTubeError extends Error {}

async function call(path: string, params: Record<string, string>, key: string): Promise<Json> {
  const url = new URL(`${API}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  url.searchParams.set("key", key);
  const res = await fetch(url);
  const body = (await res.json()) as Json;
  if (!res.ok) {
    const err = body.error as { message?: string; errors?: { reason?: string }[] } | undefined;
    const reason = err?.errors?.[0]?.reason ?? "unknown";
    throw new YouTubeError(`${path}: ${res.status} ${reason}: ${err?.message ?? ""}`);
  }
  return body;
}

/** ISO 8601 duration (PT1H2M3S) to whole minutes. */
export function isoMinutes(iso: string): number {
  const m = /P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  if (!m) return 0;
  const [, d, h, min, s] = m.map((x) => Number(x ?? 0));
  return Math.round(d * 1440 + h * 60 + min + s / 60);
}

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

async function topComments(videoId: string, key: string): Promise<string[]> {
  try {
    const data = await call(
      "commentThreads",
      {
        part: "snippet",
        videoId,
        maxResults: String(COMMENTS_PER_VIDEO),
        order: "relevance",
        textFormat: "plainText",
      },
      key,
    );
    const items = (data.items as Json[] | undefined) ?? [];
    return items.map((it) => {
      const top = (it.snippet as Json).topLevelComment as Json;
      return String((top.snippet as Json).textOriginal ?? "");
    });
  } catch (e) {
    // Comments turned off on this video: rank it on views and likes alone.
    if (e instanceof YouTubeError && /commentsDisabled|403/.test(e.message)) return [];
    throw e;
  }
}

/** Search YouTube for free lessons on a topic and rank them. Cached for a day per query. */
export async function searchYouTube(query: string, key: string): Promise<Resource[]> {
  "use cache";
  cacheLife("days");

  const search = await call(
    "search",
    {
      part: "snippet",
      q: query,
      type: "video",
      maxResults: String(CANDIDATES),
      safeSearch: "strict",
      videoEmbeddable: "true",
      relevanceLanguage: "en",
    },
    key,
  );
  const ids = ((search.items as Json[] | undefined) ?? [])
    .map((it) => (it.id as Json).videoId as string)
    .filter(Boolean);
  if (ids.length === 0) return [];

  const details = await call(
    "videos",
    { part: "snippet,statistics,contentDetails", id: ids.join(",") },
    key,
  );
  const videos = ((details.items as Json[] | undefined) ?? [])
    .map((v) => {
      const sn = v.snippet as Json;
      const st = (v.statistics as Json) ?? {};
      const cd = v.contentDetails as Json;
      const thumbs = sn.thumbnails as Record<string, { url: string }> | undefined;
      return {
        id: String(v.id),
        title: decode(String(sn.title)),
        creator: decode(String(sn.channelTitle)),
        source: "YouTube" as const,
        url: `https://www.youtube.com/watch?v=${v.id}`,
        thumbnail: (thumbs?.high ?? thumbs?.medium ?? thumbs?.default)?.url,
        views: Number(st.viewCount ?? 0),
        likes: Number(st.likeCount ?? 0),
        durationMinutes: isoMinutes(String(cd.duration ?? "")),
        isLive: sn.liveBroadcastContent !== "none",
      };
    })
    .filter((v) => !v.isLive && v.durationMinutes >= MIN_MINUTES);

  const ranked = await Promise.all(
    videos.map(async (v) => {
      const sentiment = summarise(await topComments(v.id, key));
      const base = {
        id: v.id,
        title: v.title,
        creator: v.creator,
        source: v.source,
        url: v.url,
        thumbnail: v.thumbnail,
        views: v.views,
        likes: v.likes,
        durationMinutes: v.durationMinutes,
        sentiment,
      };
      return { ...base, score: scoreResource(base) };
    }),
  );
  return ranked.sort((a, b) => b.score - a.score).slice(0, 10);
}
