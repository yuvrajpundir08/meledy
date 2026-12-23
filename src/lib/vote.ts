export type Vote = {
  visitorId: string;
  videoId: string;
  useful: boolean;
  topic: string;
  rank: number;
  score: number;
  /** Null when the video has comments turned off. */
  positiveShare: number | null;
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const YOUTUBE_ID = /^[\w-]{11}$/;

const between = (n: unknown, min: number, max: number): n is number =>
  typeof n === "number" && n >= min && n <= max;

/** Checks an untrusted request body. Returns null if anything is off. */
export function parseVote(body: unknown): Vote | null {
  if (typeof body !== "object" || body === null) return null;
  const { visitorId, videoId, useful, topic, rank, score, positiveShare } = body as Record<string, unknown>;
  if (typeof visitorId !== "string" || !UUID.test(visitorId)) return null;
  if (typeof videoId !== "string" || !YOUTUBE_ID.test(videoId)) return null;
  if (typeof useful !== "boolean") return null;
  if (typeof topic !== "string" || !topic.trim() || topic.includes("\0")) return null;
  if (!between(rank, 1, 10) || !Number.isInteger(rank)) return null;
  if (!between(score, 0, 100) || !Number.isInteger(score)) return null;
  if (positiveShare !== null && !between(positiveShare, 0, 1)) return null;
  return { visitorId, videoId, useful, topic: topic.trim().toLowerCase().slice(0, 200), rank, score, positiveShare };
}
