// Runs before each Vercel build (see "vercel-build"). Safe to repeat.
import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL is not set: skipping the feedback table.");
} else {
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  await client.query(await readFile(new URL("./schema.sql", import.meta.url), "utf8"));
  await client.end();
  console.log("Feedback table is ready.");
}
