# Meledy

Free lessons on anything, ranked by the students who watched them.

Meledy (from the Greek *meleti*, study) finds free learning videos and ranks them by
student sentiment in the comments, views, and likes. Nothing paid is ever listed.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

- `src/app/page.tsx` home page with search
- `src/app/search/page.tsx` ranked results
- `src/lib/resources.ts` the one place resources are fetched (YouTube plugs in here)
- `src/lib/score.ts` how the Meledy score is calculated
- `src/lib/sample.ts` sample results, shown only when YouTube is unavailable or no API key is set
- `src/components/LessonFeedback.tsx` the "Was this lesson useful?" buttons
- `src/app/api/feedback/route.ts` checks a vote and saves it
- `db/schema.sql` the feedback table, created by `db/migrate.mjs` before each Vercel build

## Settings

- `YOUTUBE_API_KEY` for live results
- `DATABASE_URL` (Postgres) for saving feedback. Run `node db/migrate.mjs` once to create the table locally.

## Feedback

Each vote stores the lesson, yes or no, the search topic, and the rank and score Meledy gave it, so
votes can be compared with the ranking. Students are identified only by a random id kept in their
browser. Votes don't change the ranking yet.
