import Sentiment from "sentiment";
import type { Sentiment as SentimentSummary } from "./types";

const analyzer = new Sentiment();

/**
 * Words and phrases students use about lessons that a general-purpose
 * word list misses or scores weakly. Scores run from -5 to 5.
 */
const studyWords: Record<string, number> = {
  thank: 3,
  thanks: 3,
  thankyou: 3,
  understood: 3,
  understand: 1,
  clear: 2,
  clearly: 2,
  finally: 1,
  saved: 3,
  lifesaver: 4,
  legend: 3,
  goat: 3,
  underrated: 2,
  helpful: 3,
  helped: 3,
  concise: 2,
  passed: 3,
  aced: 4,
  confusing: -3,
  confused: -2,
  boring: -3,
  wrong: -3,
  mistake: -2,
  incorrect: -3,
  clickbait: -4,
  misleading: -3,
  useless: -4,
  waste: -3,
  rushed: -2,
};

const POSITIVE = 0.05;
const NEGATIVE = -0.05;

export type Mood = "positive" | "neutral" | "negative";

export function moodOf(text: string): Mood {
  const { comparative, score } = analyzer.analyze(text, { extras: studyWords });
  if (score > 0 && comparative >= POSITIVE) return "positive";
  if (score < 0 && comparative <= NEGATIVE) return "negative";
  return "neutral";
}

export function summarise(comments: string[]): SentimentSummary {
  if (comments.length === 0) {
    return { positive: 0, neutral: 1, negative: 0, commentsRead: 0 };
  }
  let positive = 0;
  let negative = 0;
  for (const c of comments) {
    const m = moodOf(c);
    if (m === "positive") positive++;
    else if (m === "negative") negative++;
  }
  const n = comments.length;
  return {
    positive: positive / n,
    negative: negative / n,
    neutral: (n - positive - negative) / n,
    commentsRead: n,
  };
}
