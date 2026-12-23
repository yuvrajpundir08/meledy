"use client";

import { useState, useSyncExternalStore } from "react";
import type { Vote } from "@/lib/vote";

const VISITOR = "meledy:visitor";
const voteKey = (videoId: string) => `meledy:vote:${videoId}`;

// Private browsing can block storage. Voting still works then, it just isn't remembered.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function visitorId(): string {
  const known = read(VISITOR);
  if (known) return known;
  const id = crypto.randomUUID();
  write(VISITOR, id);
  return id;
}

const noSubscription = () => () => {};

export function LessonFeedback({ title, ...lesson }: Omit<Vote, "visitorId" | "useful"> & { title: string }) {
  const saved = useSyncExternalStore(noSubscription, () => read(voteKey(lesson.videoId)), () => null);
  const [choice, setChoice] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const current = choice ?? saved;

  async function vote(answer: "yes" | "no") {
    if (status === "saving" || answer === current) return;
    setChoice(answer);
    setStatus("saving");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lesson, visitorId: visitorId(), useful: answer === "yes" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      write(voteKey(lesson.videoId), answer);
      setStatus("saved");
    } catch {
      setChoice(current);
      setStatus("error");
    }
  }

  return (
    // z-[1] lifts the buttons above the card-wide video link, but keeps them under the sticky header.
    <div className="relative z-[1] mt-3 flex w-fit flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      <div role="group" aria-label={`Was “${title}” useful?`} className="flex items-center gap-2">
        <span className="text-ink-soft">Was this lesson useful?</span>
        {(["yes", "no"] as const).map((answer) => (
          <button
            key={answer}
            type="button"
            aria-pressed={current === answer}
            onClick={() => vote(answer)}
            className={`min-h-11 min-w-14 cursor-pointer rounded-full border-2 px-4 font-bold sm:min-h-9 ${
              current === answer ? "border-ink bg-ink text-marble" : "border-line bg-paper text-ink hover:border-ink"
            }`}
          >
            {answer === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
      <span role="status" className={status === "error" ? "text-rose" : "text-ink-soft"}>
        {status === "saved" && "Thanks, saved without your name."}
        {status === "error" && "That didn’t save. Please try again."}
      </span>
    </div>
  );
}
