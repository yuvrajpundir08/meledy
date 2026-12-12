import type { Resource } from "./types";
import { sampleResults } from "./sample";
import { searchYouTube } from "./youtube";

export type SearchResult = {
  resources: Resource[];
  /** Why live results weren't used, if they weren't. */
  fallback?: "no-key" | "error";
};

/** Single entry point for finding resources. More free sources plug in here. */
export async function findResources(query: string): Promise<SearchResult> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return { resources: sampleResults(query), fallback: "no-key" };
  try {
    return { resources: await searchYouTube(query.toLowerCase(), key) };
  } catch (e) {
    console.error("YouTube search failed", e);
    return { resources: sampleResults(query), fallback: "error" };
  }
}
