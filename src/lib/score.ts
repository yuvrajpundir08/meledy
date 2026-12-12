import type { Resource } from "./types";

/**
 * Meledy score, 0–100. Student sentiment matters most; reach (views) and
 * approval (likes per view) break ties so a loved niche video can still
 * beat a big but disliked one.
 */
export function scoreResource(r: Omit<Resource, "score">): number {
  const s = r.sentiment;
  const sentiment = s.positive - s.negative; // -1..1
  const sentimentPart = ((sentiment + 1) / 2) * 60;
  const reachPart = Math.min(Math.log10(Math.max(r.views, 1)) / 7, 1) * 25; // 10M views = full
  const approval = r.views > 0 ? r.likes / r.views : 0;
  const approvalPart = Math.min(approval / 0.05, 1) * 15; // 5% like rate = full
  return Math.round(sentimentPart + reachPart + approvalPart);
}

export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  return String(n);
}
