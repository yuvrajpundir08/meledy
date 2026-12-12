import type { Sentiment } from "@/lib/types";

/** How students felt about a resource, as one stacked bar. */
export function Verdict({ sentiment, delay = 0 }: { sentiment: Sentiment; delay?: number }) {
  if (sentiment.commentsRead === 0) {
    return <p className="text-sm text-ink-soft">Comments are turned off, so this is ranked on views and likes.</p>;
  }
  const pct = (n: number) => Math.round(n * 100);
  const parts = [
    { key: "liked", value: sentiment.positive, color: "bg-olive" },
    { key: "neutral", value: sentiment.neutral, color: "bg-stone" },
    { key: "disliked", value: sentiment.negative, color: "bg-rose" },
  ];
  return (
    <div>
      <div
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-line"
        role="img"
        aria-label={`${pct(sentiment.positive)}% of comments positive, ${pct(sentiment.neutral)}% neutral, ${pct(
          sentiment.negative,
        )}% negative`}
      >
        {parts.map((p) => (
          <span
            key={p.key}
            className={`verdict-fill h-full ${p.color}`}
            style={{ width: `${p.value * 100}%`, animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
      <p className="mt-1.5 text-sm text-ink-soft">
        <strong className="text-olive">
          <span className="font-display">{pct(sentiment.positive)}%</span> found it helpful
        </strong>
        , based on <span className="font-display">{sentiment.commentsRead}</span> student comments
      </p>
    </div>
  );
}
