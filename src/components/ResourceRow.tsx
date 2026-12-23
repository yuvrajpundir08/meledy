import type { Resource } from "@/lib/types";
import { formatCount } from "@/lib/score";
import Image from "next/image";
import { LessonFeedback } from "./LessonFeedback";
import { Verdict } from "./Verdict";

type Props = {
  resource: Resource;
  rank: number;
  topic: string;
  /** Off for sample results, so made-up lessons never collect votes. */
  canVote: boolean;
};

export function ResourceRow({ resource, rank, topic, canVote }: Props) {
  const r = resource;
  const hours = Math.floor(r.durationMinutes / 60);
  const length = hours ? `${hours} h ${r.durationMinutes % 60} min` : `${r.durationMinutes} min`;
  const top = rank === 1;
  return (
    <li
      className={`group relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 rounded-3xl border-2 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-6 ${
        top ? "border-ink bg-paper shadow-[6px_6px_0_0_var(--color-sun)]" : "border-line bg-paper/70"
      }`}
    >
      <span
        aria-label={`Rank ${rank}`}
        className={`font-display font-extrabold leading-none tabular-nums ${
          top ? "text-6xl text-ink" : "text-4xl text-ink-soft/50"
        }`}
      >
        {rank}
      </span>

      <div className="min-w-0 sm:flex sm:gap-5">
        {r.thumbnail && (
          <Image
            src={r.thumbnail}
            alt=""
            width={480}
            height={360}
            className={`mb-3 aspect-video shrink-0 rounded-2xl object-cover sm:mb-0 ${top ? "sm:w-56" : "sm:w-44"}`}
          />
        )}
        <div className="min-w-0">
        <h2 className={`font-display font-bold leading-tight text-ink ${top ? "text-2xl" : "text-xl"}`}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:underline decoration-sun decoration-4 underline-offset-4 hover:underline"
          >
            {r.title}
          </a>
        </h2>
        <p className="mt-1 text-ink-soft">
          {r.creator}, on {r.source}. <span className="font-display">{formatCount(r.views)}</span> views,{" "}
          <span className="font-display">{length}</span>.
        </p>
        <div className="mt-3 max-w-md">
          <Verdict sentiment={r.sentiment} delay={rank * 80} />
        </div>
        {canVote && (
          <LessonFeedback
            title={r.title}
            videoId={r.id}
            topic={topic}
            rank={rank}
            score={r.score}
            positiveShare={r.sentiment.commentsRead ? r.sentiment.positive : null}
          />
        )}
        </div>
      </div>

      <div className="col-span-2 flex items-center justify-between gap-4 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center">
        <div className="text-right">
          <div className="font-display text-3xl font-extrabold tabular-nums text-ink">{r.score}</div>
          <div className="text-xs text-ink-soft">Meledy score</div>
        </div>
        <span className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-marble group-hover:bg-ink/90">
          Watch free
        </span>
      </div>
    </li>
  );
}
