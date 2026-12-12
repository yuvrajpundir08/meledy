export type Sentiment = {
  /** Share of analysed comments that are positive, neutral, negative (0–1, sums to 1). */
  positive: number;
  neutral: number;
  negative: number;
  commentsRead: number;
};

export type Resource = {
  id: string;
  title: string;
  creator: string;
  source: "YouTube";
  url: string;
  thumbnail?: string;
  views: number;
  likes: number;
  durationMinutes: number;
  sentiment: Sentiment;
  /** 0–100, computed by scoreResource. */
  score: number;
};
