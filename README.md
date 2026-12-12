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
- `src/lib/sample.ts` placeholder results, used until YouTube is connected
