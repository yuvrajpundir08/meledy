import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";
import type { Vote } from "./vote";

let pool: Pool | undefined;

function getPool(): Pool {
  if (!pool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    pool = new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 10_000 });
    attachDatabasePool(pool);
  }
  return pool;
}

/** One vote per student per lesson: voting again replaces the earlier answer. */
export async function saveVote(v: Vote): Promise<void> {
  await getPool().query(
    `insert into lesson_feedback (visitor_id, video_id, useful, topic, rank, score, positive_share)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (visitor_id, video_id) do update set
       useful = excluded.useful,
       topic = excluded.topic,
       rank = excluded.rank,
       score = excluded.score,
       positive_share = excluded.positive_share,
       updated_at = now()`,
    [v.visitorId, v.videoId, v.useful, v.topic, v.rank, v.score, v.positiveShare],
  );
}
